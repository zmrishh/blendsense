"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LIGHTING_MODES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Sun, Zap, Building2, Lamp, Music } from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Sun, Zap, Building2, Lamp, Music,
};

interface LightingSimulatorProps {
  imageUrl: string;
}

export function LightingSimulator({ imageUrl }: LightingSimulatorProps) {
  const [activeMode, setActiveMode] = useState("natural");

  const currentMode = LIGHTING_MODES.find((m) => m.id === activeMode) ?? LIGHTING_MODES[0];

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-medium">Lighting Simulation</h3>

      {/* Preview */}
      <div className="relative rounded-2xl overflow-hidden border border-border">
        <div
          className="transition-all duration-700"
          style={{ filter: currentMode.filterCss }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={`Makeup under ${currentMode.label} lighting`}
            className="w-full object-cover max-h-64"
          />
        </div>
        <div className="absolute bottom-3 inset-x-3">
          <div className="glass rounded-xl px-3 py-2 text-center">
            <p className="text-xs font-medium">{currentMode.label}</p>
          </div>
        </div>
      </div>

      {/* Mode selector */}
      <div className="grid grid-cols-5 gap-1.5">
        {LIGHTING_MODES.map((mode) => {
          const Icon = ICON_MAP[mode.icon];
          const isActive = activeMode === mode.id;
          return (
            <motion.button
              key={mode.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveMode(mode.id)}
              className={cn(
                "flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all duration-200 text-center",
                isActive
                  ? "border-[rgba(232,213,183,0.3)] bg-[rgba(232,213,183,0.08)]"
                  : "border-border bg-card hover:border-[rgba(255,255,255,0.12)]"
              )}
            >
              {Icon && (
                <Icon
                  className="size-4"
                  style={{ color: isActive ? "#e8d5b7" : "#a1a1aa" }}
                />
              )}
              <span
                className={cn(
                  "text-[9px] leading-tight",
                  isActive ? "text-[#e8d5b7]" : "text-muted-foreground"
                )}
              >
                {mode.label.split(" ")[0]}
              </span>
            </motion.button>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        {currentMode.description}
      </p>
    </div>
  );
}
