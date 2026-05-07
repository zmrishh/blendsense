"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

// Floating sticker badges around the demo card
const FLOATING_STICKERS = [
  { text: "✦ AI-powered", color: "sticker-yellow", style: { top: "6%",  left: "0%",   "--r": "-8deg"  } as React.CSSProperties },
  { text: "🔥 trending",  color: "sticker-red",    style: { top: "18%", right: "-2%", "--r": "6deg"   } as React.CSSProperties },
  { text: "✨ no filters",color: "sticker-green",   style: { bottom: "30%", left: "-2%", "--r": "-4deg" } as React.CSSProperties },
  { text: "💄 technique", color: "sticker-blue",   style: { bottom: "18%", right: "0%", "--r": "5deg"  } as React.CSSProperties },
] as const;

// Demo score bars shown inside the window
const SCORE_BARS = [
  { label: "Blending",  score: 92, color: "#4ade80" },
  { label: "Symmetry",  score: 88, color: "#60a5fa" },
  { label: "Precision", score: 95, color: "#e8d5b7" },
  { label: "Flash-safe",score: 79, color: "#fbbf24" },
] as const;

// Quick catalog grid beneath CTA — Apple Store product grid
const CATALOG_ITEMS = [
  { emoji: "🌊", label: "Blend" },
  { emoji: "⚖️", label: "Symmetry" },
  { emoji: "🎯", label: "Precision" },
  { emoji: "📸", label: "Camera" },
  { emoji: "💡", label: "Lighting" },
  { emoji: "🎨", label: "Style" },
] as const;

