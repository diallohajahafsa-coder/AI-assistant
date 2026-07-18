export interface Activity {
  id: string;
  title: string;
  description: string;
  time: string; // e.g. "09:00 AM"
  duration: string; // e.g. "2 hours"
  location: string;
  neighborhood: string;
  cost: number;
  type: "Sightseeing" | "Food" | "Relaxation" | "Adventure" | "Transport" | "Entertainment";
  coordinates?: {
    lat: number; // custom mapping offset from destination center, e.g. between -0.05 and +0.05
    lng: number;
  };
}

export interface DayItinerary {
  dayNumber: number;
  theme: string;
  activities: Activity[];
}

export interface Itinerary {
  destination: string;
  durationDays: number;
  days: DayItinerary[];
}

export interface BudgetCategory {
  name: "Accommodation" | "Food & Drink" | "Activities & Attractions" | "Local Transit" | "Other";
  amount: number;
  details: string[];
}

export interface Budget {
  totalCost: number;
  currency: string;
  pricingTier: "Budget" | "Moderate" | "Luxury";
  categories: BudgetCategory[];
}

export interface PackingItem {
  name: string;
  packed: boolean;
  reason: string;
}

export interface PackingCategory {
  categoryName: string;
  items: PackingItem[];
}

export interface PackingChecklist {
  categories: PackingCategory[];
}

export interface TravelPreferences {
  destination: string;
  duration: number;
  startDate?: string;
  interests: string[];
  pace: "Packed" | "Balanced" | "Relaxed";
  budgetTier: "Budget" | "Moderate" | "Luxury";
  otherNotes?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  itinerary?: Itinerary;
  budget?: Budget;
  packingList?: PackingChecklist;
  preferences?: TravelPreferences;
}
