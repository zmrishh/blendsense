"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Zap } from "lucide-react";
import { getScoreColor } from "@/lib/types";

const DEMO_ANALYSES = [
  {
    id: "demo-1",
    style_detected: "Glam",
    overall_score: 88,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    style_tags: ["Evening", "Bold Liner"],
    emoji: "💃",
  },
  {
    id: "demo-2",
    style_detected: "Natural",
    overall_score: 92,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 27).toISOString(),
    style_tags: ["Dewy", "Minimal"],
    emoji: "🌿",
  },
  {
    id: "demo-3",
    style_detected: "Editorial",
    overall_score: 75,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 50).toISOString(),
    style_tags: ["Avant-garde"],
    emoji: "🎨",
  },
] as const;

// Crosshair positions for background scatter
const CROSSHAIRS = [
  { top: "15%",  right: "5%",   size: 11, char: "⊕" },
  { top: "45%",  right: "2%",   size: 9,  char: "×"  },
  { bottom: "20%", left: "2%",  size: 12, char: "+"  },
] as const;

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(h / 24);
  if (d > 0) return `${d}d ago`;
  if (h > 0) return `${h}h ago`;
  return "just now";
}

function scoreGrade(score: number) {
  if (score >= 90) return "S";
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  return "C";
}

export default function DashboardPage() {
  const best = Math.max(...DEMO_ANALYSES.map((a) => a.overall_score));
  const avg  = Math.round(DEMO_ANALYSES.reduce((s, a) => s + a.overall_score, 0) / DEMO_ANALYSES.length);

  return (
    <div className="min-h-screen pt-24 pb-16 relative">

      {/* Crosshair background decorators */}
      <div className="crosshair-scatter" aria-hidden="true">
        {CROSSHAIRS.map((c, i) => (
          <span
            key={i}
            className="crosshair-mark"
            style={{ ...(c as React.CSSProperties), fontSize: c.size }}
          >
            {c.char}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">

        {/* Address bar header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="retro-window mb-8"
        >
          <div className="address-bar">
            <span className="address-bar-label">Address</span>
            <span className="address-bar-url">http://blendsense.ai/dashboard</span>
          </div>
          <div className="bg-card px-5 py-4 flex items-end justify-between gap-4">
            <div>
              <h1 className="serif-display text-2xl sm:text-3xl text-white">
                Your glow-up journey
              </h1>
              <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/60 mt-1">
                Every scan is a step up ☺
              </p>
            </div>
            <span className="sticker sticker-champagne text-[9px] mb-0.5 shrink-0">
              {DEMO_ANALYSES.length} scans ✦
            </span>
          </div>
        </motion.div>

        {/* Quick stats — catalog grid style */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.5 }}
          className="mb-8"
        >
          <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/40 mb-3">
            Stats overview
          </p>
          <div className="catalog-grid grid-cols-3">
            {[
              { label: "Total Scans", value: DEMO_ANALYSES.length.toString(), emoji: "📸", id: "CAT-001" },
              { label: "Best Score",  value: best.toString(),                  emoji: "🔥", id: "CAT-002" },
              { label: "Average",     value: avg.toString(),                   emoji: "📊", id: "CAT-003" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                className="catalog-item"
              >
                <span className="catalog-item-icon text-2xl">{s.emoji}</span>
                <span className="serif-display text-xl text-white" style={{ fontSize: 24 }}>
                  {s.value}
                </span>
                <span className="catalog-item-label">{s.label}</span>
                <span className="font-mono-ui text-[8px] text-muted-foreground/25 mt-1">{s.id}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Analyze CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.5 }}
          className="mb-8"
        >
          <Button
            className="w-full h-14 text-sm font-bold bg-primary text-primary-foreground rounded-2xl shadow-[0_0_30px_rgba(232,213,183,0.15)] hover:shadow-[0_0_40px_rgba(232,213,183,0.25)] transition-all font-mono-ui uppercase tracking-widest"
            render={<Link href="/upload" />}
          >
            <Zap className="size-4" data-icon="inline-start" />
            Analyze a new look ✦
          </Button>
        </motion.div>

        {/* History — catalog-numbered items */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 mb-1">
            <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/40">
              Recent scans
            </p>
            <span className="text-muted-foreground/20 font-mono-ui text-[9px]">|</span>
            <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/25">
              Catalogue archive
            </p>
          </div>

          {DEMO_ANALYSES.map((analysis, i) => {
            const color = getScoreColor(analysis.overall_score);
            const catalogNum = String(i + 1).padStart(3, "0");

            return (
              <motion.div
                key={analysis.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 + i * 0.07 }}
                className="retro-window"
              >
                <Link
                  href={`/results/${analysis.id}`}
                  className="block hover:opacity-90 transition-opacity"
                >
                  {/* Address bar on each history row */}
                  <div className="address-bar" aria-hidden="true">
                    <span className="address-bar-label">BS-{catalogNum}</span>
                    <span className="address-bar-url">
                      results/{analysis.id} · {analysis.style_detected.toLowerCase()}
                    </span>
                  </div>

                  <div className="bg-card p-4 flex items-center gap-4 group">
                    {/* Catalog number + grade */}
                    <div
                      className="size-14 rounded-xl flex flex-col items-center justify-center shrink-0"
                      style={{ background: `${color}14`, border: `1px solid ${color}30` }}
                    >
                      <span className="serif-display-italic text-xl gradient-text" style={{ fontSize: 22 }}>
                        {scoreGrade(analysis.overall_score)}
                      </span>
                      <span className="font-mono-ui text-[8px] uppercase tracking-widest" style={{ color }}>
                        {analysis.overall_score}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <p className="text-sm font-bold">{analysis.style_detected}</p>
                        <span className="font-mono-ui text-[9px] text-muted-foreground/50 uppercase tracking-wider">
                          {timeAgo(analysis.createdAt)}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysis.style_tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-[9px] font-mono-ui uppercase tracking-wider px-2 py-0.5">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <ArrowRight className="size-4 text-muted-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>

                  {/* Catalog strip per item */}
                  <div className="catalog-strip" aria-hidden="true">
                    <span>Item BS-{catalogNum}</span>
                    <span className="catalog-strip-sep">|</span>
                    <span>{analysis.style_detected} Look</span>
                    <span className="catalog-strip-sep">|</span>
                    <span>Score {analysis.overall_score}/100</span>
                  </div>
                </Link>
              </motion.div>
            );
          })}

          {/* New scan slot */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.44 }}
            className="retro-window"
          >
            <Link href="/upload" className="block">
              <div className="address-bar" aria-hidden="true">
                <span className="address-bar-label">New</span>
                <span className="address-bar-url">http://blendsense.ai/upload/new</span>
              </div>
              <div className="bg-card p-4 flex items-center gap-4 border-dashed group">
                <div className="size-14 rounded-xl border-2 border-dashed border-[rgba(255,255,255,0.1)] flex items-center justify-center text-xl group-hover:border-[rgba(232,213,183,0.3)] transition-colors">
                  +
                </div>
                <div>
                  <p className="text-sm font-bold">Scan a new look</p>
                  <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/50 mt-0.5">
                    What are you wearing today?
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Page catalog strip */}
        <div className="catalog-strip rounded-xl mt-8 overflow-hidden" aria-hidden="true">
          <span>® BlendSense Catalogue</span>
          <span className="catalog-strip-sep">|</span>
          <span>Dashboard · {DEMO_ANALYSES.length} items</span>
          <span className="catalog-strip-sep">|</span>
          <span>☺ ☻</span>
        </div>
      </div>
    </div>
  );
}