// Crosshair positions (decorative background scatter)
const CROSSHAIRS = [
  { top: "12%",  left: "8%",   size: 14, char: "⊕" },
  { top: "35%",  left: "92%",  size: 11, char: "×"  },
  { top: "68%",  left: "5%",   size: 10, char: "+"  },
  { top: "80%",  left: "88%",  size: 13, char: "⊕" },
  { top: "55%",  left: "50%",  size: 9,  char: "×"  },
  { top: "22%",  left: "70%",  size: 10, char: "+"  },
] as const;

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Gradient blobs */}
      <div
        className="absolute -top-32 left-1/3 size-[500px] blob opacity-20"
        style={{ background: "radial-gradient(circle, rgba(232,213,183,0.18) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 right-0 size-[400px] blob opacity-15"
        style={{ background: "radial-gradient(circle, rgba(96,165,250,0.12) 0%, transparent 70%)", animationDelay: "3s" }}
      />

      {/* Crosshair scatter (Hans Portfolio decorators) */}
      <div className="crosshair-scatter" aria-hidden="true">
        {CROSSHAIRS.map((c, i) => (
          <span
            key={i}
            className="crosshair-mark"
            style={{ top: c.top, left: c.left, fontSize: c.size }}
          >
            {c.char}
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-[1fr_420px] gap-14 items-center">

          {/* LEFT — serif display headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Tag row */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="sticker sticker-yellow float" style={{ "--r": "-3deg" } as React.CSSProperties}>
                New ✦
              </span>
              <span className="sticker sticker-white">GPT-4o Vision</span>
            </motion.div>

            {/* Big serif headline — "The Apple Store" energy */}
            <h1 className="mb-6">
              <span className="serif-display block text-5xl sm:text-6xl lg:text-[76px] text-white">
                Your makeup,
              </span>
              <span className="serif-display-italic block text-5xl sm:text-6xl lg:text-[76px] gradient-text">
                brutally honest
              </span>
              <span className="serif-display block text-5xl sm:text-6xl lg:text-[76px] text-white">
                AI feedback.
              </span>
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed mb-2 max-w-lg">
              Drop a selfie. Get real technique feedback on blending, symmetry,
              lighting, and camera-readiness — in seconds.
            </p>
            <p className="font-mono-ui text-[10px] text-muted-foreground/50 uppercase tracking-widest mb-8 max-w-lg">
              We analyze technique · Never attractiveness · Never your face
            </p>

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Button
                size="lg"
                className="h-12 px-8 text-sm font-bold bg-primary text-primary-foreground rounded-2xl shadow-[0_0_40px_rgba(232,213,183,0.2)] hover:shadow-[0_0_60px_rgba(232,213,183,0.35)] transition-all"
                render={<Link href="/upload" />}
              >
                <Zap className="size-4" data-icon="inline-start" />
                Try it free
                <ArrowRight className="size-4 ml-1" />
              </Button>
              <span className="flex items-center font-mono-ui text-[9px] text-muted-foreground/40 uppercase tracking-widest sm:ml-2">
                No signup needed to start
              </span>
            </div>

            {/* Catalog grid — Apple Store product grid of 6 features */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/40 mb-3">
                What we check
              </p>
              <div className="catalog-grid max-w-sm">
                {CATALOG_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.55 + i * 0.05 }}
                    className="catalog-item"
                  >
                    <span className="catalog-item-icon">{item.emoji}</span>
                    <span className="catalog-item-label">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT — retro browser window demo card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Floating sticker badges */}
            {FLOATING_STICKERS.map((s, i) => (
              <motion.span
                key={s.text}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className={`sticker ${s.color} float absolute z-20 hidden lg:inline-flex`}
                style={{ ...s.style, animationDelay: `${i * 0.5}s` }}
              >
                {s.text}
              </motion.span>
            ))}

            {/* Retro window with address bar */}
            <div className="retro-window scanlines relative overflow-hidden">
              {/* macOS-style title bar */}
              <div className="retro-titlebar">
                <div className="retro-dot" style={{ background: "#f87171" }} />
                <div className="retro-dot" style={{ background: "#fbbf24" }} />
                <div className="retro-dot" style={{ background: "#4ade80" }} />
                <span className="font-mono-ui text-[10px] text-muted-foreground/50 ml-2">
                  blendsense — analysis_result.ai
                </span>
              </div>

              {/* Address bar chrome (Apple Store IE reference) */}
              <div className="address-bar" aria-hidden="true">
                <span className="address-bar-label">Address</span>
                <span className="address-bar-url">http://blendsense.ai/results/demo-92</span>
              </div>

              {/* Card content */}
              <div className="bg-card p-6">
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <p className="font-mono-ui text-[9px] text-muted-foreground uppercase tracking-widest mb-0.5">
                      Style detected
                    </p>
                    <p className="serif-display text-xl text-white">
                      Glam Evening Look
                    </p>
                  </div>
                  <motion.div
                    initial={{ scale: 0, rotate: -15 }}
                    animate={{ scale: 1, rotate: -8 }}
                    transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                    className="grade-stamp gradient-text"
                    style={{ fontSize: 48 }}
                  >
                    A
                  </motion.div>
                </div>

                {/* Score bars */}
                <div className="flex flex-col gap-3 mb-5">
                  {SCORE_BARS.map((bar, i) => (
                    <div key={bar.label} className="flex items-center gap-3">
                      <span className="font-mono-ui text-[9px] text-muted-foreground uppercase tracking-wider w-16 shrink-0">
                        {bar.label}
                      </span>
                      <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: bar.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${bar.score}%` }}
                          transition={{ delay: 0.9 + i * 0.12, duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                      <span
                        className="font-mono-ui text-[10px] font-bold w-6 text-right"
                        style={{ color: bar.color }}
                      >
                        {bar.score}
                      </span>
                    </div>
                  ))}
                </div>

                {/* AI feedback chip */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 }}
                  className="p-3 rounded-xl border border-[rgba(74,222,128,0.2)] bg-[rgba(74,222,128,0.06)] font-mono-ui text-[10px] text-[#4ade80] leading-relaxed"
                >
                  ✦ &quot;Contour blending near temples is editorial-level. Eyeliner
                  precise and camera-ready.&quot;
                </motion.div>
              </div>

              {/* Catalog strip at the bottom of the demo card */}
              <div className="catalog-strip" aria-hidden="true">
                <span>analyzed in 6.2s</span>
                <span className="catalog-strip-sep">|</span>
                <span>deleted after view</span>
                <span className="catalog-strip-sep">|</span>
                <span>privacy-first</span>
                <span className="catalog-barcode ml-auto">
                  {[2,1,3,1,2,1,1,2,3,1,2,1,3].map((w, i) => (
                    <span key={i} style={{ width: w, height: i % 2 === 0 ? 12 : 8 }} />
                  ))}
                </span>
              </div>
            </div>

            {/* Floating tag below */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8 }}
              className="absolute -bottom-5 left-1/2 -translate-x-1/2"
            >
              <span className="sticker sticker-champagne font-mono-ui text-[9px] float-slow">
                50K+ scans ✦ loved by MUAs
              </span>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
