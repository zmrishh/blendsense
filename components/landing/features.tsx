"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const FEATURES = [
  {
    emoji: "🌊",
    label: "Blend Quality",
    tag: "most popular",
    tagColor: "sticker-yellow",
    description:
      "AI spots every harsh edge, patchy contour, and transition that needs softening. Like having a senior MUA look over your shoulder.",
  },
  {
    emoji: "⚖️",
    label: "Symmetry",
    tag: "fan fave",
    tagColor: "sticker-green",
    description:
      "468 facial landmarks mapped in real-time. Left brow too high? Liner uneven? We catch it so you can fix it before anyone else notices.",
  },
  {
    emoji: "🎯",
    label: "Precision",
    tag: "detail-obsessed",
    tagColor: "sticker-blue",
    description:
      "Lip liner boundaries, eyeliner wing control, highlight placement accuracy — graded like a pro artist would grade it.",
  },
  {
    emoji: "💡",
    label: "Lighting Sim",
    tag: "creator fave",
    tagColor: "sticker-yellow",
    description:
      "See exactly how your look holds up under flash, office lights, and nightclub lighting before you leave the house.",
  },
  {
    emoji: "📸",
    label: "Camera Ready",
    tag: "for creators",
    tagColor: "sticker-champagne",
    description:
      "SPF flashback risk, shimmer intensity, video makeup performance. If you post content, this one's for you.",
  },
  {
    emoji: "🎨",
    label: "Style Detect",
    tag: "fun one",
    tagColor: "sticker-red",
    description:
      "Glam? Natural? Avant-garde? We name your vibe with confidence scoring and aesthetic tags.",
  },
] as const;

export function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/40 mb-3">
            Feature catalogue
          </p>
          <div className="flex items-end gap-4">
            <h2 className="serif-display text-4xl sm:text-5xl text-white leading-none">
              What we actually check
            </h2>
            <span
              className="sticker sticker-yellow float mb-1 hidden sm:inline-flex"
              style={{ "--r": "-4deg" } as React.CSSProperties}
            >
              6 things ✦
            </span>
          </div>
          <p className="text-muted-foreground text-base mt-3 max-w-xl">
            No vibes. No guesses. Six concrete dimensions of makeup technique.
          </p>
        </motion.div>

        {/* Catalog grid — Apple Store icon grid, 3 col desktop */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.5, ease: "easeOut" }}
              className="group"
            >
              {/* Address bar chrome on each card */}
              <div className="retro-window hover:border-[rgba(255,255,255,0.18)] transition-colors">
                <div className="address-bar" aria-hidden="true">
                  <span className="address-bar-label">Feature</span>
                  <span className="address-bar-url">
                    {f.label.toLowerCase().replace(/ /g, "_")}.analyze
                  </span>
                </div>
                <div className="bg-card p-5">
                  <div className="flex items-start justify-between mb-4">
                    {/* Icon as catalog-item style */}
                    <div className="catalog-item w-16 h-16 flex-shrink-0">
                      <span className="catalog-item-icon text-3xl">{f.emoji}</span>
                      <span className="catalog-item-label">{f.label}</span>
                    </div>
                    <span
                      className={`sticker ${f.tagColor} text-[9px] tilt-1`}
                    >
                      {f.tag}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Catalog strip beneath the grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="catalog-strip rounded-xl mt-6 overflow-hidden"
          aria-hidden="true"
        >
          <span>6 analysis dimensions</span>
          <span className="catalog-strip-sep">|</span>
          <span>Powered by GPT-4o Vision</span>
          <span className="catalog-strip-sep">|</span>
          <span>MediaPipe Face Mesh</span>
          <span className="catalog-barcode">
            {[1,3,1,2,1,2,3,1,1,2,3,1,2,1,1].map((w, i) => (
              <span key={i} style={{ width: w, height: i % 2 === 0 ? 12 : 8 }} />
            ))}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
