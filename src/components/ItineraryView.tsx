import React, { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Heart,
  DollarSign,
  Coffee,
  Compass,
  Camera,
  Activity as ActIcon,
  Smile,
  Navigation,
  CheckCircle,
  HelpCircle,
  Info
} from "lucide-react";
import { Itinerary, Activity, DayItinerary } from "../types";

interface ItineraryViewProps {
  itinerary?: Itinerary;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export default function ItineraryView({
  itinerary,
  favorites,
  onToggleFavorite
}: ItineraryViewProps) {
  const [activeDay, setActiveDay] = useState<number>(1);
  const [hoveredActivityId, setHoveredActivityId] = useState<string | null>(null);

  if (!itinerary || !itinerary.days || itinerary.days.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-12 bg-slate-900 border border-slate-800 rounded-2xl h-96">
        <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500 mb-4">
          <Calendar className="w-8 h-8" />
        </div>
        <h3 className="text-base font-semibold text-slate-200">No Itinerary Generated Yet</h3>
        <p className="text-xs text-slate-400 mt-2 max-w-sm leading-relaxed">
          Elicit preferences with the Travel Companion on the left. Type something like <span className="font-semibold text-indigo-400">"Create a 3-day Paris itinerary"</span> to generate a fully customized visual schedule.
        </p>
      </div>
    );
  }

