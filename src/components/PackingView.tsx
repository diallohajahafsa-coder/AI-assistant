import React from "react";
import {
  CheckSquare,
  Square,
  Sparkles,
  Luggage,
  Sun,
  Umbrella,
  CloudLightning,
  AlertCircle,
  PlusCircle,
  HelpCircle
} from "lucide-react";
import { PackingChecklist, PackingItem } from "../types";

interface PackingViewProps {
  packingList?: PackingChecklist;
  packedItemIds: string[]; // e.g. "CategoryName-ItemName"
  onTogglePacked: (id: string) => void;
  onSendAdjustmentPrompt: (prompt: string) => void;
}

export default function PackingView({
  packingList,
  packedItemIds,
  onTogglePacked,
  onSendAdjustmentPrompt
}: PackingViewProps) {
  if (!packingList || !packingList.categories || packingList.categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-12 bg-slate-900 border border-slate-800 rounded-2xl h-96">
        <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500 mb-4">
          <Luggage className="w-8 h-8" />
        </div>
        <h3 className="text-base font-semibold text-slate-200">No Packing Checklist Generated</h3>
        <p className="text-xs text-slate-400 mt-2 max-w-sm leading-relaxed">
          Provide trip details (destination, travel month, duration) in the chat on the left to automatically compile a climate-tailored packing guide.
        </p>
      </div>
    );
  }

  // Count total items and packed items
  let totalItems = 0;
  let packedCount = 0;

  packingList.categories.forEach((cat) => {
    cat.items.forEach((item) => {
      totalItems++;
      const id = `${cat.categoryName}-${item.name}`;
      if (packedItemIds.includes(id)) {
        packedCount++;
      }
    });
  });

  const completionRate = totalItems > 0 ? (packedCount / totalItems) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Tab Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Luggage className="w-5 h-5 text-indigo-500" />
            <span>Climate-Tailored Packing Checklist</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Activity & forecast-guided gear lists. Tick off packed items below.
          </p>
        </div>

        {/* Progress Badge */}
        <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] font-mono text-slate-500 font-bold uppercase">Packed Progress</p>
            <p className="text-xs font-semibold text-white mt-0.5">
              {packedCount} / {totalItems} items
            </p>
          </div>
          <div className="relative w-10 h-10 flex items-center justify-center bg-slate-900 rounded-full border border-slate-800 font-mono text-xs font-bold text-indigo-400">
            {completionRate.toFixed(0)}%
          </div>
        </div>
      </div>

      {/* Weather Adaptation Suggestions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() =>
            onSendAdjustmentPrompt(
              "It's going to rain a lot. Adjust my packing list and afternoon activities to include rain gear, umbrellas, and indoor options."
            )
          }
          className="p-3 bg-slate-950 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 rounded-xl transition duration-150 text-left cursor-pointer group"
        >
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold">
            <Umbrella className="w-4 h-4 animate-bounce" />
            <span>Adapt for Rain</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1 group-hover:text-slate-300">
            Adds waterproof coatings, windbreakers, and rain checks.
          </p>
        </button>

        <button
          onClick={() =>
            onSendAdjustmentPrompt(
              "It's going to be extremely cold/snowing. Update my packing list with warm thermal layers, heavy coats, and winter protection."
            )
          }
          className="p-3 bg-slate-950 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 rounded-xl transition duration-150 text-left cursor-pointer group"
        >
          <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold">
            <CloudLightning className="w-4 h-4 animate-pulse" />
            <span>Adapt for Cold</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1 group-hover:text-slate-300">
            Injects thermal underwear, wool beanies, and glove liners.
          </p>
        </button>

        <button
          onClick={() =>
            onSendAdjustmentPrompt(
              "I plan to dress up for high-end dining or formal events during this trip. Please update my packing list with formal attire and elegant shoes."
            )
          }
          className="p-3 bg-slate-950 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 rounded-xl transition duration-150 text-left cursor-pointer group"
        >
          <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>Pack Formal Wear</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1 group-hover:text-slate-300">
            Includes cocktail dresses, dinner suits, and fine footwear.
          </p>
        </button>
      </div>

      {/* Main Checklist Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {packingList.categories.map((cat) => (
          <div key={cat.categoryName} className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <h3 className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wider">
                📁 {cat.categoryName}
              </h3>
              <span className="text-[10px] font-mono text-slate-500 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-850">
                {cat.items.length} items
              </span>
            </div>

            <div className="space-y-3">
              {cat.items.map((item) => {
                const itemId = `${cat.categoryName}-${item.name}`;
                const isPacked = packedItemIds.includes(itemId);

                return (
                  <div
                    key={item.name}
                    onClick={() => onTogglePacked(itemId)}
                    className={`p-3 rounded-xl border flex items-start gap-3 transition-all duration-200 cursor-pointer ${
                      isPacked
                        ? "bg-indigo-950/10 border-indigo-500/20 text-slate-400"
                        : "bg-slate-900/60 border-slate-900/40 hover:border-slate-800 text-slate-200"
                    }`}
                  >
                    {/* Checkbox Node */}
                    <button className="focus:outline-none mt-0.5 text-indigo-400 cursor-pointer">
                      {isPacked ? (
                        <CheckSquare className="w-4 h-4 text-indigo-500 fill-indigo-500/10" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-600" />
                      )}
                    </button>

                    <div className="space-y-1 select-none">
                      <p className={`text-xs font-semibold ${isPacked ? "line-through text-slate-500" : "text-white"}`}>
                        {item.name}
                      </p>
                      {item.reason && (
                        <div className="flex items-start gap-1 text-[10px] text-slate-400 leading-relaxed font-sans mt-0.5">
                          <span className="text-indigo-400 font-bold">•</span>
                          <span>{item.reason}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
