import React from "react";
import {
  DollarSign,
  TrendingDown,
  TrendingUp,
  PieChart,
  Home,
  Coffee,
  Ticket,
  Car,
  HelpCircle,
  HelpCircle as QuestionIcon,
  ArrowRight
} from "lucide-react";
import { Budget, BudgetCategory } from "../types";

interface BudgetViewProps {
  budget?: Budget;
  onSendAdjustmentPrompt: (prompt: string) => void;
}

export default function BudgetView({ budget, onSendAdjustmentPrompt }: BudgetViewProps) {
  if (!budget || !budget.categories || budget.categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-12 bg-slate-900 border border-slate-800 rounded-2xl h-96">
        <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500 mb-4">
          <DollarSign className="w-8 h-8" />
        </div>
        <h3 className="text-base font-semibold text-slate-200">No Budget Estimation Yet</h3>
        <p className="text-xs text-slate-400 mt-2 max-w-sm leading-relaxed">
          Provide destination and budget preferences in the companion chat on the left (e.g., <span className="font-semibold text-indigo-400">"under $1200"</span>) to generate a fully structured, itemized cost estimate.
        </p>
      </div>
    );
  }

  const getCategoryIcon = (name: string) => {
    switch (name) {
      case "Accommodation":
        return <Home className="w-4 h-4 text-sky-400" />;
      case "Food & Drink":
        return <Coffee className="w-4 h-4 text-amber-400" />;
      case "Activities & Attractions":
        return <Ticket className="w-4 h-4 text-indigo-400" />;
      case "Local Transit":
        return <Car className="w-4 h-4 text-emerald-400" />;
      default:
        return <PieChart className="w-4 h-4 text-rose-400" />;
    }
  };

  const getCategoryColor = (name: string) => {
    switch (name) {
      case "Accommodation":
        return "bg-sky-500";
      case "Food & Drink":
        return "bg-amber-500";
      case "Activities & Attractions":
        return "bg-indigo-500";
      case "Local Transit":
        return "bg-emerald-500";
      default:
        return "bg-rose-500";
    }
  };

  const getCategoryAction = (name: string) => {
    switch (name) {
      case "Accommodation":
        return {
          label: "Suggest cheaper hotel tier",
          prompt: "That's too expensive. Suggest cheaper accommodation alternatives to lower the budget."
        };
      case "Food & Drink":
        return {
          label: "Lower food budget",
          prompt: "Let's reduce food costs. Recommend street food, local markets, or basic meals to save."
        };
      case "Activities & Attractions":
        return {
          label: "Suggest free attractions",
          prompt: "I want to save on activities. Swap high-cost entries for free landmarks and scenic spots."
        };
      case "Local Transit":
        return {
          label: "Opt for public transit only",
          prompt: "Let's minimize transit costs. Limit transport suggestions strictly to walking and cheap public buses/metro."
        };
      default:
        return {
          label: "Reduce miscellaneous costs",
          prompt: "Let's reduce overall extra expenses."
        };
    }
  };

  const total = budget.totalCost;
  const currency = budget.currency || "USD";

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div>
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-indigo-500" />
          <span>Smart Budget Estimation</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Dynamic cost model adjusted in real-time to fit traveler budget constraints.
        </p>
      </div>

      {/* Main Budget Dashboard Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Cost Display Card */}
        <div className="p-5 bg-indigo-950/20 border border-indigo-500/20 rounded-2xl flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-bold">
              Estimated Trip Total
            </p>
            <p className="text-3xl font-extrabold text-white mt-2 flex items-baseline">
              <span className="text-xl font-medium text-slate-400 mr-0.5">$</span>
              {total.toLocaleString()}
              <span className="text-xs font-mono text-slate-400 ml-1.5">{currency}</span>
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-indigo-950 flex items-center gap-2 text-[11px] text-slate-400">
            <TrendingDown className="w-4 h-4 text-emerald-400" />
            <span>Interactive pricing based on destination model</span>
          </div>
        </div>

        {/* Pricing Tier Card */}
        <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
              Current Pricing Tier
            </p>
            <p className="text-2xl font-bold text-white mt-2">
              {budget.pricingTier || "Moderate"}
            </p>
          </div>
          <div className="mt-4 flex gap-1.5">
            {["Budget", "Moderate", "Luxury"].map((tier) => (
              <button
                key={tier}
                onClick={() =>
                  onToggleTier(tier)
                }
                className={`flex-1 py-1 text-[10px] font-semibold font-mono border rounded transition-all duration-200 cursor-pointer ${
                  budget.pricingTier === tier
                    ? "bg-indigo-600/10 border-indigo-500 text-indigo-400"
                    : "border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700"
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        {/* Budget Helper / Optimization Assist */}
        <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
              AI Cost Optimizer
            </p>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Tell the Travel Companion if this budget exceeds your constraints! Simply ask: <span className="font-semibold text-indigo-400">"That's too expensive, let's lower the budget."</span>
            </p>
          </div>
          <button
            onClick={() =>
              onSendAdjustmentPrompt("Let's lower the total budget. Re-arrange accommodation, food, and activities to make the entire plan cheaper.")
            }
            className="mt-4 px-3 py-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-[10px] font-bold font-mono text-slate-300 rounded-xl transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Auto-Lower Total Budget</span>
            <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
          </button>
        </div>
      </div>

      {/* Visual Category Distribution Chart (Progress Rings & Bars) */}
      <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl">
        <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-400 mb-4">
          Expense Category Ratio Breakdown
        </h3>

        {/* Cumulative Visual Progress Bar */}
        <div className="h-4 bg-slate-900 rounded-full overflow-hidden flex border border-slate-950 shadow-inner">
          {budget.categories.map((cat) => {
            const pct = total > 0 ? (cat.amount / total) * 100 : 0;
            if (pct <= 0) return null;
            return (
              <div
                key={cat.name}
                style={{ width: `${pct}%` }}
                className={`${getCategoryColor(cat.name)} h-full transition-all duration-300`}
                title={`${cat.name}: ${pct.toFixed(1)}%`}
              />
            );
          })}
        </div>

        {/* Category Ratio Labels */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4 pt-1">
          {budget.categories.map((cat) => {
            const pct = total > 0 ? (cat.amount / total) * 100 : 0;
            return (
              <div key={cat.name} className="p-2.5 bg-slate-900/40 rounded-xl border border-slate-900">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                  <span className={`w-2 h-2 rounded-full ${getCategoryColor(cat.name)}`}></span>
                  <span className="truncate">{cat.name}</span>
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-sm font-bold text-white">${cat.amount}</span>
                  <span className="text-[10px] font-mono text-slate-500 font-bold">({pct.toFixed(0)}%)</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Cost Breakdowns */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-400">
          Itemized Budget Items
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {budget.categories.map((cat) => {
            const action = getCategoryAction(cat.name);

            return (
              <div
                key={cat.name}
                className="bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl p-5 flex flex-col justify-between space-y-4 transition-all duration-200"
              >
                {/* Header info */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg">
                      {getCategoryIcon(cat.name)}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white tracking-wide">{cat.name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                        {((cat.amount / total) * 100).toFixed(0)}% of total trip expenses
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-extrabold text-white">${cat.amount}</span>
                    <span className="text-[10px] font-mono text-slate-500 block">{currency}</span>
                  </div>
                </div>

                {/* Details list */}
                <div className="bg-slate-900/60 border border-slate-900 p-3 rounded-lg flex-1">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold mb-1.5 px-0.5">
                    Breakdown Details
                  </p>
                  <ul className="space-y-1">
                    {cat.details && cat.details.length > 0 ? (
                      cat.details.map((detail, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5 leading-relaxed">
                          <span className="text-indigo-400 font-bold mt-0.5">•</span>
                          <span>{detail}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-xs text-slate-500 italic">No breakdown details provided</li>
                    )}
                  </ul>
                </div>

                {/* Micro Adjustment trigger */}
                <div className="pt-1.5">
                  <button
                    onClick={() => onSendAdjustmentPrompt(action.prompt)}
                    className="w-full text-center px-3 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800/80 hover:border-slate-700 text-[10px] font-bold font-mono text-indigo-400 hover:text-indigo-300 rounded-lg transition duration-150 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>{action.label}</span>
                    <ArrowRight className="w-3 h-3 text-indigo-500" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  // Helper action to easily query the companion
  function onToggleTier(tier: string) {
    onSendAdjustmentPrompt(`Let's re-calculate and change the pricing budget tier of this entire trip to ${tier}.`);
  }
}
