import React from "react";
import { User, MapPin, Calendar, Clock, Smile, DollarSign, BookOpen, AlertTriangle } from "lucide-react";
import { TravelPreferences } from "../types";

interface PreferenceCardProps {
  preferences?: TravelPreferences;
}

export default function PreferenceCard({ preferences }: PreferenceCardProps) {
  if (!preferences || (!preferences.destination && preferences.interests?.length === 0)) {
    return (
      <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl">
        <div className="flex items-center gap-2 text-slate-400">
          <User className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-semibold">Traveler Preference Profile</span>
        </div>
        <p className="text-xs text-slate-500 mt-2 italic">
          Start chatting with the travel companion to begin profiling your trip preferences, constraints, and custom notes.
        </p>
      </div>
    );
  }

  return (
    <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
      {/* Card Title */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-bold uppercase font-mono tracking-wider text-slate-300">
            Confirmed Preference Profile
          </span>
        </div>
        <span className="text-[9px] font-mono font-bold bg-indigo-950/40 border border-indigo-800/40 text-indigo-400 px-2 py-0.5 rounded-full">
          Memory Synced
        </span>
      </div>

      {/* Grid of Profile Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Destination */}
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">
            Target Destination
          </span>
          <div className="flex items-center gap-1.5 text-xs text-white">
            <MapPin className="w-3.5 h-3.5 text-indigo-400" />
            <span className="font-semibold">{preferences.destination || "Vague / TBD"}</span>
          </div>
        </div>

        {/* Duration */}
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">
            Trip Duration
          </span>
          <div className="flex items-center gap-1.5 text-xs text-white">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            <span className="font-semibold">
              {preferences.duration ? `${preferences.duration} Days` : "Unspecified"}
            </span>
          </div>
        </div>

        {/* Travel Pace */}
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">
            Desired Pace
          </span>
          <div className="flex items-center gap-1.5 text-xs text-white">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span className="font-semibold">{preferences.pace || "Balanced"}</span>
          </div>
        </div>

        {/* Budget Tier */}
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">
            Budget Target
          </span>
          <div className="flex items-center gap-1.5 text-xs text-white">
            <DollarSign className="w-3.5 h-3.5 text-indigo-400" />
            <span className="font-semibold">{preferences.budgetTier || "Moderate"} Tier</span>
          </div>
        </div>
      </div>

      {/* Interests list */}
      {preferences.interests && preferences.interests.length > 0 && (
        <div className="space-y-1.5 pt-1.5 border-t border-slate-900">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase block">
            Core Interests & Focus
          </span>
          <div className="flex flex-wrap gap-1.5">
            {preferences.interests.map((int) => (
              <span
                key={int}
                className="text-[10px] bg-slate-900 border border-slate-800 text-slate-300 font-semibold px-2.5 py-0.5 rounded-md"
              >
                🎯 {int}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Constraints & Other notes */}
      {preferences.otherNotes && (
        <div className="p-3 bg-slate-900/60 border border-slate-900 rounded-xl space-y-1 mt-2">
          <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-amber-500 uppercase">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
            <span>Active Constraints & Exceptions</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
            {preferences.otherNotes}
          </p>
        </div>
      )}
    </div>
  );
}
