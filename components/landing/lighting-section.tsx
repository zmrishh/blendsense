"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { LIGHTING_MODES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Sun, Zap, Building2, Lamp, Music } from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Sun, Zap, Building2, Lamp, Music,
};

export function LightingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeMode, setActiveMode] = useState("natural");

  const mode = LIGHTING_MODES.find((m) => m.id === activeMode) ?? LIGHTING_MODES[0];

  return (
    <section className="py-24" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="order-2 lg:order-1 flex justify-center"
          >
            <div className="relative w-72 h-80 rounded-3xl overflow-hidden border border-border bg-[#1a1a1a]">
              {/* Simulated face */}
              <div
                className="absolute inset-0 transition-all duration-700"
                style={{ filter: mode.filterCss }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-40 h-52">
                    {/* Simplified face silhouette */}
                    <div className="absolute inset-0 rounded-[50%] bg-gradient-to-b from-[#3a2a1e] to-[#2a1e15] opacity-80" />
                    {/* Eyes */}
                    <div className="absolute top-[28%] left-[18%] w-8 h-3 rounded-full bg-[#1a1a1a] opacity-90" />
                    <div className="absolute top-[28%] right-[18%] w-8 h-3 rounded-full bg-[#1a1a1a] opacity-90" />
                    {/* Contour zones */}
                    <div className="absolute top-[20%] left-[8%] w-6 h-20 rounded-full bg-[#2a1a10] opacity-40 blur-sm" />
                    <div className="absolute top-[20%] right-[8%] w-6 h-20 rounded-full bg-[#2a1a10] opacity-40 blur-sm" />
                    {/* Lips */}
                    <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-12 h-4 rounded-full bg-[#8b1a3a] opacity-90" />
                    {/* Blush */}
                    <div className="absolute top-[42%] left-[12%] w-10 h-6 rounded-full bg-[#c06070] opacity-25 blur-md" />
                    <div className="absolute top-[42%] right-[12%] w-10 h-6 rounded-full bg-[#c06070] opacity-25 blur-md" />
                    {/* Highlight */}
                    <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-4 h-8 rounded-full bg-white opacity-15 blur-sm" />
                  </div>
                </div>
              </div>

              {/* Mode label overlay */}
              <div className="absolute bottom-4 inset-x-4">
                <div className="glass rounded-xl px-3 py-2 text-center">
                  <p className="text-xs font-medium">{mode.label}</p>
                  <p className="text-[10px] text-muted-foreground">{mode.description}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: controls */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="sticker sticker-yellow text-[9px]">💡 new feature</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4 leading-none">
              preview in any
              <span className="gradient-text italic"> lighting</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Different lights kill different looks. Flash, office, golden hour — 
              see exactly where your makeup breaks down before you step outside.
            </p>

            <div className="flex flex-col gap-2">
              {LIGHTING_MODES.map((lightMode, i) => {
                const Icon = ICON_MAP[lightMode.icon];
                return (
                  <motion.button
                    key={lightMode.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.07 }}
                    onClick={() => setActiveMode(lightMode.id)}
                    className={cn(
                      "flex items-center gap-4 p-3.5 rounded-xl border text-left transition-all duration-200",
                      activeMode === lightMode.id
                        ? "border-[rgba(232,213,183,0.3)] bg-[rgba(232,213,183,0.06)]"
                        : "border-transparent hover:border-border hover:bg-card"
                    )}
                  >
                    <div
                      className={cn(
                        "size-8 rounded-lg flex items-center justify-center transition-colors",
                        activeMode === lightMode.id
                          ? "bg-[rgba(232,213,183,0.15)]"
                          : "bg-white/5"
                      )}
                    >
                      {Icon && (
                        <Icon
                          className="size-4"
                          style={{
                            color: activeMode === lightMode.id ? "#e8d5b7" : "#a1a1aa",
                          }}
                        />
                      )}
                    </div>
                    <div>
                      <p className={cn(
                        "text-sm font-medium",
                        activeMode === lightMode.id ? "text-[#e8d5b7]" : "text-foreground"
                      )}>
                        {lightMode.label}
                      </p>
                      <p className="text-xs text-muted-foreground">{lightMode.description}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
