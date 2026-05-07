"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const TICKER_ITEMS = [
  "💄 50,000+ analyses done",
  "☺",
  "✨ 4.9 star rating",
  "☻",
  "🔥 #1 for makeup feedback",
  "☺",
  "📸 loved by content creators",
  "☻",
  "💡 technique only — never judgmental",
  "☺",
  "⚡ results in under 8 seconds",
  "☻",
  "🎨 used by pro MUAs",
  "☺",
  "🛡️ privacy-first always",
  "☻",
];

const STATS = [
  { value: "50K+", label: "analyses", emoji: "📸" },
  { value: "4.9★", label: "avg rating", emoji: "⭐" },
  { value: "< 8s", label: "per analysis", emoji: "⚡" },
  { value: "98%", label: "constructive", emoji: "💚" },
] as const;

export function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section className="py-16 border-y border-border overflow-hidden" ref={ref}>
      {/* Scrolling ticker */}
      <div className="relative mb-14 overflow-hidden">
        <div className="ticker-track">
          {doubled.map((item, i) => (
            <span key={i} className="flex items-center shrink-0">
              <span className="text-sm font-medium text-muted-foreground px-6 whitespace-nowrap">
                {item}
              </span>
              <span className="text-muted-foreground/30">·</span>
            </span>
          ))}
        </div>
        {/* fade edges */}
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      </div>

      {/* Stats */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="retro-window text-center"
            >
              <div className="address-bar justify-center" aria-hidden="true">
                <span className="address-bar-label">Stat</span>
                <span className="address-bar-url">stat_{i + 1}.txt</span>
              </div>
              <div className="bg-card py-4 px-2">
                <div className="text-2xl mb-1">{s.emoji}</div>
                <div className="serif-display text-2xl gradient-text mb-0.5" style={{ fontSize: 28 }}>{s.value}</div>
                <div className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
