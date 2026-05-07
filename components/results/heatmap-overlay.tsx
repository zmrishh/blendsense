"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import type { HeatmapRegion } from "@/lib/types";

const STATUS_CONFIG = {
  balanced: {
    color: "#4ade80",
    bg: "rgba(74,222,128,0.25)",
    border: "rgba(74,222,128,0.5)",
    label: "Balanced",
  },
  moderate: {
    color: "#fbbf24",
    bg: "rgba(251,191,36,0.2)",
    border: "rgba(251,191,36,0.4)",
    label: "Moderate",
  },
  "needs-work": {
    color: "#f87171",
    bg: "rgba(248,113,113,0.2)",
    border: "rgba(248,113,113,0.4)",
    label: "Needs Attention",
  },
} as const;

interface HeatmapOverlayProps {
  imageUrl: string;
  regions: HeatmapRegion[];
}

export function HeatmapOverlay({ imageUrl, regions }: HeatmapOverlayProps) {
  const [activeRegion, setActiveRegion] = useState<HeatmapRegion | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(true);

  return (
    <div className="flex flex-col gap-4">
      {/* Toggle */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">AI Heatmap Overlay</h3>
        <button
          onClick={() => setShowHeatmap((v) => !v)}
          className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
            showHeatmap
              ? "bg-[rgba(232,213,183,0.1)] border-[rgba(232,213,183,0.2)] text-[#e8d5b7]"
              : "bg-card border-border text-muted-foreground"
          }`}
        >
          {showHeatmap ? "Heatmap On" : "Heatmap Off"}
        </button>
      </div>

      {/* Image with overlay */}
      <div className="relative rounded-2xl overflow-hidden border border-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt="Makeup analysis"
          className="w-full object-cover max-h-80"
        />

        {/* Heatmap regions */}
        <AnimatePresence>
          {showHeatmap &&
            regions.map((region) => {
              const config = STATUS_CONFIG[region.status];
              const isActive = activeRegion?.label === region.label;
              return (
                <motion.button
                  key={region.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute transition-all duration-200 rounded-md cursor-pointer"
                  style={{
                    left: `${region.x}%`,
                    top: `${region.y}%`,
                    width: `${region.width}%`,
                    height: `${region.height}%`,
                    background: isActive ? config.bg : config.bg.replace("0.25", "0.12").replace("0.2", "0.1"),
                    border: `1px solid ${isActive ? config.border : config.color + "30"}`,
                    backdropFilter: isActive ? "blur(2px)" : "none",
                  }}
                  onMouseEnter={() => setActiveRegion(region)}
                  onMouseLeave={() => setActiveRegion(null)}
                  onFocus={() => setActiveRegion(region)}
                  onBlur={() => setActiveRegion(null)}
                  aria-label={`${region.label}: ${region.note}`}
                >
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-medium px-1.5 py-0.5 rounded-full z-10"
                      style={{ background: config.color, color: "#000" }}
                    >
                      {region.label}
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
        </AnimatePresence>

        {/* Scan line */}
        {showHeatmap && (
          <motion.div
            className="absolute inset-x-0 h-px opacity-20 pointer-events-none"
            style={{
              background: "linear-gradient(90deg, transparent, #e8d5b7, transparent)",
            }}
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3">
        {Object.entries(STATUS_CONFIG).map(([key, val]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div className="size-2 rounded-full" style={{ background: val.color }} />
            <span className="text-xs text-muted-foreground">{val.label}</span>
          </div>
        ))}
      </div>

      {/* Active region detail */}
      <AnimatePresence>
        {activeRegion && (
          <motion.div
            key={activeRegion.label}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex items-start gap-3 p-4 rounded-xl border"
            style={{
              borderColor: STATUS_CONFIG[activeRegion.status].color + "40",
              background: STATUS_CONFIG[activeRegion.status].bg,
            }}
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium">{activeRegion.label}</span>
                <Badge
                  className="text-[10px] px-2 py-0"
                  style={{
                    background: STATUS_CONFIG[activeRegion.status].bg,
                    color: STATUS_CONFIG[activeRegion.status].color,
                    border: `1px solid ${STATUS_CONFIG[activeRegion.status].color}40`,
                  }}
                >
                  {STATUS_CONFIG[activeRegion.status].label}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{activeRegion.note}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
