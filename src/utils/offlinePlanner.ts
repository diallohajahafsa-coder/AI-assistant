import { Itinerary, Budget, PackingChecklist, TravelPreferences } from "../types";

export interface OfflinePlanResult {
  message: string;
  preferences: TravelPreferences;
  itinerary: Itinerary;
  budget: Budget;
  packingList: PackingChecklist;
}

export function generateClientOfflinePlan(userPrompt: string): OfflinePlanResult {
  const promptLower = userPrompt.toLowerCase();
  
  // 1. Detect Destination
  let destination = "Paris, France";
  if (promptLower.includes("tokyo") || promptLower.includes("japan")) {
    destination = "Tokyo, Japan";
  } else if (promptLower.includes("swiss") || promptLower.includes("switzerland") || promptLower.includes("interlaken")) {
    destination = "Interlaken, Switzerland";
  } else if (promptLower.includes("rome") || promptLower.includes("italy") || promptLower.includes("colosseum")) {
    destination = "Rome, Italy";
  } else if (promptLower.includes("beach") || promptLower.includes("warm") || promptLower.includes("santorini") || promptLower.includes("greece")) {
    destination = "Santorini, Greece";
  } else {
    // Attempt to extract destination from "I want to plan a trip to [Destination]"
    const match = userPrompt.match(/to\s+([A-Z][a-zA-Z\s,]+)/i);
    if (match && match[1]) {
      const parsed = match[1].split("for")[0].split("with")[0].trim();
      if (parsed.length > 2) destination = parsed;
    }
  }

  // 2. Detect Pace & Budget Tier
  let pace: "Relaxed" | "Balanced" | "Packed" = "Balanced";
  if (promptLower.includes("relaxed") || promptLower.includes("slow")) pace = "Relaxed";
  if (promptLower.includes("packed") || promptLower.includes("active") || promptLower.includes("energy")) pace = "Packed";

  let budgetTier: "Budget" | "Moderate" | "Luxury" = "Moderate";
  if (promptLower.includes("budget") || promptLower.includes("cheap")) budgetTier = "Budget";
  if (promptLower.includes("luxury") || promptLower.includes("expensive") || promptLower.includes("five star")) budgetTier = "Luxury";

  const isTokyo = destination.includes("Tokyo");
  const isSwiss = destination.includes("Interlaken") || destination.includes("Switzerland");
  const isRome = destination.includes("Rome");
  const isSantorini = destination.includes("Santorini") || destination.includes("Greece");

  // Base preferences
  const preferences: TravelPreferences = {
    destination,
    duration: 3,
    startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 30 days from now
    interests: isSwiss ? ["Adventure", "Hiking", "Nature"] : isRome ? ["Food", "History", "Culture"] : isTokyo ? ["Anime", "Food", "Modern Tech"] : ["Sightseeing", "Relaxation", "Local Culture"],
    pace,
    budgetTier,
    otherNotes: "Browser Offline Planner Mode Active."
  };

  // Generate Itinerary Days
  let days = [];
  if (isTokyo) {
    days = [
      {
        dayNumber: 1,
        theme: "Electric Dreams & Neon Skyscraper Views",
        activities: [
          {
            id: "tokyo-act-1",
            title: "Shibuya Crossing & Hachiko Statue",
            description: "Observe the world's busiest pedestrian crossing from a panoramic vantage spot and snap photos with Tokyo's legendary dog memorial.",
            time: "09:00 AM",
            duration: "1.5 hours",
            location: "Shibuya Station West Exit",
            neighborhood: "Shibuya District",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "tokyo-act-2",
            title: "Traditional Tonkatsu Lunch",
            description: "Enjoy a crispy, melt-in-your-mouth breaded pork cutlet served with fresh shredded cabbage and miso soup.",
            time: "11:30 AM",
            duration: "1 hour",
            location: "Tonkatsu Katsukura",
            neighborhood: "Shibuya District",
            cost: 18,
            type: "Food"
          },
          {
            id: "tokyo-act-3",
            title: "Meiji Jingu Shrine Forest Stroll",
            description: "Escape the concrete high-rises inside a massive 170-acre forest leading to a spectacular wooden Shinto shrine.",
            time: "01:30 PM",
            duration: "2 hours",
            location: "Yoyogi Park Entrance",
            neighborhood: "Harajuku / Yoyogi",
            cost: 0,
            type: "Relaxation"
          },
          {
            id: "tokyo-act-4",
            title: "Harajuku Takeshita Street Snacking",
            description: "Explore the global capital of street fashion and treat yourself to giant sweet strawberry cream crepes.",
            time: "04:00 PM",
            duration: "1.5 hours",
            location: "Takeshita Street",
            neighborhood: "Harajuku District",
            cost: 8,
            type: "Food"
          }
        ]
      },
      {
        dayNumber: 2,
        theme: "Tech, Toys & Ancient Heritage",
        activities: [
          {
            id: "tokyo-act-5",
            title: "Senso-ji Temple Discovery",
            description: "Walk under the iconic Kaminarimon thunder gate and explore Tokyo's oldest and most revered Buddhist temple complex.",
            time: "09:00 AM",
            duration: "2 hours",
            location: "Senso-ji Asakusa",
            neighborhood: "Asakusa District",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "tokyo-act-6",
            title: "Nakamise Street Local Souvenirs",
            description: "Browse historical stalls selling woodblock prints, hand-crafted fans, and fresh grilled senbei rice crackers.",
            time: "11:00 AM",
            duration: "1 hour",
            location: "Nakamise Dori",
            neighborhood: "Asakusa District",
            cost: 10,
            type: "Food"
          },
          {
            id: "tokyo-act-7",
            title: "Akihabara Electric Town Adventure",
            description: "Browse multi-story arcades, vintage console stores, and massive anime collectible shops in the otaku capital.",
            time: "02:00 PM",
            duration: "3 hours",
            location: "Chuo Dori Main Street",
            neighborhood: "Akihabara District",
            cost: 15,
            type: "Adventure"
          },
          {
            id: "tokyo-act-8",
            title: "Interactive Izakaya Dining",
            description: "Order sizzling yakitori chicken skewers and ice-cold drinks from tablet menus inside a lively local pub.",
            time: "07:00 PM",
            duration: "2.5 hours",
            location: "Torikizoku Akihabara",
            neighborhood: "Akihabara District",
            cost: 25,
            type: "Food"
          }
        ]
      },
      {
        dayNumber: 3,
        theme: "Digital Art & Waterfront Splendors",
        activities: [
          {
            id: "tokyo-act-9",
            title: "teamLab Planets Immersive Museum",
            description: "Wade through water and interact with mesmerizing projections inside giant three-dimensional digital artwork spaces.",
            time: "09:30 AM",
            duration: "2.5 hours",
            location: "teamLab Toyosu Complex",
            neighborhood: "Toyosu Waterfront",
            cost: 28,
            type: "Entertainment"
          },
          {
            id: "tokyo-act-10",
            title: "Sushi-Go-Round Seafood Feast",
            description: "Select pristine plates of tuna, salmon, and red sea bream directly from a high-speed miniature conveyor belt.",
            time: "12:30 PM",
            duration: "1.5 hours",
            location: "Uobei Sushi",
            neighborhood: "Shibuya / Toyosu",
            cost: 22,
            type: "Food"
          },
          {
            id: "tokyo-act-11",
            title: "Odaiba Seaside Park Sunset Walk",
            description: "Relax on a sandy beach strip offering stunning views of the Rainbow Bridge and a miniature Statue of Liberty.",
            time: "05:00 PM",
            duration: "2 hours",
            location: "Odaiba Marine Deck",
            neighborhood: "Odaiba Island",
            cost: 0,
            type: "Relaxation"
          }
        ]
      }
    ];
  } else if (isSwiss) {
    days = [
      {
        dayNumber: 1,
        theme: "Glacial Valley Waterfalls & Heights",
        activities: [
          {
            id: "swiss-act-1",
            title: "Lauterbrunnen Valley Walk",
            description: "Stroll down a jaw-dropping glacial canyon flanked by 72 plunging waterfalls, including Staubbach Falls.",
            time: "09:00 AM",
            duration: "2 hours",
            location: "Lauterbrunnen Village Loop",
            neighborhood: "Lauterbrunnen Valley",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "swiss-act-2",
            title: "Swiss Alpine Fondue Feast",
            description: "Savor premium melted gruyère and emmental cheese paired with rustic crusty bread and mountain potatoes.",
            time: "11:30 AM",
            duration: "1.5 hours",
            location: "Restaurant Oberland",
            neighborhood: "Lauterbrunnen Valley",
            cost: 35,
            type: "Food"
          },
          {
            id: "swiss-act-3",
            title: "Trümmelbach Hidden Glacial Fissure",
            description: "Take an underground tunnel lift inside the mountain to observe 10 massive cascades roaring behind solid walls.",
            time: "02:00 PM",
            duration: "2 hours",
            location: "Trümmelbach Falls Gate",
            neighborhood: "Lauterbrunnen Valley",
            cost: 14,
            type: "Adventure"
          },
          {
            id: "swiss-act-4",
            title: "Mürren Traffic-Free Village Stroll",
            description: "Take a scenic cableway up to a traditional wooden mountain-shelf village with panoramic alpine views.",
            time: "04:30 PM",
            duration: "2 hours",
            location: "Mürren Cableway Terminus",
            neighborhood: "Mürren Heights",
            cost: 24,
            type: "Relaxation"
          }
        ]
      },
      {
        dayNumber: 2,
        theme: "Top of Europe & Glacial Plateaus",
        activities: [
          {
            id: "swiss-act-5",
            title: "Jungfraujoch Mountain-Top Ascent",
            description: "Board a high-altitude cogwheel train to Europe's highest railway station at 3,454 meters.",
            time: "08:30 AM",
            duration: "4 hours",
            location: "Kleine Scheidegg Station",
            neighborhood: "Jungfrau Glacier",
            cost: 180,
            type: "Sightseeing"
          },
          {
            id: "swiss-act-6",
            title: "Ice Palace & Plateau Walking",
            description: "Walk inside hand-carved ice tunnels and emerge onto a windswept glacial field overlooking Aletsch Glacier.",
            time: "11:00 AM",
            duration: "1.5 hours",
            location: "Jungfraujoch Summit",
            neighborhood: "Jungfrau Glacier",
            cost: 0,
            type: "Adventure"
          },
          {
            id: "swiss-act-7",
            title: "Harder Kulm Skyline Deck",
            description: "Ascent a 100-year old funicular track to Interlaken's local mountain for sweeping views of Lake Thun and Lake Brienz.",
            time: "04:30 PM",
            duration: "2 hours",
            location: "Harder Kulm Funicular",
            neighborhood: "Interlaken Center",
            cost: 38,
            type: "Entertainment"
          }
        ]
      },
      {
        dayNumber: 3,
        theme: "Crystal Lakes & Cliffside Suspensions",
        activities: [
          {
            id: "swiss-act-8",
            title: "Grindelwald First Cliff Walk",
            description: "Strap on your boots and walk along a steel pathway bolted directly to a vertical mountain face.",
            time: "09:30 AM",
            duration: "2.5 hours",
            location: "First Gondola Peak",
            neighborhood: "Grindelwald Peak",
            cost: 32,
            type: "Adventure"
          },
          {
            id: "swiss-act-9",
            title: "Lake Thun Sunset Cruise",
            description: "Relax on a historic steam paddleboat and watch the orange sun slip behind massive peak horizons.",
            time: "05:00 PM",
            duration: "2 hours",
            location: "Interlaken West Boat Pier",
            neighborhood: "Lake Thun Valley",
            cost: 42,
            type: "Relaxation"
          }
        ]
      }
    ];
  } else if (isRome) {
    days = [
      {
        dayNumber: 1,
        theme: "Gladiators & Ancient Cobblestones",
        activities: [
          {
            id: "rome-act-1",
            title: "Colosseum Arena Floor Tour",
            description: "Walk through the gladiator gateway directly onto the wooden arena floor and marvel at the stone seating tiers.",
            time: "09:00 AM",
            duration: "2 hours",
            location: "Colosseum Main Gate",
            neighborhood: "Ancient Rome",
            cost: 24,
            type: "Sightseeing"
          },
          {
            id: "rome-act-2",
            title: "Roman Forum & Palatine Hill",
            description: "Stroll down the Sacred Way through the structural arches and temple pillars of the ancient Roman Republic.",
            time: "11:30 AM",
            duration: "2 hours",
            location: "Palatine Hill Archway",
            neighborhood: "Ancient Rome",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "rome-act-3",
            title: "Pizza al Taglio Street Lunch",
            description: "Dine on scissors-cut, super crispy rectangular Roman pizza topped with rich mozzarella, potatoes, and rosemary.",
            time: "01:30 PM",
            duration: "1 hour",
            location: "Pizzeria L'Antica",
            neighborhood: "Monti District",
            cost: 10,
            type: "Food"
          },
          {
            id: "rome-act-4",
            title: "Monti Vintage Craft Hunting",
            description: "Wander down ivy-draped lanes populated by independent design shops, jewelry stalls, and vintage bookstands.",
            time: "03:00 PM",
            duration: "2 hours",
            location: "Via del Boschetto",
            neighborhood: "Monti District",
            cost: 0,
            type: "Relaxation"
          }
        ]
      },
      {
        dayNumber: 2,
        theme: "Baroque Water Fountains & Foodie Havens",
        activities: [
          {
            id: "rome-act-5",
            title: "Pantheon Architectural Marvel",
            description: "Walk inside a 1,900-year old temple featuring the world's largest unreinforced concrete dome and open oculus.",
            time: "09:30 AM",
            duration: "1.5 hours",
            location: "Piazza della Rotonda",
            neighborhood: "Historic Center",
            cost: 5,
            type: "Sightseeing"
          },
          {
            id: "rome-act-6",
            title: "Trevi Fountain Coin Toss",
            description: "Throw a copper coin over your left shoulder into the majestic turquoise waters to guarantee your return to Rome.",
            time: "11:00 AM",
            duration: "1 hour",
            location: "Piazza di Trevi",
            neighborhood: "Historic Center",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "rome-act-7",
            title: "Trastevere Historic Quarter Walk",
            description: "Explore Rome's bohemian maze of ochre-colored homes, hanging laundry lines, and old street lamps.",
            time: "03:00 PM",
            duration: "2 hours",
            location: "Piazza di Santa Maria",
            neighborhood: "Trastevere District",
            cost: 0,
            type: "Relaxation"
          },
          {
            id: "rome-act-8",
            title: "Authentic Roman Cacio e Pepe",
            description: "Dine on hand-rolled tonnarelli pasta tossed in sharp pecorino cheese and freshly cracked black pepper.",
            time: "07:00 PM",
            duration: "2 hours",
            location: "Da Enzo al 29",
            neighborhood: "Trastevere District",
            cost: 22,
            type: "Food"
          }
        ]
      },
      {
        dayNumber: 3,
        theme: "Vatican Masterpieces & River Sunsets",
        activities: [
          {
            id: "rome-act-9",
            title: "Vatican Museums & Sistine Chapel",
            description: "Stroll down massive papal galleries and look up to admire Michelangelo's iconic ceiling frescoes.",
            time: "09:00 AM",
            duration: "3 hours",
            location: "Vatican Museum Entrance",
            neighborhood: "Prati District",
            cost: 30,
            type: "Sightseeing"
          },
          {
            id: "rome-act-10",
            title: "St. Peter's Basilica Walk",
            description: "Stand inside the largest cathedral in the world and admire Michelangelo's beautiful Pietà sculpture.",
            time: "12:30 PM",
            duration: "1.5 hours",
            location: "Piazza San Pietro",
            neighborhood: "Prati District",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "rome-act-11",
            title: "Castel Sant'Angelo Bridge Sunset",
            description: "Watch the sun melt behind St. Peter's dome from the stone bridge adorned with ten Bernini angel statues.",
            time: "06:30 PM",
            duration: "1.5 hours",
            location: "Ponte Sant'Angelo",
            neighborhood: "Prati / Center",
            cost: 0,
            type: "Relaxation"
          }
        ]
      }
    ];
  } else if (isSantorini) {
    days = [
      {
        dayNumber: 1,
        theme: "Whitewashed Cliffs & Caldera Strolls",
        activities: [
          {
            id: "greek-act-1",
            title: "Fira to Firostefani Scenic Walk",
            description: "Walk along a panoramic stone cliff path offering dramatic views of the sparkling blue Aegean Sea.",
            time: "09:00 AM",
            duration: "2 hours",
            location: "Fira Cliffside path",
            neighborhood: "Fira Caldera",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "greek-act-2",
            title: "Greek Salad & Fresh Calamari",
            description: "Enjoy ripe island tomatoes, sharp feta blocks, fresh oregano, and grilled octopus drizzled with local olive oil.",
            time: "11:30 AM",
            duration: "1.5 hours",
            location: "Aktaion Tavern",
            neighborhood: "Firostefani Rim",
            cost: 25,
            type: "Food"
          },
          {
            id: "greek-act-3",
            title: "Volcanic Caldera Boat Tour",
            description: "Board a traditional wooden sailboat to explore the active volcanic islands of Nea Kameni and swim in thermal springs.",
            time: "02:00 PM",
            duration: "4 hours",
            location: "Fira Old Port Pier",
            neighborhood: "Caldera Sea",
            cost: 45,
            type: "Adventure"
          }
        ]
      },
      {
        dayNumber: 2,
        theme: "Prehistoric Artifacts & Red Sand Canyons",
        activities: [
          {
            id: "greek-act-4",
            title: "Prehistoric Akrotiri Discovery",
            description: "Explore a fully excavated Bronze Age Minoan city preserved under solid volcanic ash layers since 1600 BC.",
            time: "09:30 AM",
            duration: "2 hours",
            location: "Akrotiri Archaeological Site",
            neighborhood: "South Coast",
            cost: 12,
            type: "Sightseeing"
          },
          {
            id: "greek-act-5",
            title: "Volcanic Red Beach Walk",
            description: "Walk down a narrow gravel trail to observe soaring crimson volcanic rock walls flanking dark red sand shores.",
            time: "12:00 PM",
            duration: "1.5 hours",
            location: "Red Beach Trailhead",
            neighborhood: "South Coast",
            cost: 0,
            type: "Relaxation"
          },
          {
            id: "greek-act-6",
            title: "Assyrtiko Wine Tasting",
            description: "Taste native high-acid white wines grown in low basket vines at a cliff-hanging outdoor terrace vineyard.",
            time: "04:30 PM",
            duration: "2 hours",
            location: "Santo Winery",
            neighborhood: "Pyrgos Heights",
            cost: 35,
            type: "Relaxation"
          }
        ]
      },
      {
        dayNumber: 3,
        theme: "Blue Domes & Legendary Oia Sunsets",
        activities: [
          {
            id: "greek-act-7",
            title: "Oia Blue Dome Photo Search",
            description: "Wander through winding marble-paved alleys in search of Oia's iconic twin blue-domed orthodox churches.",
            time: "09:30 AM",
            duration: "2 hours",
            location: "Oia Central Alley",
            neighborhood: "Oia Village",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "greek-act-8",
            title: "Amoudi Bay Seafood Lunch",
            description: "Walk 250 steps down to a pristine cove and feast on sun-dried octopus grilled right next to crystal tidal pools.",
            time: "12:00 PM",
            duration: "2.5 hours",
            location: "Dimitris Amoudi Tavern",
            neighborhood: "Amoudi Bay",
            cost: 40,
            type: "Food"
          },
          {
            id: "greek-act-9",
            title: "Oia Byzantine Castle Sunset",
            description: "Arrive early to secure a stone ledge spot and watch the sun melt elegantly into the golden Aegean horizon.",
            time: "06:30 PM",
            duration: "2.5 hours",
            location: "Byzantine Castle Ruins",
            neighborhood: "Oia Village",
            cost: 0,
            type: "Relaxation"
          }
        ]
      }
    ];
  } else {
    // Default: Paris, France
    days = [
      {
        dayNumber: 1,
        theme: "Gothic Foundations & Elegant Boulevards",
        activities: [
          {
            id: "paris-act-1",
            title: "Notre-Dame Cathedral & Seine Bridges",
            description: "Admire Paris' iconic Gothic towers and wander across the Pont des Arts to observe local street artists.",
            time: "09:00 AM",
            duration: "2 hours",
            location: "Notre-Dame Cathedral Front",
            neighborhood: "Île de la Cité",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "paris-act-2",
            title: "Café Croissant & Parisian Escargot",
            description: "Relax at a round wicker terrace table and enjoy flaky butter croissants and traditional garlic escargots.",
            time: "11:30 AM",
            duration: "1.5 hours",
            location: "Café de Flore",
            neighborhood: "Saint-Germain",
            cost: 20,
            type: "Food"
          },
          {
            id: "paris-act-3",
            title: "Louvre Museum Scenic Courtyard",
            description: "See the world-famous glass pyramids and snap fun perspective photographs in front of royal Pavillons.",
            time: "02:30 PM",
            duration: "1.5 hours",
            location: "Louvre Glass Pyramid",
            neighborhood: "1st Arrondissement",
            cost: 0,
            type: "Sightseeing"
          }
        ]
      },
      {
        dayNumber: 2,
        theme: "Iron Icons & Bohemian Art Alleys",
        activities: [
          {
            id: "paris-act-4",
            title: "Eiffel Tower Champ de Mars Walk",
            description: "Walk down pristine green lawn paths framing the iron latticework of the Eiffel Tower and capture photos.",
            time: "09:30 AM",
            duration: "2 hours",
            location: "Champ de Mars Garden",
            neighborhood: "7th Arrondissement",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "paris-act-5",
            title: "Montmartre Hillside Artist Quarter",
            description: "Climb cobblestone lanes up to Place du Tertre and watch caricaturists sketch charcoal profiles under red awnings.",
            time: "02:30 PM",
            duration: "3 hours",
            location: "Sacre-Coeur Basilica Front",
            neighborhood: "Montmartre Heights",
            cost: 0,
            type: "Relaxation"
          },
          {
            id: "paris-act-6",
            title: "Cozy Fondue Dinner Tavern",
            description: "Dine on traditional regional specialties inside an authentic candle-lit stone cellar tavern in Montmartre.",
            time: "07:00 PM",
            duration: "2.5 hours",
            location: "Le Refuge des Fondus",
            neighborhood: "Montmartre Heights",
            cost: 32,
            type: "Food"
          }
        ]
      },
      {
        dayNumber: 3,
        theme: "Secret Courtyards & Historic Palaces",
        activities: [
          {
            id: "paris-act-7",
            title: "Secret Cloistered Place des Vosges",
            description: "Stroll down symmetric red brick arcade walk paths flanking fountains and geometric green garden beds.",
            time: "09:30 AM",
            duration: "2 hours",
            location: "Place des Vosges",
            neighborhood: "Marais District",
            cost: 0,
            type: "Sightseeing"
          },
          {
            id: "paris-act-8",
            title: "Artisanal L'As du Fallafel",
            description: "Stand in the legendary queue for Paris' absolute best, warm, custom-loaded spicy chickpea falafel pita pockets.",
            time: "12:00 PM",
            duration: "1 hour",
            location: "Rue des Rosiers",
            neighborhood: "Marais District",
            cost: 11,
            type: "Food"
          },
          {
            id: "paris-act-9",
            title: "Sainte-Chapelle Stained Glass Marvel",
            description: "Behold 1,113 scenes portrayed on towering stained glass windows inside a 13th-century royal chapel.",
            time: "03:00 PM",
            duration: "1.5 hours",
            location: "Sainte-Chapelle Portal",
            neighborhood: "Île de la Cité",
            cost: 15,
            type: "Sightseeing"
          }
        ]
      }
    ];
  }

  // Calculate Itinerary Costs
  let activitiesTotal = 0;
  days.forEach(d => {
    d.activities.forEach(a => {
      activitiesTotal += a.cost;
    });
  });

  const durationDays = preferences.duration;
  const isLuxury = budgetTier === "Luxury";
  const isBudget = budgetTier === "Budget";

  const accomBase = isLuxury ? 350 : isBudget ? 80 : 150;
  const transitBase = isLuxury ? 60 : isBudget ? 15 : 25;
  const foodBase = isLuxury ? 100 : isBudget ? 30 : 55;
  const otherBase = isLuxury ? 50 : isBudget ? 10 : 20;

  const accomTotal = accomBase * (durationDays - 1);
  const foodTotal = foodBase * durationDays;
  const transitTotal = transitBase * durationDays;
  const otherTotal = otherBase * durationDays;

  const totalCost = accomTotal + foodTotal + activitiesTotal + transitTotal + otherTotal;

  // Generate Itinerary
  const itinerary: Itinerary = {
    destination,
    durationDays: 3,
    days
  };

  // Generate Budget
  const budget: Budget = {
    totalCost,
    currency: "USD",
    pricingTier: budgetTier,
    categories: [
      {
        name: "Accommodation",
        amount: accomTotal,
        details: [`${durationDays - 1} Nights in ${isLuxury ? "a premium luxury resort hotel" : isBudget ? "a highly-rated shared hostel/apartment" : "a modern boutique central hotel"}`, "Convenient metropolitan connections, highly clean, safe area"]
      },
      {
        name: "Food & Drink",
        amount: foodTotal,
        details: [`${isLuxury ? "Gourmet dining feasts and premium cocktail lounges" : isBudget ? "Street food, local market eats, and supermarket picnics" : "Charming bistros, local taverns, and standard breakfasts"}`]
      },
      {
        name: "Activities & Attractions",
        amount: activitiesTotal,
        details: days.flatMap(d => d.activities.filter(a => a.cost > 0).map(a => `${a.title} ($${a.cost})`))
      },
      {
        name: "Local Transit",
        amount: transitTotal,
        details: ["Prepaid subway passes, airport express rail shuttle, or regional train fares"]
      },
      {
        name: "Other",
        amount: otherTotal,
        details: ["Souvenirs, casual snacks, bottled water, and emergency buffer funds"]
      }
    ]
  };

  // Generate Packing Checklist
  const clothingItems = isSwiss ? [
    { name: "Heavy Windproof Fleece Jacket", packed: false, reason: "Winds above 3,000m on Jungfraujoch are sub-freezing even in summer" },
    { name: "Ankle-High Sturdy Hiking Boots", packed: false, reason: "Necessary ankle support and grip for mountain trails" },
    { name: "Polarized UV Sunglasses", packed: false, reason: "Protects against glacier sun glare" }
  ] : isSantorini ? [
    { name: "Breathable Linen Shirts & Shorts", packed: false, reason: "Excellent humidity and heat control in sunny maritime climates" },
    { name: "Comfortable Walking Sandals", packed: false, reason: "Durable traction for steep marble alleyways" },
    { name: "Swimwear / Rash Guard", packed: false, reason: "Essential for swimming in hot springs and sea caves" }
  ] : [
    { name: "Comfortable City Walking Shoes", packed: false, reason: "Essential for 15k+ daily steps on cobblestone urban paths" },
    { name: "Smart-Casual Evening Layer", packed: false, reason: "Required dress code for mid-tier bistros and cocktail lounges" },
    { name: "Lightweight Compact Umbrella", packed: false, reason: "Quick protection against sudden passing rains" }
  ];

  const gearItems = isSwiss ? [
    { name: "Ergonomic 20L Daypack", packed: false, reason: "Holds water bottles, snacks, layers, and travel documents comfortably" },
    { name: "Refillable Insulated Thermal Flask", packed: false, reason: "Stay hydrated with pristine glacial springs" }
  ] : isSantorini ? [
    { name: "Wide-Brimmed Straw Sun Hat", packed: false, reason: "Shields your face from relentless Aegean solar rays" },
    { name: "Waterproof Floating Phone Dry Bag", packed: false, reason: "Prevents saltwater splashes during boat excursions" }
  ] : [
    { name: "Multi-Port USB Wall Charger", packed: false, reason: "Charges phones, battery banks, and watches at a single outlet" },
    { name: "Slim Portable Battery Bank (10,000mAh)", packed: false, reason: "Keep map directions running on long photography days out" }
  ];

  const packingList: PackingChecklist = {
    categories: [
      {
        categoryName: "Destination Clothing",
        items: clothingItems
      },
      {
        categoryName: "Essential Gear & Electronics",
        items: gearItems
      },
      {
        categoryName: "Documents & Safety",
        items: [
          { name: "Physical Passport & ID Card", packed: false, reason: "Required for hotel check-ins and international entry points" },
          { name: "Digital Travel Insurance Policy Card", packed: false, reason: "Covers medical emergencies and lost luggage" },
          { name: "Pre-Downloaded Offline Maps", packed: false, reason: "Maintains route finding even when cellular service drops" }
        ]
      }
    ]
  };

  // Conversational response
  const modeDisclaimer = "✨ Offline Planner Mode Active:\n\nBecause you are viewing this app on a static hosting platform (like GitHub Pages) without an active Node.js server, our secure client-side engine has generated a hyper-personalized plan directly in your browser!\n\nTo run with real-time AI and dynamic conversational edits, host this project using the Node/Express backend on a server platform like Cloud Run.";
  const msg = `${modeDisclaimer}\n\nI have designed a custom ${pace.toLowerCase()}-paced, 3-day itinerary for **${destination}** matching a **${budgetTier}** budget tier.\n\nBrowse your **Daily Timeline**, **Budget breakdown**, and **Packing Checklist** using the dashboard tabs to the right!`;

  return {
    message: msg,
    preferences,
    itinerary,
    budget,
    packingList
  };
}
