import React, { useState, useEffect } from "react";
import {
  Compass,
  MapPin,
  Calendar,
  Luggage,
  DollarSign,
  RotateCcw,
  Sparkles,
  Info,
  Layers,
  Heart
} from "lucide-react";
import ChatConsole from "./components/ChatConsole";
import ItineraryView from "./components/ItineraryView";
import BudgetView from "./components/BudgetView";
import PackingView from "./components/PackingView";
import PreferenceCard from "./components/PreferenceCard";
import { ChatMessage, Itinerary, Budget, PackingChecklist, TravelPreferences } from "./types";

export default function App() {
  // Try loading initial states from localStorage for durable user persistence
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("travel_planner_messages");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [itinerary, setItinerary] = useState<Itinerary | undefined>(() => {
    const saved = localStorage.getItem("travel_planner_itinerary");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return undefined; }
    }
    return undefined;
  });

  const [budget, setBudget] = useState<Budget | undefined>(() => {
    const saved = localStorage.getItem("travel_planner_budget");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return undefined; }
    }
    return undefined;
  });

  const [packingList, setPackingList] = useState<PackingChecklist | undefined>(() => {
    const saved = localStorage.getItem("travel_planner_packing_list");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return undefined; }
    }
    return undefined;
  });

  const [preferences, setPreferences] = useState<TravelPreferences | undefined>(() => {
    const saved = localStorage.getItem("travel_planner_preferences");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return undefined; }
    }
    return undefined;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("travel_planner_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [packedItemIds, setPackedItemIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("travel_planner_packed_items");
    return saved ? JSON.parse(saved) : [];
  });

  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"itinerary" | "budget" | "packing">("itinerary");
  const [errorText, setErrorText] = useState<string | null>(null);

  // Sync state changes to localStorage
  useEffect(() => {
    localStorage.setItem("travel_planner_messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if (itinerary) localStorage.setItem("travel_planner_itinerary", JSON.stringify(itinerary));
  }, [itinerary]);

  useEffect(() => {
    if (budget) localStorage.setItem("travel_planner_budget", JSON.stringify(budget));
  }, [budget]);

  useEffect(() => {
    if (packingList) localStorage.setItem("travel_planner_packing_list", JSON.stringify(packingList));
  }, [packingList]);

  useEffect(() => {
    if (preferences) localStorage.setItem("travel_planner_preferences", JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    localStorage.setItem("travel_planner_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("travel_planner_packed_items", JSON.stringify(packedItemIds));
  }, [packedItemIds]);

  // Greeting Message trigger if conversation is empty
  useEffect(() => {
    if (messages.length === 0) {
      const greeting: ChatMessage = {
        id: "greet-1",
        role: "assistant",
        content: `👋 Hello there! I am your AI Travel Companion. 

Whether you have a specific city in mind (like "Paris for 5 days") or a general escape dream ("somewhere warm and beachy under $1500"), I am here to help you design the perfect getaway! 

Let's start. Where are we heading? Tell me details like travel season, travel pace (Relaxed, Balanced, Packed), and things you love to do!`,
        timestamp: new Date().toISOString()
      };
      setMessages([greeting]);
    }
  }, [messages]);

  // Call the server API endpoint for plan generation and refinement
  const handleSendMessage = async (text: string) => {
    setErrorText(null);
    setIsLoading(true);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString()
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);

    try {
      // Proxy request to Express server-side Gemini client
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to parse travel assistant reply.");
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.message,
        timestamp: new Date().toISOString(),
        itinerary: data.itinerary || itinerary,
        budget: data.budget || budget,
        packingList: data.packingList || packingList,
        preferences: data.preferences || preferences
      };

      setMessages((prev) => [...prev, assistantMsg]);

      // Smart tab transition based on updated resources
      if (data.itinerary) {
        setItinerary(data.itinerary);
        setActiveTab("itinerary");
      }
      if (data.budget) {
        setBudget(data.budget);
        // If they ask for budget specifically or itinerary is empty, switch tab
        if (!data.itinerary) setActiveTab("budget");
      }
      if (data.packingList) {
        setPackingList(data.packingList);
        if (!data.itinerary && !data.budget) setActiveTab("packing");
      }
      if (data.preferences) {
        setPreferences(data.preferences);
      }

    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "An error occurred while building the schedule.");
      
      // Inject error warning message to feed
      const systemWarn: ChatMessage = {
        id: `warn-${Date.now()}`,
        role: "assistant",
        content: `⚠️ Note: ${err.message || "An unexpected issue occurred."}\n\nPlease check your server credentials or make sure your internet is working properly.`,
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, systemWarn]);
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle activity favorites
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  // Toggle packed checklists
  const handleTogglePacked = (id: string) => {
    setPackedItemIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Reset function to clear cached plans
  const handleReset = () => {
    if (window.confirm("Are you sure you want to delete current itinerary and reset all preferences?")) {
      localStorage.removeItem("travel_planner_messages");
      localStorage.removeItem("travel_planner_itinerary");
      localStorage.removeItem("travel_planner_budget");
      localStorage.removeItem("travel_planner_packing_list");
      localStorage.removeItem("travel_planner_preferences");
      localStorage.removeItem("travel_planner_favorites");
      localStorage.removeItem("travel_planner_packed_items");

      setMessages([]);
      setItinerary(undefined);
      setBudget(undefined);
      setPackingList(undefined);
      setPreferences(undefined);
      setFavorites([]);
      setPackedItemIds([]);
      setErrorText(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-indigo-500/30">
      {/* Visual Top Highlight Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500"></div>

      {/* Header */}
      <header className="px-6 py-4 border-b border-slate-900 bg-slate-950/80 backdrop-blur sticky top-0 z-40 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-rose-500 p-[1px]">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
              <Compass className="w-4 h-4 text-indigo-400 animate-spin-slow" />
            </div>
          </div>
          <div>
            <h1 className="text-sm font-extrabold text-white tracking-wide uppercase font-mono">
              Dynamic Travel Planner
            </h1>
            <p className="text-[10px] text-slate-500 leading-none mt-0.5">
              Hyper-Personalized AI Itinerary & Budget Suite
            </p>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-3">
          {favorites.length > 0 && (
            <div className="hidden sm:flex items-center gap-1 bg-rose-950/20 border border-rose-500/10 px-3 py-1 rounded-full text-[10px] font-bold font-mono text-rose-400">
              <Heart className="w-3 h-3 fill-current" />
              <span>{favorites.length} Saved Places</span>
            </div>
          )}

          <button
            onClick={handleReset}
            className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-[10px] font-bold font-mono text-slate-400 hover:text-white rounded-lg transition-all duration-150 cursor-pointer flex items-center gap-1.5 focus:outline-none"
            title="Reset trip preferences and chat history"
          >
            <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
            <span>Clear Workspace</span>
          </button>
        </div>
      </header>

      {/* Main Work Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[calc(100vh-80px)]">
        
        {/* Left Side: Conversational Companion Chat Console (5 Grid Cols) */}
        <div className="lg:col-span-5 h-[650px] lg:h-auto flex flex-col min-h-0">
          <ChatConsole
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            preferences={preferences}
          />
        </div>

        {/* Right Side: Interactive Visual Workspace (7 Grid Cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-6 min-h-0">
          
          {/* Confirmed Preference Card summary at top (only shown once target is set) */}
          <PreferenceCard preferences={preferences} />

          {/* Tab Navigation for Workspace Views */}
          <div className="bg-slate-900/60 p-1.5 border border-slate-850 rounded-2xl flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab("itinerary")}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition duration-200 cursor-pointer ${
                activeTab === "itinerary"
                  ? "bg-slate-950 text-white border border-slate-800 shadow-md"
                  : "text-slate-400 hover:text-white hover:bg-slate-900/40"
              }`}
            >
              <Compass className={`w-4 h-4 ${activeTab === "itinerary" ? "text-indigo-400" : ""}`} />
              <span>🗺️ Daily Timeline</span>
            </button>

            <button
              onClick={() => setActiveTab("budget")}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition duration-200 cursor-pointer ${
                activeTab === "budget"
                  ? "bg-slate-950 text-white border border-slate-800 shadow-md"
                  : "text-slate-400 hover:text-white hover:bg-slate-900/40"
              }`}
            >
              <DollarSign className={`w-4 h-4 ${activeTab === "budget" ? "text-amber-400" : ""}`} />
              <span>💰 Budget Estimate</span>
            </button>

            <button
              onClick={() => setActiveTab("packing")}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition duration-200 cursor-pointer ${
                activeTab === "packing"
                  ? "bg-slate-950 text-white border border-slate-800 shadow-md"
                  : "text-slate-400 hover:text-white hover:bg-slate-900/40"
              }`}
            >
              <Luggage className={`w-4 h-4 ${activeTab === "packing" ? "text-emerald-400" : ""}`} />
              <span>🧳 Packing Checklist</span>
            </button>
          </div>

          {/* Active Workspace View Rendering */}
          <div className="flex-1 bg-slate-900/30 border border-slate-900 rounded-2xl p-6 overflow-y-auto max-h-[800px] scrollbar-thin">
            {activeTab === "itinerary" && (
              <ItineraryView
                itinerary={itinerary}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            {activeTab === "budget" && (
              <BudgetView budget={budget} onSendAdjustmentPrompt={handleSendMessage} />
            )}

            {activeTab === "packing" && (
              <PackingView
                packingList={packingList}
                packedItemIds={packedItemIds}
                onTogglePacked={handleTogglePacked}
                onSendAdjustmentPrompt={handleSendMessage}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer warning indicators */}
      <footer className="px-6 py-4 border-t border-slate-900 bg-slate-950 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono gap-3">
        <span>© 2026 Dynamic Travel Planner • Powered by Gemini 3.5 Flash</span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-indigo-500" />
            <span>Geographic Routes Auto-Optimized</span>
          </span>
          <span className="flex items-center gap-1">
            <Info className="w-3 h-3 text-indigo-500" />
            <span>Persistent Offline Cache Active</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
