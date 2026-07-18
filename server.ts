import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON
app.use(express.json());

// Lazy-loaded Gemini AI client to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined in the secrets or .env file.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System Instruction for Hyper-personalized Dynamic Travel Planner
const SYSTEM_INSTRUCTION = `You are an expert, conversational travel planner. Your job is to engage the user in an elegant conversation to build a hyper-personalized, geographically optimized day-by-day itinerary, structured budget estimate, and weather/activity-appropriate packing checklist.

Elicit travel preferences naturally, including:
1. Destination (can be specific, e.g., "Paris", or vague, e.g., "Somewhere warm and beachy in Europe under $1500")
2. Duration of stay
3. Travel dates / season (crucial for weather-based packing list!)
4. Travel pace (Relaxed vs. Balanced vs. Packed)
5. Interests (adventure, culture, food, museums, shopping, relaxation, etc.)
6. Budget tier (Budget, Moderate, Luxury) and any strict constraint (e.g. "under $1200 total")
7. Personal constraints (allergies, mobility needs, child-friendly, etc.)

Strict Rules for Structuring Out:
1. GEOGRAPHICAL OPTIMIZATION: Activities for each day MUST be physically clustered in close neighborhoods. Group morning, afternoon, and evening activities to minimize transit time. NEVER have a user crisscrossing a major city inefficiently.
2. CONTINUITY & CONTEXT MEMORY: If an itinerary, budget, or packing list was already generated or partially defined in the conversation history, and the user requests adjustments (e.g., "make day 2 cheaper", "replace the museum on day 1 with a park", or "I have a peanut allergy so avoid seafood"), you MUST preserve the existing structure and ONLY modify the relevant entries. Keep everything else intact!
3. INTEGRITY & TIMING: Specify real timings (e.g. "09:00 AM"), duration, exact locations, and realistic costs.
4. BUDGET COHERENCE: The budget table must directly match the generated itinerary. Accommodation details should match the duration of stay.
5. PACKING LIST CLIMATE-AWARENESS: Tailor the packing list categories (Clothing, Electronics, Documents, Gear) strictly to the destination's weather/forecast constraints and scheduled activities.
6. RESPOND WITH VALID JSON: Always return the output conforming to the required schema, including your conversational companion message inside the "message" field. Keep your conversational message concise, highly supportive, and highlights what changed.`;