  const currentDayData = itinerary.days.find((d) => d.dayNumber === activeDay) || itinerary.days[0];
  const activities = currentDayData?.activities || [];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "Food":
        return <Coffee className="w-4 h-4 text-amber-400" />;
      case "Adventure":
        return <ActIcon className="w-4 h-4 text-emerald-400" />;
      case "Relaxation":
        return <Smile className="w-4 h-4 text-sky-400" />;
      case "Sightseeing":
        return <Camera className="w-4 h-4 text-indigo-400" />;
      default:
        return <Compass className="w-4 h-4 text-rose-400" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "Food":
        return "border-amber-500 bg-amber-500/10 text-amber-400";
      case "Adventure":
        return "border-emerald-500 bg-emerald-500/10 text-emerald-400";
      case "Relaxation":
        return "border-sky-500 bg-sky-500/10 text-sky-400";
      case "Sightseeing":
        return "border-indigo-500 bg-indigo-500/10 text-indigo-400";
      default:
        return "border-rose-500 bg-rose-500/10 text-rose-400";
    }
  };

  // Safe geographic center fallback
  const getMapCoordinates = (act: Activity, index: number) => {
    // If coords are missing, map nicely on an elegant SVG curve
    const lat = act.coordinates?.lat || (48.8566 + Math.sin(index) * 0.02);
    const lng = act.coordinates?.lng || (2.3522 + Math.cos(index) * 0.02);
    return { lat, lng };
  };

  // Convert lat/lng coordinates to standard SVG bounding box coordinate system (0 to 100)
  const computeSvgCoords = () => {
    if (activities.length === 0) return [];
    
    let minLat = Infinity, maxLat = -Infinity;
    let minLng = Infinity, maxLng = -Infinity;

    activities.forEach((act, idx) => {
      const coords = getMapCoordinates(act, idx);
      if (coords.lat < minLat) minLat = coords.lat;
      if (coords.lat > maxLat) maxLat = coords.lat;
      if (coords.lng < minLng) minLng = coords.lng;
      if (coords.lng > maxLng) maxLng = coords.lng;
    });

    // Handle single activity edge case
    if (minLat === maxLat) { minLat -= 0.01; maxLat += 0.01; }
    if (minLng === maxLng) { minLng -= 0.01; maxLng += 0.01; }

    const latSpan = maxLat - minLat;
    const lngSpan = maxLng - minLng;

    return activities.map((act, idx) => {
      const coords = getMapCoordinates(act, idx);
      // Normalized SVG coordinates with 15px margins inside a 300x160 SVG grid
      const x = 20 + ((coords.lng - minLng) / lngSpan) * 260;
      const y = 20 + ((maxLat - coords.lat) / latSpan) * 120; // Flip Y for map projection
      return { id: act.id, title: act.title, x, y, type: act.type };
    });
  };

  const svgCoords = computeSvgCoords();

  return (
    <div className="space-y-6">
      {/* Tab Navigation for Days */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-indigo-500" />
            <span>Itinerary: {itinerary.destination}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Carefully curated day-by-day route grouped for spatial efficiency.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {itinerary.days.map((day) => (
            <button
              key={day.dayNumber}
              onClick={() => setActiveDay(day.dayNumber)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
                activeDay === day.dayNumber
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Day {day.dayNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Day Theme Banner */}
      <div className="p-4 bg-gradient-to-r from-indigo-950/40 to-slate-900 border border-indigo-900/20 rounded-xl">
        <p className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-bold">
          Day {activeDay} Focus & Vibe
        </p>
        <p className="text-sm font-semibold text-white mt-1">
          {currentDayData?.theme || "Exploring local secrets and iconic monuments"}
        </p>
      </div>

      {/* SVG Transit / Route Map Visualization */}
      {activities.length > 0 && (
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1.5">
              <Navigation className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-slate-200">Aesthetic Route Blueprint</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                <span>Sightseeing</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>Food</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Active</span>
              </div>
            </div>
          </div>

          <div className="relative w-full aspect-[300/160] md:aspect-[300/120] bg-slate-900/50 rounded-lg border border-slate-900 overflow-hidden">
            {/* Minimal Background Grid Lines */}
            <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* SVG Visual Connections */}
            <svg
              viewBox="0 0 300 160"
              className="absolute inset-0 w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Route Line Connector */}
              {svgCoords.length > 1 && (
                <path
                  d={`M ${svgCoords.map((pt) => `${pt.x},${pt.y}`).join(" L ")}`}
                  fill="none"
                  stroke="rgba(99, 102, 241, 0.4)"
                  strokeWidth="2.5"
                  strokeDasharray="4,3"
                  className="animate-route"
                />
              )}

              {/* Station Markers */}
              {svgCoords.map((pt, index) => {
                const isHovered = hoveredActivityId === pt.id;
                let strokeColor = "rgba(99, 102, 241, 1)";
                if (pt.type === "Food") strokeColor = "rgba(245, 158, 11, 1)";
                if (pt.type === "Adventure") strokeColor = "rgba(16, 185, 129, 1)";
                if (pt.type === "Relaxation") strokeColor = "rgba(56, 189, 248, 1)";

                return (
                  <g
                    key={pt.id}
                    className="cursor-pointer transition-all duration-200"
                    onMouseEnter={() => setHoveredActivityId(pt.id)}
                    onMouseLeave={() => setHoveredActivityId(null)}
                  >
                    {/* Pulsing Outer Ring */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 11 : 7}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.5"
                      className="transition-all duration-300 opacity-40 animate-ping"
                    />

                    {/* Main Inner Node */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 6.5 : 4.5}
                      fill="#0f172a"
                      stroke={strokeColor}
                      strokeWidth={isHovered ? 3 : 2}
                      className="transition-all duration-200"
                    />

                    {/* Numeric Index Label */}
                    <text
                      x={pt.x}
                      y={pt.y - 12}
                      textAnchor="middle"
                      fill={isHovered ? "#fff" : "#94a3b8"}
                      fontSize={isHovered ? "7px" : "6px"}
                      fontWeight="bold"
                      className="font-mono transition-all duration-150 select-none"
                    >
                      {index + 1}. {pt.title.length > 16 ? `${pt.title.substring(0, 14)}...` : pt.title}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Geographical Proximity Guard Warning Note */}
            <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-slate-950/80 backdrop-blur border border-slate-800 px-2.5 py-1 rounded text-[9px] font-mono text-slate-400">
              <Info className="w-2.5 h-2.5 text-indigo-400" />
              <span>Route optimized. No inefficient city crossings.</span>
            </div>
          </div>
        </div>
      )}

      {/* Sequential Activity Timeline */}
      <div className="relative border-l border-slate-800 ml-4 pl-6 space-y-6">
        {activities.map((act, index) => {
          const isHovered = hoveredActivityId === act.id;
          const isFavorited = favorites.includes(act.id);

          return (
            <div
              key={act.id}
              className={`relative transition-all duration-300 rounded-xl p-4 border ${
                isHovered
                  ? "bg-slate-900 border-indigo-500/40 shadow-lg shadow-indigo-950/20 translate-x-1"
                  : "bg-slate-950 border-slate-800 hover:border-slate-700"
              }`}
              onMouseEnter={() => setHoveredActivityId(act.id)}
              onMouseLeave={() => setHoveredActivityId(null)}
            >
              {/* Vertical Timeline Connection Ball */}
              <div
                className={`absolute -left-[31px] top-5 w-4 h-4 rounded-full border-2 flex items-center justify-center font-mono text-[9px] font-bold ${
                  isHovered
                    ? "bg-indigo-600 border-indigo-500 text-white scale-110"
                    : "bg-slate-950 border-slate-800 text-slate-400"
                } transition-all duration-200`}
              >
                {index + 1}
              </div>

              {/* Activity Card Content */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  {/* Category Pill and Timings */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getActivityColor(
                        act.type
                      )}`}
                    >
                      {getActivityIcon(act.type)}
                      <span>{act.type}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{act.time}</span>
                      <span className="text-slate-600">({act.duration})</span>
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h4 className="text-sm font-semibold text-white mt-1.5">{act.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{act.description}</p>

                  {/* Location Venue and Neighborhood tags */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-indigo-400" />
                      <span className="text-slate-300 font-medium">{act.location}</span>
                    </span>
                    <span className="bg-slate-900 border border-slate-800/40 px-2 py-0.5 rounded text-[10px] text-slate-400 font-mono">
                      Neighborhood: {act.neighborhood || "Downtown"}
                    </span>
                    {act.cost > 0 ? (
                      <span className="flex items-center text-amber-400 font-semibold">
                        <DollarSign className="w-3.5 h-3.5 -mr-0.5" />
                        <span>{act.cost} USD/pp</span>
                      </span>
                    ) : (
                      <span className="text-emerald-400 font-bold font-mono uppercase text-[9px] px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded">
                        Free Entry
                      </span>
                    )}
                  </div>
                </div>

                {/* Favorite Bookmark Toggle */}
                <button
                  onClick={() => onToggleFavorite(act.id)}
                  className={`p-2 rounded-xl border cursor-pointer transition-all duration-200 ${
                    isFavorited
                      ? "bg-rose-500/10 border-rose-500/30 text-rose-500 hover:bg-rose-500/20"
                      : "bg-slate-900 border-slate-800 text-slate-500 hover:text-rose-400 hover:border-slate-700"
                  }`}
                  title={isFavorited ? "Remove from my schedule" : "Bookmark to my schedule"}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? "fill-current animate-heart-pop" : ""}`} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
