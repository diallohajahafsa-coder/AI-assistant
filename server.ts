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
    if (!key || key === "MY_GEMINI_API_KEY" || key === "placeholder" || key.trim() === "") {
      throw new Error("MISSING_API_KEY");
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

// Built-in High-Fidelity Local Travel Models for Demo / Fallback
function generateLocalPlan(userPrompt: string, history: any[]): any {
  const promptLower = userPrompt.toLowerCase();
  
  // 1. TOKYO DEMO
  if (promptLower.includes("tokyo") || promptLower.includes("japan") || promptLower.includes("anime")) {
    return {
      message: "✨ Demo Mode Active: Since GEMINI_API_KEY is not configured yet, I've generated a high-fidelity Tokyo travel plan using my local travel model.\n\nTo unlock real-time conversational travel planning, please add your GEMINI_API_KEY in the Secrets panel in the AI Studio UI settings.\n\nHere is your custom 5-day Tokyo schedule! I've grouped activities geographically to minimize transit, included a transparent budget breakdown, and created a weather-appropriate packing list.",
      preferences: {
        destination: "Tokyo, Japan",
        duration: 5,
        startDate: "2026-10-12",
        interests: ["Food", "Anime & Tech", "History", "Gardens"],
        pace: "Balanced",
        budgetTier: "Moderate",
        otherNotes: "Prefers sushi and high-tech spots."
      },
      itinerary: {
        destination: "Tokyo, Japan",
        durationDays: 5,
        days: [
          {
            dayNumber: 1,
            theme: "Old-world Edo & Tech Capital Intersection",
            activities: [
              {
                id: "tokyo-act-1",
                title: "Senso-ji Temple Exploration",
                description: "Walk through the imposing Kaminarimon (Thunder Gate) and explore Tokyo's oldest Buddhist temple.",
                time: "09:00 AM",
                duration: "2 hours",
                location: "Asakusa",
                neighborhood: "Asakusa (Northeast)",
                cost: 0,
                type: "Sightseeing",
                coordinates: { lat: 35.7147, lng: 139.7966 }
              },
              {
                id: "tokyo-act-2",
                title: "Nakamise Street Food Crawl",
                description: "Sample traditional street snacks like fresh ningyo-yaki cakes, dango, and matcha melonpan.",
                time: "11:30 AM",
                duration: "1.5 hours",
                location: "Nakamise Shopping Street",
                neighborhood: "Asakusa (Northeast)",
                cost: 15,
                type: "Food",
                coordinates: { lat: 35.7135, lng: 139.7960 }
              },
              {
                id: "tokyo-act-3",
                title: "Retro Arcade & Tech Safari",
                description: "Explore multi-level retro gaming centers, collectible shops, and duty-free electronics in Akihabara.",
                time: "02:30 PM",
                duration: "3 hours",
                location: "Electric Town",
                neighborhood: "Akihabara (Northeast)",
                cost: 20,
                type: "Adventure",
                coordinates: { lat: 35.6997, lng: 139.7714 }
              },
              {
                id: "tokyo-act-4",
                title: "Theme Izakaya Dining Experience",
                description: "Dine on yakitori skewers and draft beer in a cozy neon-lit traditional alley setting.",
                time: "07:00 PM",
                duration: "2 hours",
                location: "Akihabara Yokocho",
                neighborhood: "Akihabara (Northeast)",
                cost: 35,
                type: "Food",
                coordinates: { lat: 35.7001, lng: 139.7725 }
              }
            ]
          },
          {
            dayNumber: 2,
            theme: "Youth Fashion, Shrines, & World-Famous Shibuya Crossing",
            activities: [
              {
                id: "tokyo-act-5",
                title: "Meiji Jingu Shrine Walk",
                description: "Pass under massive wooden torii gates into a tranquil forest sanctuary dedicated to the deified spirits of Emperor Meiji.",
                time: "09:00 AM",
                duration: "2 hours",
                location: "Meiji Jingu",
                neighborhood: "Harajuku (Southwest)",
                cost: 0,
                type: "Sightseeing",
                coordinates: { lat: 35.6763, lng: 139.6993 }
              },
              {
                id: "tokyo-act-6",
                title: "Harajuku Takeshita Street fashion walk",
                description: "Window shop crazy apparel stores, cute accessory booths, and giant multi-colored crepes.",
                time: "11:30 AM",
                duration: "2 hours",
                location: "Takeshita Street",
                neighborhood: "Harajuku (Southwest)",
                cost: 12,
                type: "Relaxation",
                coordinates: { lat: 35.6715, lng: 139.7032 }
              },
              {
                id: "tokyo-act-7",
                title: "Shibuya Crossing & Hachiko Memorial",
                description: "Stand at the busiest intersection in the world and capture the iconic scramble. Pay respect to Hachiko's bronze statue.",
                time: "03:00 PM",
                duration: "1.5 hours",
                location: "Shibuya Station Plaza",
                neighborhood: "Shibuya (Southwest)",
                cost: 0,
                type: "Sightseeing",
                coordinates: { lat: 35.6585, lng: 139.7013 }
              },
              {
                id: "tokyo-act-8",
                title: "Hidden Izakaya Alley Feast",
                description: "Savor premium Wagyu beef or fresh sashimi plates in the intimate alleys of Nonbei Yokocho.",
                time: "07:00 PM",
                duration: "2.5 hours",
                location: "Shibuya Alleyway Trattoria",
                neighborhood: "Shibuya (Southwest)",
                cost: 50,
                type: "Food",
                coordinates: { lat: 35.6592, lng: 139.7020 }
              }
            ]
          },
          {
            dayNumber: 3,
            theme: "Futuristic Bay & Immersive Digital Art",
            activities: [
              {
                id: "tokyo-act-9",
                title: "Tsukiji Outer Market Food Sampling",
                description: "Nosh on sweet egg tamagoyaki, fresh sea urchin, and flame-seared wagyu beef skewers.",
                time: "09:00 AM",
                duration: "2.5 hours",
                location: "Tsukiji Outer Market",
                neighborhood: "Tsukiji (Southeast)",
                cost: 30,
                type: "Food",
                coordinates: { lat: 35.6654, lng: 139.7700 }
              },
              {
                id: "tokyo-act-10",
                title: "teamLab Planets TOKYO Exhibition",
                description: "Kick off your shoes and wade through water-themed digital projection rooms filled with infinite crystals and floating orchids.",
                time: "12:30 PM",
                duration: "2.5 hours",
                location: "Toyosu teamLab Museum",
                neighborhood: "Toyosu (Southeast)",
                cost: 38,
                type: "Sightseeing",
                coordinates: { lat: 35.6489, lng: 139.7899 }
              },
              {
                id: "tokyo-act-11",
                title: "Odaiba Giant Gundam & Sea Deck Walk",
                description: "Admire the life-sized Unicorn Gundam Statue and stroll down Tokyo Bay beach with Rainbow Bridge views.",
                time: "04:00 PM",
                duration: "2 hours",
                location: "Odaiba Seaside Park",
                neighborhood: "Odaiba (Southeast)",
                cost: 0,
                type: "Relaxation",
                coordinates: { lat: 35.6244, lng: 139.7755 }
              }
            ]
          },
          {
            dayNumber: 4,
            theme: "Whimsical Studios & Majestic Gardens",
            activities: [
              {
                id: "tokyo-act-12",
                title: "Ghibli Museum Whimsical Tour",
                description: "Immerse yourself in the magical animated world of Hayao Miyazaki in an architectural labyrinth.",
                time: "09:30 AM",
                duration: "3 hours",
                location: "Mitaka Ghibli Forest",
                neighborhood: "Mitaka (West)",
                cost: 10,
                type: "Sightseeing",
                coordinates: { lat: 35.6962, lng: 139.5704 }
              },
              {
                id: "tokyo-act-13",
                title: "Inokashira Park Rowboats",
                description: "Rent a whimsical swan pedal boat on the peaceful central lake surrounded by cherry blossom trees.",
                time: "01:30 PM",
                duration: "1.5 hours",
                location: "Inokashira Park",
                neighborhood: "Kichijoji (West)",
                cost: 8,
                type: "Relaxation",
                coordinates: { lat: 35.7001, lng: 139.5732 }
              },
              {
                id: "tokyo-act-14",
                title: "Omoide Yokocho Yakitori Alley",
                description: "Sit on a tiny bar stool in this tight nostalgic alleyway and sample delicious fresh chicken skewers.",
                time: "07:00 PM",
                duration: "2 hours",
                location: "Shinjuku Memory Lane",
                neighborhood: "Shinjuku (West)",
                cost: 25,
                type: "Food",
                coordinates: { lat: 35.6928, lng: 139.6995 }
              }
            ]
          },
          {
            dayNumber: 5,
            theme: "Skytree Vistas & Culinary Arts",
            activities: [
              {
                id: "tokyo-act-15",
                title: "Tokyo Skytree Panoramic Observation",
                description: "Ride the superfast elevator to 450 meters for jaw-dropping views of Mount Fuji and the Tokyo sprawl.",
                time: "09:00 AM",
                duration: "2 hours",
                location: "Sumida Skytree Town",
                neighborhood: "Oshiage (East)",
                cost: 28,
                type: "Sightseeing",
                coordinates: { lat: 35.7100, lng: 139.8107 }
              },
              {
                id: "tokyo-act-16",
                title: "Ginza Luxury Avenue & Tea Ceremony",
                description: "Walk the glamorous pedestrian-friendly avenues of Ginza and attend a green matcha tea ceremony.",
                time: "01:30 PM",
                duration: "2.5 hours",
                location: "Ginza Main Street",
                neighborhood: "Ginza (Central)",
                cost: 20,
                type: "Relaxation",
                coordinates: { lat: 35.6718, lng: 139.7650 }
              },
              {
                id: "tokyo-act-17",
                title: "Premium Shabu Shabu Hotpot Dinner",
                description: "Dipp thinly sliced marbled beef into bubbling seaweed dashi broth at a high-end restaurant.",
                time: "07:00 PM",
                duration: "2.5 hours",
                location: "Ginza dining district",
                neighborhood: "Ginza (Central)",
                cost: 65,
                type: "Food",
                coordinates: { lat: 35.6725, lng: 139.7655 }
              }
            ]
          }
        ]
      },
      budget: {
        totalCost: 1143,
        currency: "USD",
        pricingTier: "Moderate",
        categories: [
          {
            name: "Accommodation",
            amount: 550,
            details: ["4 Nights in a boutique 3-star design hotel near Shibuya", "Free Wi-Fi, modern room amenities"]
          },
          {
            name: "Food & Drink",
            amount: 320,
            details: ["Tsukiji Outer Market sashimi sampler", "Authentic Shibuya Izakaya dinner skewers", "Omoide Yokocho drinks & street ramen", "Premium Shabu Shabu banquet"]
          },
          {
            name: "Activities & Attractions",
            amount: 143,
            details: ["teamLab Planets admission ($38)", "Tokyo Skytree observation deck ($28)", "Mitaka Ghibli Museum ($10)", "Ginza tea ceremony ($20)", "Inokashira park boat ($8)"]
          },
          {
            name: "Local Transit",
            amount: 80,
            details: ["72-Hour Tokyo Subway Pass", "Suica card pre-paid credits for JR Yamanote Lines"]
          },
          {
            name: "Other",
            amount: 50,
            details: ["Souvenirs, capsule machines, and arcade coins"]
          }
        ]
      },
      packingList: {
        categories: [
          {
            categoryName: "Essential Clothing",
            items: [
              { name: "Slip-on Walking Shoes", packed: false, reason: "Crucial for teamLab Planets and quick removal at temples" },
              { name: "Layered Light Jacket", packed: false, reason: "Optimal for mild, breezy October Tokyo weather" },
              { name: "Casual Fashion Wear", packed: false, reason: "Saves you looking out of place in trendy Shibuya and Harajuku" }
            ]
          },
          {
            categoryName: "Electronics & Tech",
            items: [
              { name: "Pocket Wi-Fi / eSIM", packed: false, reason: "Essential to navigate Google Maps in complex subways" },
              { name: "High-Capacity Powerbank", packed: false, reason: "Long days taking photos and using navigation guides" },
              { name: "Japan Wall Plug Adapter", packed: false, reason: "Supports Type A flat two-pin sockets" }
            ]
          },
          {
            categoryName: "Documents & Currency",
            items: [
              { name: "Valid Passport & Visa proof", packed: false, reason: "Required at airport entry and hotels" },
              { name: "Yen Cash Coins", packed: false, reason: "Many traditional street food places do not accept cards" }
            ]
          }
        ]
      }
    };
  }

  // 2. ROME DEMO
  if (promptLower.includes("rome") || promptLower.includes("italy") || promptLower.includes("history")) {
    return {
      message: "✨ Demo Mode Active: Since GEMINI_API_KEY is not configured yet, I've generated a high-fidelity Rome travel plan using my local travel model.\n\nTo unlock real-time conversational travel planning, please add your GEMINI_API_KEY in the Secrets panel in the AI Studio UI settings.\n\nHere is your custom 3-day Rome schedule! I've grouped activities geographically to minimize transit, included a transparent budget breakdown, and created a weather-appropriate packing list.",
      preferences: {
        destination: "Rome, Italy",
        duration: 3,
        startDate: "2026-05-15",
        interests: ["History", "Food", "Architecture"],
        pace: "Balanced",
        budgetTier: "Budget",
        otherNotes: "Allergic to dairy but loves pasta."
      },
      itinerary: {
        destination: "Rome, Italy",
        durationDays: 3,
        days: [
          {
            dayNumber: 1,
            theme: "Glories of Imperial Rome",
            activities: [
              {
                id: "rome-act-1",
                title: "Colosseum Tour",
                description: "Walk inside the world's largest ancient amphitheater where gladiators fought.",
                time: "09:00 AM",
                duration: "2 hours",
                location: "Colosseum",
                neighborhood: "Ancient Center",
                cost: 18,
                type: "Sightseeing",
                coordinates: { lat: 41.8902, lng: 12.4922 }
              },
              {
                id: "rome-act-2",
                title: "Roman Forum & Palatine Hill",
                description: "Explore the ruins of the political, religious, and commercial heart of ancient Rome.",
                time: "11:30 AM",
                duration: "2 hours",
                location: "Roman Forum",
                neighborhood: "Ancient Center",
                cost: 0,
                type: "Sightseeing",
                coordinates: { lat: 41.8922, lng: 12.4860 }
              },
              {
                id: "rome-act-3",
                title: "Monti District lunch & gelato",
                description: "Walk the hipster brick alleyways of Monti and savor authentic roman pizza al taglio.",
                time: "02:00 PM",
                duration: "1.5 hours",
                location: "Monti Alleyways",
                neighborhood: "Monti (Center East)",
                cost: 12,
                type: "Food",
                coordinates: { lat: 41.8950, lng: 12.4900 }
              },
              {
                id: "rome-act-4",
                title: "Imperial Sunset Walk",
                description: "Stroll down Via dei Fori Imperiali while street musicians play under the golden sunset glow.",
                time: "06:30 PM",
                duration: "2 hours",
                location: "Fori Imperiali",
                neighborhood: "Ancient Center",
                cost: 0,
                type: "Relaxation",
                coordinates: { lat: 41.8935, lng: 12.4885 }
              }
            ]
          },
          {
            dayNumber: 2,
            theme: "Baroque Plazas, Fountains, & Renaissance Gems",
            activities: [
              {
                id: "rome-act-5",
                title: "Pantheon Exploration",
                description: "Admire the 2000-year-old temple dome with its giant open oculus skylight.",
                time: "09:00 AM",
                duration: "1.5 hours",
                location: "Piazza della Rotonda",
                neighborhood: "Campo de' Fiori (West)",
                cost: 5,
                type: "Sightseeing",
                coordinates: { lat: 41.8986, lng: 12.4769 }
              },
              {
                id: "rome-act-6",
                title: "Piazza Navona Artists Walk",
                description: "Stroll around Bernini's Fountain of the Four Rivers while enjoying the baroque architectural backdrop.",
                time: "11:00 AM",
                duration: "1.5 hours",
                location: "Piazza Navona",
                neighborhood: "Campo de' Fiori (West)",
                cost: 0,
                type: "Relaxation",
                coordinates: { lat: 41.8989, lng: 12.4731 }
              },
              {
                id: "rome-act-7",
                title: "Trevi Fountain Coin Toss",
                description: "Throw a coin over your left shoulder into Rome's most majestic baroque fountain to guarantee your return.",
                time: "02:30 PM",
                duration: "1 hour",
                location: "Trevi Fountain",
                neighborhood: "Trevi (Northeast)",
                cost: 0,
                type: "Sightseeing",
                coordinates: { lat: 41.9009, lng: 12.4833 }
              },
              {
                id: "rome-act-8",
                title: "Traditional Trastevere Pasta Dinner",
                description: "Dine on handmade pasta (dairy-free alternatives accommodated!) in a gorgeous ivy-draped alley.",
                time: "07:30 PM",
                duration: "2.5 hours",
                location: "Osteria da Enzo",
                neighborhood: "Trastevere (Southwest)",
                cost: 25,
                type: "Food",
                coordinates: { lat: 41.8898, lng: 12.4700 }
              }
            ]
          },
          {
            dayNumber: 3,
            theme: "The Vatican State & Panoramic Heights",
            activities: [
              {
                id: "rome-act-9",
                title: "St. Peter's Basilica & Dome Climb",
                description: "Enter the world's most impressive cathedral and climb the dome for spectacular panoramic city views.",
                time: "08:00 AM",
                duration: "3 hours",
                location: "Vatican City",
                neighborhood: "Prati (Northwest)",
                cost: 10,
                type: "Sightseeing",
                coordinates: { lat: 41.9022, lng: 12.4539 }
              },
              {
                id: "rome-act-10",
                title: "Castel Sant'Angelo Bridge walk",
                description: "Stroll across the magnificent bridge lined with Bernini's angel statues overlooking the Tiber.",
                time: "01:30 PM",
                duration: "1.5 hours",
                location: "Ponte Sant'Angelo",
                neighborhood: "Prati (Northwest)",
                cost: 0,
                type: "Relaxation",
                coordinates: { lat: 41.9031, lng: 12.4663 }
              },
              {
                id: "rome-act-11",
                title: "Scenic Pincio Terrace Sunset",
                description: "Watch the sun dip behind St. Peter's dome from the highest panoramic park viewpoint.",
                time: "06:00 PM",
                duration: "2 hours",
                location: "Pincio Gardens",
                neighborhood: "Villa Borghese (North)",
                cost: 0,
                type: "Relaxation",
                coordinates: { lat: 41.9110, lng: 12.4795 }
              }
            ]
          }
        ]
      },
      budget: {
        totalCost: 510,
        currency: "USD",
        pricingTier: "Budget",
        categories: [
          {
            name: "Accommodation",
            amount: 280,
            details: ["2 Nights in a charming central Rome guest house near Termini", "Clean rooms, simple breakfast included"]
          },
          {
            name: "Food & Drink",
            amount: 140,
            details: ["Monti neighborhood pizza slices ($12)", "Trastevere ivy-clad Osteria fresh pasta banquet ($25)", "Authentic Italian express coffees & gelato cups ($15)", "Local market cheese/ham board ($18)"]
          },
          {
            name: "Activities & Attractions",
            amount: 33,
            details: ["Colosseum entrance ticket ($18)", "Vatican Dome climb stairs ($10)", "Pantheon entry pass ($5)", "All other squares/basilicas are completely free"]
          },
          {
            name: "Local Transit",
            amount: 37,
            details: ["Leonardo Express Airport Train ticket ($15)", "72-hour metropolitan bus/subway travel ticket ($18)", "Occasional short urban taxi rides ($4)"]
          },
          {
            name: "Other",
            amount: 20,
            details: ["Postcards, bottled mineral water, and church donations"]
          }
        ]
      },
      packingList: {
        categories: [
          {
            categoryName: "Essential Clothing",
            items: [
              { name: "Scarf or Light Shawl", packed: false, reason: "Required to cover shoulders and knees in St. Peter's Basilica" },
              { name: "Comfortable Leather Sneakers", packed: false, reason: "Indispensable for negotiating uneven ancient cobblestones" },
              { name: "Polarized Sunglasses", packed: false, reason: "Defends eyes against white Roman marble glare" }
            ]
          },
          {
            categoryName: "Essentials",
            items: [
              { name: "Refillable Water Bottle", packed: false, reason: "Allows free refills of ice-cold mineral water from Rome's public drinking fountains (nasoni)" },
              { name: "Anti-theft Crossbody Bag", packed: false, reason: "Deters sneaky pickpockets in crowded public buses and metro" }
            ]
          }
        ]
      }
    };
  }

  // 3. SWITZERLAND DEMO
  if (promptLower.includes("swiss") || promptLower.includes("interlaken") || promptLower.includes("adventure") || promptLower.includes("hiking")) {
    return {
      message: "✨ Demo Mode Active: Since GEMINI_API_KEY is not configured yet, I've generated a high-fidelity Switzerland adventure travel plan using my local travel model.\n\nTo unlock real-time conversational travel planning, please add your GEMINI_API_KEY in the Secrets panel in the AI Studio UI settings.\n\nHere is your custom 3-day Swiss schedule! High-energy routes optimized for geographic flow, premium budget tier, and a comprehensive outdoor packing guide.",
      preferences: {
        destination: "Interlaken, Switzerland",
        duration: 3,
        startDate: "2026-08-01",
        interests: ["Hiking", "Adventure", "Glaciers", "Alpine Views"],
        pace: "Packed",
        budgetTier: "Luxury",
        otherNotes: "Active climber, loves sky adventures."
      },
      itinerary: {
        destination: "Interlaken, Switzerland",
        durationDays: 3,
        days: [
          {
            dayNumber: 1,
            theme: "Deep Alpine Lake & Hang Gliding Flights",
            activities: [
              {
                id: "swiss-act-1",
                title: "Lake Brienz Jet Boat Adventure",
                description: "Put on waterproof gear and experience a high-speed jet boat ride on glacial waters with dramatic waterfall views.",
                time: "09:00 AM",
                duration: "2 hours",
                location: "Bönigen Jet Dock",
                neighborhood: "Lake Brienz (East)",
                cost: 75,
                type: "Adventure",
                coordinates: { lat: 46.6853, lng: 7.8931 }
              },
              {
                id: "swiss-act-2",
                title: "High-Altitude Hang Gliding Scramble",
                description: "Leap off the mountain cliff at Beatenberg with an expert pilot and soar directly over the town of Interlaken.",
                time: "12:30 PM",
                duration: "2.5 hours",
                location: "Beatenberg Takeoff",
                neighborhood: "Beatenberg Mountain (North)",
                cost: 190,
                type: "Adventure",
                coordinates: { lat: 46.7022, lng: 7.8055 }
              },
              {
                id: "swiss-act-3",
                title: "Harder Kulm Funicular Peak",
                description: "Ride the historical funicular to the 'Top of Interlaken' viewing platform for sunset views of Eiger, Mönch, and Jungfrau.",
                time: "04:30 PM",
                duration: "2.5 hours",
                location: "Harder Kulm Station",
                neighborhood: "Harder Peak (North)",
                cost: 40,
                type: "Sightseeing",
                coordinates: { lat: 46.6966, lng: 7.8631 }
              },
              {
                id: "swiss-act-4",
                title: "Traditional Cheese Fondue Banquet",
                description: "Dip crusty bread cubes, baby potatoes, and apples into a bubbling ceramic pot of Gruyère and Vacherin cheeses.",
                time: "07:30 PM",
                duration: "2 hours",
                location: "Schuh Grand Café",
                neighborhood: "Interlaken Center",
                cost: 45,
                type: "Food",
                coordinates: { lat: 46.6850, lng: 7.8590 }
              }
            ]
          },
          {
            dayNumber: 2,
            theme: "Majestic Jungfraujoch: Top of Europe",
            activities: [
              {
                id: "swiss-act-5",
                title: "Eiger Express & Cogwheel Train Ascent",
                description: "Take the ultramodern heavy gondola from Grindelwald Terminal alongside the Eiger North Face to Eigergletscher.",
                time: "08:00 AM",
                duration: "1.5 hours",
                location: "Grindelwald Terminal",
                neighborhood: "Grindelwald Valley (South)",
                cost: 110,
                type: "Transport",
                coordinates: { lat: 46.6244, lng: 8.0188 }
              },
              {
                id: "swiss-act-6",
                title: "Jungfraujoch Glacier Sanctuary",
                description: "Stroll inside the Ice Palace tunnels, slide on real snow, and admire the majestic Aletsch Glacier (3,454m altitude).",
                time: "09:30 AM",
                duration: "4 hours",
                location: "Sphinx Observatory Peak",
                neighborhood: "Jungfraujoch Mountain (South)",
                cost: 95,
                type: "Sightseeing",
                coordinates: { lat: 46.5475, lng: 7.9818 }
              },
              {
                id: "swiss-act-7",
                title: "Lauterbrunnen Valley Waterfalls Walk",
                description: "Descend into the glacial 'Valley of 72 Waterfalls' and stand under the towering Staubbach Falls.",
                time: "03:00 PM",
                duration: "2.5 hours",
                location: "Staubbach Waterfall Deck",
                neighborhood: "Lauterbrunnen Valley (Southwest)",
                cost: 0,
                type: "Relaxation",
                coordinates: { lat: 46.5912, lng: 7.9077 }
              },
              {
                id: "swiss-act-8",
                title: "Gourmet Swiss Alpine Steakhouse",
                description: "Dine on high-end local cuts cooked on burning hot lava stones inside a traditional wooden chalet.",
                time: "07:30 PM",
                duration: "2.5 hours",
                location: "Chalet Swiss",
                neighborhood: "Interlaken West",
                cost: 80,
                type: "Food",
                coordinates: { lat: 46.6841, lng: 7.8502 }
              }
            ]
          },
          {
            dayNumber: 3,
            theme: "Cliff Bridges & Glacial Lakes",
            activities: [
              {
                id: "swiss-act-9",
                title: "Grindelwald First Cliff Walk",
                description: "Face your fears on a metal walkway suspended over a sheer vertical drop with mountain vistas.",
                time: "09:00 AM",
                duration: "2.5 hours",
                location: "First Summit Station",
                neighborhood: "First Peak (East)",
                cost: 32,
                type: "Adventure",
                coordinates: { lat: 46.6575, lng: 8.0415 }
              },
              {
                id: "swiss-act-10",
                title: "Bachalpsee Lake Trek",
                description: "Hike a well-graded gravel trail to a glass-smooth mirror lake reflecting the majestic Wetterhorn Peak.",
                time: "11:30 AM",
                duration: "3 hours",
                location: "Bachalpsee Lake Path",
                neighborhood: "First Peak (East)",
                cost: 0,
                type: "Adventure",
                coordinates: { lat: 46.6715, lng: 8.0210 }
              },
              {
                id: "swiss-act-11",
                title: "Lake Thun Paddleboarding & Spa",
                description: "Cool off paddling transparent blue waters of Lake Thun, followed by an outdoor heated infinity pool massage.",
                time: "04:30 PM",
                duration: "2.5 hours",
                location: "Lake Thun Spa & Resort",
                neighborhood: "Lake Thun (West)",
                cost: 60,
                type: "Relaxation",
                coordinates: { lat: 46.6755, lng: 7.7818 }
              }
            ]
          }
        ]
      },
      budget: {
        totalCost: 1672,
        currency: "USD",
        pricingTier: "Luxury",
        categories: [
          {
            name: "Accommodation",
            amount: 800,
            details: ["2 Nights in a luxury 5-star resort hotel overlooking Jungfrau", "Full wellness spa access, gourmet breakfast buffet"]
          },
          {
            name: "Food & Drink",
            amount: 225,
            details: ["CAFÉ Schuh fondue lunch ($45)", "Chalet Swiss luxury lava stone steak feast ($80)", "Jungfraujoch mountain-top restaurant lunch ($50)", "Glacial lake deck craft beers and alp-cheese board ($50)"]
          },
          {
            name: "Activities & Attractions",
            amount: 527,
            details: ["Glider Beatenberg tandem jump ($190)", "Jungfraujoch full-ascent train passes ($205)", "Lake Brienz jetboat speed ride ($75)", "Lake Thun Thermal Spa access ($60)", "Harder Kulm cable funicular ($40)", "Grindelwald First Cliff walkway ($32)"]
          },
          {
            name: "Local Transit",
            amount: 120,
            details: ["Swiss Travel Pass 3-Day first-class trains, boats, and city buses"]
          },
          {
            name: "Other",
            amount: 0,
            details: []
          }
        ]
      },
      packingList: {
        categories: [
          {
            categoryName: "Alpine Clothing & Gear",
            items: [
              { name: "Heavy Windproof Fleece Jacket", packed: false, reason: "Altitudes above 3,000m on Jungfraujoch are sub-freezing even in August" },
              { name: "Ankle-High GoreTex Hiking Boots", packed: false, reason: "Provides structural support and traction for the Bachalpsee mountain hike" },
              { name: "UV Protective Sunglasses", packed: false, reason: "Crucial for high altitude snow blindness prevention on glaciers" }
            ]
          },
          {
            categoryName: "Essentials & Safety",
            items: [
              { name: "Sunscreen SPF 50+", packed: false, reason: "High mountain ultraviolet exposure is incredibly severe" },
              { name: "Daypack (20L)", packed: false, reason: "Holds your jacket, water bottles, snacks, and passport during hikes" }
            ]
          }
        ]
      }
    };
  }

  // 4. GENERAL FALLBACK (e.g. Paris or anything else)
  const normDest = userPrompt.length > 1 ? userPrompt.split("for")[0].split("to")[0].trim() : "Paris, France";
  const finalDest = normDest.replace(/[Ii] want to plan a |[Pp]lan a trip to /g, "").trim() || "Paris, France";
  
  return {
    message: `✨ Demo Mode Active: Since GEMINI_API_KEY is not configured yet, I've generated a high-fidelity ${finalDest} travel plan using my offline travel model.\n\nTo unlock real-time conversational travel planning, please add your GEMINI_API_KEY in the Secrets panel in the AI Studio UI settings.\n\nHere is your custom 3-day schedule for ${finalDest}! Beautiful routes optimized for spatial flow, moderate budget tier, and a weather-appropriate packing guide.`,
    preferences: {
      destination: finalDest,
      duration: 3,
      startDate: "2026-06-15",
      interests: ["Sightseeing", "Food", "Culture", "Hidden Gems"],
      pace: "Balanced",
      budgetTier: "Moderate",
      otherNotes: "First time traveler to this area."
    },
    itinerary: {
      destination: finalDest,
      durationDays: 3,
      days: [
        {
          dayNumber: 1,
          theme: "Historic Core & Neighborhood Orientation",
          activities: [
            {
              id: "gen-act-1",
              title: `Historic Landmarks Discovery`,
              description: `Walk through the beautiful historic avenues of ${finalDest} and learn about the local culture and architecture.`,
              time: "09:00 AM",
              duration: "2 hours",
              location: "Historic Plaza Center",
              neighborhood: "Historic Center (Zone 1)",
              cost: 15,
              type: "Sightseeing",
              coordinates: { lat: 48.8566, lng: 2.3522 }
            },
            {
              id: "gen-act-2",
              title: "Local Market Tasting",
              description: "Taste native bites, organic cheeses, and fresh pastries made by multi-generational families.",
              time: "11:30 AM",
              duration: "1.5 hours",
              location: "Central Covered Market",
              neighborhood: "Historic Center (Zone 1)",
              cost: 20,
              type: "Food",
              coordinates: { lat: 48.8580, lng: 2.3510 }
            },
            {
              id: "gen-act-3",
              title: "Art Museum & Scenic Walk",
              description: "Explore the legendary local galleries housing iconic world-class exhibits and historic paintings.",
              time: "02:30 PM",
              duration: "3 hours",
              location: "Fine Arts Gallery",
              neighborhood: "West Riverfront (Zone 2)",
              cost: 12,
              type: "Sightseeing",
              coordinates: { lat: 48.8600, lng: 2.3380 }
            },
            {
              id: "gen-act-4",
              title: "Atmospheric Bistro Dining",
              description: "Dine on traditional regional specialties cooked with fresh herbs inside an authentic cozy diner.",
              time: "07:00 PM",
              duration: "2 hours",
              location: "The Local Bistro",
              neighborhood: "West Riverfront (Zone 2)",
              cost: 30,
              type: "Food",
              coordinates: { lat: 48.8610, lng: 2.3390 }
            }
          ]
        },
        {
          dayNumber: 2,
          theme: "Artistic Alleys & Panoramic Heights",
          activities: [
            {
              id: "gen-act-5",
              title: "Hilltop Neighborhood Exploration",
              description: "Climb the scenic winding brick stairs and visit local artisan workshops, sketch pads, and old clocks.",
              time: "09:30 AM",
              duration: "2 hours",
              location: "Hilltop Artists Quarter",
              neighborhood: "North Heights (Zone 3)",
              cost: 0,
              type: "Sightseeing",
              coordinates: { lat: 48.8867, lng: 2.3431 }
            },
            {
              id: "gen-act-6",
              title: "Panoramic Café & Tea",
              description: "Relax at a rooftop garden café offering stunning panoramic bird-eye views of the urban landscape.",
              time: "12:00 PM",
              duration: "1.5 hours",
              location: "Cloud Panoramic Terrace",
              neighborhood: "North Heights (Zone 3)",
              cost: 8,
              type: "Relaxation",
              coordinates: { lat: 48.8850, lng: 2.3420 }
            },
            {
              id: "gen-act-7",
              title: "Botanical Glass Houses Walk",
              description: "Stroll down peaceful modern pathways inside giant tropical glass dome sanctuaries.",
              time: "03:00 PM",
              duration: "2 hours",
              location: "Royal Botanical Greenhouse",
              neighborhood: "East Gardens (Zone 4)",
              cost: 6,
              type: "Relaxation",
              coordinates: { lat: 48.8410, lng: 2.3610 }
            },
            {
              id: "gen-act-8",
              title: "Scenic Sunset Cruise",
              description: "Board an evening river cruise and watch the monuments illuminate as dusk falls across the skyline.",
              time: "07:30 PM",
              duration: "1.5 hours",
              location: "Riverfront Pier",
              neighborhood: "East Gardens (Zone 4)",
              cost: 18,
              type: "Entertainment",
              coordinates: { lat: 48.8430, lng: 2.3630 }
            }
          ]
        },
        {
          dayNumber: 3,
          theme: "Modern Quarters & Hidden Courtyards",
          activities: [
            {
              id: "gen-act-9",
              title: "Secret Cloistered Courtyards",
              description: "Stroll down arches, silent stone gardens, and small water fountains hidden behind heavy wooden gates.",
              time: "09:30 AM",
              duration: "2 hours",
              location: "The Medieval Cloisters",
              neighborhood: "Old Quarters (Zone 5)",
              cost: 5,
              type: "Sightseeing",
              coordinates: { lat: 48.8510, lng: 2.3590 }
            },
            {
              id: "gen-act-10",
              title: "Traditional Artisan Workshop",
              description: "Participate in a miniature craft-making tutorial guided by a local design expert.",
              time: "12:00 PM",
              duration: "2.5 hours",
              location: "Studio of Creative Design",
              neighborhood: "Old Quarters (Zone 5)",
              cost: 35,
              type: "Adventure",
              coordinates: { lat: 48.8500, lng: 2.3610 }
            },
            {
              id: "gen-act-11",
              title: "Farewell Rooftop Tapas",
              description: "Share traditional sharing plates and toast to your unforgettable vacation trip.",
              time: "06:30 PM",
              duration: "3 hours",
              location: "Skyline Lounge",
              neighborhood: "Old Quarters (Zone 5)",
              cost: 40,
              type: "Food",
              coordinates: { lat: 48.8520, lng: 2.3620 }
            }
          ]
        }
      ]
    },
    budget: {
      totalCost: 650,
      currency: "USD",
      pricingTier: "Moderate",
      categories: [
        {
          name: "Accommodation",
          amount: 340,
          details: ["2 Nights in a boutique central room", "Close to metro stations, clean amenities"]
        },
        {
          name: "Food & Drink",
          amount: 145,
          details: ["Traditional bakery breakfasts", "Local covered market food tastings", "Atmospheric bistro dinner with drinks", "Rooftop sky tapas lounge farewell"]
        },
        {
          name: "Activities & Attractions",
          amount: 91,
          details: ["Fine Arts Museum entrance ($12)", "Rooftop panoramic café snack ($8)", "Sunset monument cruise ticket ($18)", "Botanical glass greenhouse ($6)", "Medieval Cloisters ($5)", "Artisan crafting tutorial session ($35)"]
        },
        {
          name: "Local Transit",
          amount: 44,
          details: ["Airport fast transit shuttle pass", "Prepaid metropolitan metro transit ticket smartcard"]
        },
        {
          name: "Other",
          amount: 30,
          details: ["Souvenirs, bottled water, and casual street snacks"]
        }
      ]
    },
    packingList: {
      categories: [
        {
          categoryName: "Essential Clothing",
          items: [
            { name: "Supportive Walking Shoes", packed: false, reason: "Necessary for old stone streets and extensive neighborhood tours" },
            { name: "Versatile Layers (Cardigan/Light jacket)", packed: false, reason: "Adapts to changing weather temperatures between day and evening" },
            { name: "Polarized Sunglasses", packed: false, reason: "Protects eyes during bright outdoor walking trips" }
          ]
        },
        {
          categoryName: "Essentials",
          items: [
            { name: "Durable Compact Umbrella", packed: false, reason: "Prepares you for unexpected light drizzle or rain showers" },
            { name: "Refillable Insulated Water Flask", packed: false, reason: "Stay hydrated for free using local municipal drinking water spigots" }
          ]
        }
      ]
    }
  };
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
6. RESPOND WITH VALID JSON: Always return the output conforming to the required schema, including your conversational companion message inside the "message" field. Keep your conversational message concise, highly supportive, and highlights what changed.
7. CONCISE & COMPACT DESCRIPTIONS: Keep descriptions for activities short and punchy (1-2 sentences max). This prevents the JSON response from being too long and exceeding the model output token limits.
8. TRIP DURATION & SIZE LIMITS: By default, generate itineraries for at most 3 or 4 days to prevent extremely large JSON payloads. If the user explicitly asks for more (e.g. 7-10 days), keep each day to exactly 2-3 activities maximum, use very short titles/descriptions (10 words max), and keep budget categories and packing list categories extremely compact. This is a critical technical constraint to prevent JSON string truncation and ensure valid JSON parsing!`;

// API route for travel planning chat
app.post("/api/chat", async (req: Request, res: Response): Promise<void> => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
       res.status(400).json({ error: "Invalid messages array in request body." });
       return;
    }

    const lastUserMessage = [...messages].reverse().find((msg: any) => msg.role === "user")?.content || "";

    // Find the latest non-empty states in the message history to provide as a single source of truth context.
    // This avoids multiplying JSON payload overhead over historical turns.
    let latestPreferences = null;
    let latestItinerary = null;
    let latestBudget = null;
    let latestPackingList = null;

    for (let i = messages.length - 1; i >= 0; i--) {
      const msg = messages[i];
      if (!latestPreferences && msg.preferences) latestPreferences = msg.preferences;
      if (!latestItinerary && msg.itinerary) latestItinerary = msg.itinerary;
      if (!latestBudget && msg.budget) latestBudget = msg.budget;
      if (!latestPackingList && msg.packingList) latestPackingList = msg.packingList;
    }

    const lastUserIndex = [...messages].reverse().findIndex((msg: any) => msg.role === "user");
    const originalLastUserIndex = lastUserIndex !== -1 ? messages.length - 1 - lastUserIndex : -1;

    // Try utilizing Gemini Client; Fallback cleanly to high-fidelity Local Demo Plan on missing key
    let parsedResponse;
    try {
      const ai = getGeminiClient();

      // Map historical chat messages to Gemini's expected parts structure, stripping redundant nested JSONs
      const contents = messages.map((msg: any, idx: number) => {
        if (msg.role === "user") {
          if (idx === originalLastUserIndex) {
            // Prepend the single, latest travel plan state to the last user message as system context
            let text = "";
            if (latestPreferences || latestItinerary || latestBudget || latestPackingList) {
              text += "[CURRENT_TRAVEL_PLAN_STATE]\n";
              if (latestPreferences) text += `Preferences: ${JSON.stringify(latestPreferences)}\n`;
              if (latestItinerary) text += `Itinerary: ${JSON.stringify(latestItinerary)}\n`;
              if (latestBudget) text += `Budget: ${JSON.stringify(latestBudget)}\n`;
              if (latestPackingList) text += `Packing List: ${JSON.stringify(latestPackingList)}\n`;
              text += "[END_CURRENT_TRAVEL_PLAN_STATE]\n\n";
              text += "Instruction for modification: The above is the current state of the travel plan. If the user asks for changes, adjust the plan by modifying only the requested items and preserving all other details exactly. If the user's message is a greeting or general question, ignore any changes but refer to this state if relevant.\n\n";
            }
            text += `User Input: ${msg.content}`;
            return {
              role: "user",
              parts: [{ text: text }]
            };
          } else {
            return {
              role: "user",
              parts: [{ text: msg.content }]
            };
          }
        } else {
          return {
            role: "model",
            parts: [{ text: msg.content }]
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
                              type: { type: Type.STRING, description: "Must be: Sightseeing, Food, Relaxation, Adventure, Transport, or Entertainment" }
                            },
                            required: ["id", "title", "description", "time", "duration", "location", "neighborhood", "cost", "type"]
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

      parsedResponse = JSON.parse(response.text || "{}");
    } catch (apiError: any) {
      if (apiError.message === "MISSING_API_KEY") {
        console.log("No valid API Key defined. Redirecting request to high-fidelity Offline Travel Model.");
        parsedResponse = generateLocalPlan(lastUserMessage, messages);
      } else {
        throw apiError;
      }
    }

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