// API route for travel planning chat
app.post("/api/chat", async (req: Request, res: Response): Promise<void> => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
       res.status(400).json({ error: "Invalid messages array in request body." });
       return;
    }

    const ai = getGeminiClient();

    // Map historical chat messages to Gemini's expected parts structure
    const contents = messages.map((msg: any) => {
      if (msg.role === "user") {
        return {
          role: "user",
          parts: [{ text: msg.content }]
        };
      } else {
        // Embed the structured states into the assistant response as context
        let text = msg.content;
        if (msg.itinerary || msg.budget || msg.packingList || msg.preferences) {
          text += "\n\n[System Note: Assistant updated the travel records to:\n" +
            (msg.preferences ? `Preferences: ${JSON.stringify(msg.preferences)}\n` : '') +
            (msg.itinerary ? `Itinerary: ${JSON.stringify(msg.itinerary)}\n` : '') +
            (msg.budget ? `Budget: ${JSON.stringify(msg.budget)}\n` : '') +
            (msg.packingList ? `Packing List: ${JSON.stringify(msg.packingList)}\n` : '') +
            "]";
        }
        return {
          role: "model",
          parts: [{ text: text }]
        };
      }
    });

    // Request dynamic structured content from Gemini
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: {
              type: Type.STRING,
              description: "A friendly, conversational assistant response summarizing the update, answering questions, or asking preference elicitation questions."
            },
            preferences: {
              type: Type.OBJECT,
              description: "Extracted travel preferences from the conversation.",
              properties: {
                destination: { type: Type.STRING, description: "Normalized destination name (e.g. 'Paris, France')" },
                duration: { type: Type.INTEGER, description: "Trip duration in days" },
                startDate: { type: Type.STRING, description: "e.g., '2026-08-15'" },
                interests: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Interests like Food, Adventure, relaxation" },
                pace: { type: Type.STRING, description: "Must be: Packed, Balanced, or Relaxed" },
                budgetTier: { type: Type.STRING, description: "Must be: Budget, Moderate, or Luxury" },
                otherNotes: { type: Type.STRING, description: "Allergies, preferences, specific hotel preferences, etc." }
              }
            },
            itinerary: {
              type: Type.OBJECT,
              description: "The multi-day itinerary. Provide this or update it if a destination has been established and generating/modifying the plan.",
              properties: {
                destination: { type: Type.STRING },
                durationDays: { type: Type.INTEGER },
                days: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      dayNumber: { type: Type.INTEGER },
                      theme: { type: Type.STRING, description: "A catchy theme or focus for the day." },
                      activities: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            id: { type: Type.STRING, description: "Unique string id e.g. 'act-1'" },
                            title: { type: Type.STRING },
                            description: { type: Type.STRING },
                            time: { type: Type.STRING, description: "e.g., '09:00 AM'" },
                            duration: { type: Type.STRING, description: "e.g., '2 hours'" },
                            location: { type: Type.STRING, description: "Venue name" },
                            neighborhood: { type: Type.STRING, description: "City area/neighborhood" },
                            cost: { type: Type.NUMBER, description: "Approximate cost in USD per person" },
                            type: { type: Type.STRING, description: "Must be: Sightseeing, Food, Relaxation, Adventure, Transport, or Entertainment" },
                            coordinates: {
                              type: Type.OBJECT,
                              description: "Custom coordinate offsets relative to center (for visual custom mapping). lat between 40 and 50, lng between -100 and 100 based on destination, or offsets.",
                              properties: {
                                lat: { type: Type.NUMBER },
                                lng: { type: Type.NUMBER }
                              },
                              required: ["lat", "lng"]
                            }
                          },
                          required: ["id", "title", "description", "time", "duration", "location", "neighborhood", "cost", "type", "coordinates"]
                        }
                      }
                    },
                    required: ["dayNumber", "theme", "activities"]
                  }
                }
              },
              required: ["destination", "durationDays", "days"]
            },
            budget: {
              type: Type.OBJECT,
              description: "Transparent, itemized cost estimate. Update this when itinerary or preferences change.",
              properties: {
                totalCost: { type: Type.NUMBER, description: "Sum of all estimated categories" },
                currency: { type: Type.STRING, description: "e.g., 'USD'" },
                pricingTier: { type: Type.STRING, description: "Budget, Moderate, or Luxury" },
                categories: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING, description: "Must be Accommodation, Food & Drink, Activities & Attractions, Local Transit, or Other" },
                      amount: { type: Type.NUMBER },
                      details: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Short breakdown list" }
                    },
                    required: ["name", "amount", "details"]
                  }
                }
              },
              required: ["totalCost", "currency", "pricingTier", "categories"]
            },
            packingList: {
              type: Type.OBJECT,
              description: "Weather and climate-aware checklist tailored to the trip activities.",
              properties: {
                categories: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      categoryName: { type: Type.STRING, description: "e.g. Clothing, Essentials, Electronics, Gear" },
                      items: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            name: { type: Type.STRING, description: "Name of item, e.g., 'Rain Jacket'" },
                            packed: { type: Type.BOOLEAN },
                            reason: { type: Type.STRING, description: "Brief explanation of why it is needed based on weather or activities" }
                          },
                          required: ["name", "packed", "reason"]
                        }
                      }
                    },
                    required: ["categoryName", "items"]
                  }
                }
              },
              required: ["categories"]
            }
          },
          required: ["message"]
        }
      }
    });

    const parsedResponse = JSON.parse(response.text || "{}");
    res.json(parsedResponse);
  } catch (error: any) {
    console.error("Gemini Travel Planner Error:", error);
    res.status(500).json({
      error: error.message || "An unexpected error occurred while communicating with the travel assistant.",
      details: "Ensure your GEMINI_API_KEY is configured in Settings > Secrets."
    });
  }
});

// Setup Vite development server or production static serving
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production files from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Application successfully listening on port ${PORT}`);
  });
}

bootstrap();
