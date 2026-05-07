"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type HeatmapStatus = "balanced" | "moderate" | "needs-work";

const HEATMAP_REGIONS = [
  { label: "Left Contour", x: 12, y: 30, w: 18, h: 25, status: "moderate" as HeatmapStatus, note: "Blend can be softened slightly" },
  { label: "Foundation", x: 30, y: 15, w: 40, h: 70, status: "balanced" as HeatmapStatus, note: "Seamless coverage throughout" },
  { label: "Right Contour", x: 72, y: 30, w: 18, h: 25, status: "balanced" as HeatmapStatus, note: "Excellent blending technique" },
  { label: "Left Brow", x: 14, y: 18, w: 20, h: 10, status: "balanced" as HeatmapStatus, note: "Clean arch definition" },
  { label: "Right Brow", x: 66, y: 18, w: 20, h: 10, status: "needs-work" as HeatmapStatus, note: "Slight asymmetry detected" },
  { label: "Lips", x: 35, y: 75, w: 30, h: 14, status: "balanced" as HeatmapStatus, note: "Precise liner boundary" },
] as const;

const STATUS_CONFIG: Record<HeatmapStatus, { color: string; bg: string; label: string }> = {
  balanced: { color: "#4ade80", bg: "rgba(74,222,128,0.3)", label: "Balanced" },
  moderate: { color: "#fbbf24", bg: "rgba(251,191,36,0.3)", label: "Moderate" },
  "needs-work": { color: "#f87171", bg: "rgba(248,113,113,0.3)", label: "Needs Attention" },
};

export function HeatmapDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  const active = HEATMAP_REGIONS.find((r) => r.label === activeRegion);

  return (
    <section className="py-24 bg-[#0d0d0d]" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="sticker sticker-red text-[9px]">🔥 ai heatmap</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4 leading-none">
              see exactly where
              <span className="gradient-text italic"> to refine</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Color-coded zones painted directly over your photo —
              green for excellence, yellow for refinement opportunities, and
              red for areas requiring attention. Hover each zone for specific
              technique guidance.
            </p>

            {/* Legend */}
            <div className="flex flex-col gap-3">
              {Object.entries(STATUS_CONFIG).map(([key, val]) => (
                <div key={key} className="flex items-center gap-3">
                  <div className="size-3 rounded-full" style={{ background: val.color }} />
                  <span className="text-sm" style={{ color: val.color }}>{val.label}</span>
                  <span className="text-sm text-muted-foreground">
                    {key === "balanced" && "— seamless application technique"}
                    {key === "moderate" && "— minor refinements suggested"}
                    {key === "needs-work" && "— focused technique work recommended"}
                  </span>
                </div>
              ))}
            </div>

            {/* Active region insight */}
            <motion.div
              className="mt-8 p-4 rounded-2xl border border-border bg-card min-h-[80px]"
              animate={active ? { borderColor: STATUS_CONFIG[active.status].color + "40" } : {}}
              transition={{ duration: 0.3 }}
            >
              {active ? (
                <motion.div
                  key={active.label}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium">{active.label}</span>
                    <Badge
                      className="text-xs"
                      style={{
                        background: STATUS_CONFIG[active.status].bg,
                        color: STATUS_CONFIG[active.status].color,
                        border: `1px solid ${STATUS_CONFIG[active.status].color}30`,
                      }}
                    >
                      {STATUS_CONFIG[active.status].label}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{active.note}</p>
                </motion.div>
              ) : (
                <p className="text-sm text-muted-foreground/60">
                  Hover over a region in the heatmap to see detailed feedback.
                </p>
              )}
            </motion.div>
          </motion.div>

          {/* Right: heatmap visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="relative w-64 h-80 rounded-3xl overflow-hidden border border-border bg-[#1a1a1a]">
              {/* Silhouette face background */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="w-32 h-40 rounded-full bg-white/50" />
              </div>

              {/* Heatmap regions */}
              {HEATMAP_REGIONS.map((region, i) => {
                const config = STATUS_CONFIG[region.status];
                const isActive = activeRegion === region.label;
                return (
                  <motion.button
                    key={region.label}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="absolute rounded-lg cursor-pointer transition-all duration-200"
                    style={{
                      left: `${region.x}%`,
                      top: `${region.y}%`,
                      width: `${region.w}%`,
                      height: `${region.h}%`,
                      background: isActive ? config.bg : config.bg.replace("0.3", "0.15"),
                      border: `1px solid ${config.color}${isActive ? "80" : "40"}`,
                    }}
                    onMouseEnter={() => setActiveRegion(region.label)}
                    onMouseLeave={() => setActiveRegion(null)}
                    onFocus={() => setActiveRegion(region.label)}
                    onBlur={() => setActiveRegion(null)}
                  >
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                        style={{ background: config.color, color: "#000" }}
                      >
                        {region.label}
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}

              {/* Scan line animation */}
              <motion.div
                className="absolute inset-x-0 h-0.5 opacity-30"
                style={{ background: "linear-gradient(90deg, transparent, #e8d5b7, transparent)" }}
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
