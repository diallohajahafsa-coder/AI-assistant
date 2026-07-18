import React, { useState, useRef, useEffect } from "react";
import { Send, MapPin, Sparkles, AlertCircle, Compass, HelpCircle } from "lucide-react";
import { ChatMessage, TravelPreferences } from "../types";

interface ChatConsoleProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  preferences?: TravelPreferences;
}

const QUICK_PROMPTS = [
  {
    label: "🌸 Tokyo Highlights",
    prompt: "I want to plan a 5-day trip to Tokyo with a Moderate budget, focusing on food, anime culture, and history, at a balanced pace."
  },
  {
    label: "🏝️ Warm & Beachy",
    prompt: "Show me somewhere warm and beachy in Europe for 4 days with under $1,500 total budget. I prefer relaxation and great seafood."
  },
  {
    label: "⛰️ Swiss Adventure",
    prompt: "A 3-day high-energy hiking adventure in Interlaken, Switzerland. Budget is luxury, and I need active packing suggestions."
  },
  {
    label: "🍝 Rome on a Budget",
    prompt: "A 3-day budget-friendly sightseeing and foodie itinerary for Rome. Balanced pace, staying in historical quarters."
  }
];

export default function ChatConsole({
  messages,
  onSendMessage,
  isLoading,
  preferences
}: ChatConsoleProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Console Header */}
      <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-900/40">
            <Compass className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide">Travel Companion</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-xs text-slate-400 font-mono">Gemini-3.5-Flash Online</span>
            </div>
          </div>
        </div>

        {preferences?.destination && (
          <div className="flex items-center gap-1 bg-indigo-950/40 border border-indigo-800/40 px-3 py-1 rounded-full text-indigo-400 text-xs font-medium">
            <MapPin className="w-3.5 h-3.5" />
            <span className="max-w-[120px] truncate">{preferences.destination}</span>
          </div>
        )}
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-sm mx-auto space-y-6 py-8">
            <div className="w-16 h-16 rounded-2xl bg-indigo-950/50 border border-indigo-800/30 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">Let's Plan Your Next Journey</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Tell me where you want to go, or pick a starting prompt below. I'll automatically generate an optimized schedule, itemized costs, and a tailored packing list!
              </p>
            </div>

            {/* Quick Prompts */}
            <div className="grid grid-cols-1 gap-2.5 w-full text-left">
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold mb-1 px-1">
                Quick Start Suggestions
              </p>
              {QUICK_PROMPTS.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => onSendMessage(qp.prompt)}
                  disabled={isLoading}
                  className="p-3 text-xs bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-xl transition duration-200 text-left cursor-pointer focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <span className="font-semibold block text-slate-200 mb-0.5">{qp.label}</span>
                  <span className="text-slate-400 block line-clamp-1">{qp.prompt}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"} animate-fade-in`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-md ${
                      isUser
                        ? "bg-indigo-600 text-white rounded-br-none"
                        : "bg-slate-950 text-slate-200 border border-slate-800/60 rounded-bl-none"
                    }`}
                  >
                    {/* Role Label */}
                    <div className={`flex items-center gap-1.5 mb-1.5 text-[10px] font-mono tracking-wider uppercase ${
                      isUser ? "text-indigo-200" : "text-slate-500"
                    }`}>
                      <span>{isUser ? "You" : "Travel Assistant"}</span>
                      <span>•</span>
                      <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>

                    <p className="whitespace-pre-line text-sm">{msg.content}</p>
                  </div>
                </div>
              );
            })}
            
            {isLoading && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-slate-950 border border-slate-800/60 rounded-2xl rounded-bl-none px-4 py-3 max-w-[85%] shadow-md">
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                    <Sparkles className="w-3.5 h-3.5 animate-spin text-indigo-400" />
                    <span>Gemini is drafting your personalized travel plan...</span>
                  </div>
                  <div className="flex gap-1.5 mt-3">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder={
              isLoading
                ? "Formulating your destination itinerary..."
                : "Ask anything! (e.g. 'add coffee spot', 'lower budget', 'allergy notes'...)"
            }
            className="flex-1 px-4 py-3 bg-slate-900 border border-slate-800 text-white text-xs rounded-xl placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition duration-150"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-xl transition duration-150 shadow-md shadow-indigo-900/20 cursor-pointer flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="flex items-center justify-between mt-2.5 px-1">
          <p className="text-[10px] text-slate-500 leading-none">
            Type natural updates: "Make the pace more relaxed" or "Add a vegan dinner".
          </p>
          <div className="flex items-center gap-1 text-[10px] text-slate-500 cursor-help group relative">
            <HelpCircle className="w-3 h-3" />
            <span>AI Memory Active</span>
            <div className="absolute bottom-full right-0 mb-1.5 hidden group-hover:block w-48 p-2 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 rounded shadow-xl leading-relaxed z-10">
              The travel companion remembers prior constraints like allergies, specific budgets, or interests even when updating schedules.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
