"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ScoreRing } from "@/components/results/score-ring";
import { MetricCard } from "@/components/results/metric-card";
import { HeatmapOverlay } from "@/components/results/heatmap-overlay";
import { FeedbackSection } from "@/components/results/feedback-section";
import { LightingSimulator } from "@/components/results/lighting-simulator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Share2, Download, ArrowLeft, BookmarkPlus, Blend, ScanLine, Fingerprint, Lightbulb, Camera } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MakeupAnalysis } from "@/lib/types";
import { getScoreColor } from "@/lib/types";
import { toast } from "sonner";

// Deterministic barcode widths for the catalog strip
const BARCODE = [2,1,3,1,1,2,3,1,2,1,1,3,2,1,1,2,3,1,2];

const METRIC_CONFIG = [
  {
    key: "blend_score" as const,
    label: "Blend Quality",
    icon: Blend,
    description: "Seamlessness of makeup transitions between zones",
  },
  {
    key: "symmetry_score" as const,
    label: "Symmetry",
    icon: ScanLine,
    description: "Left-right consistency across all makeup zones",
  },
  {
    key: "precision_score" as const,
    label: "Precision",
    icon: Fingerprint,
    description: "Edge definition, liner control, and placement accuracy",
  },
  {
    key: "lighting_score" as const,
    label: "Lighting Compatibility",
    icon: Lightbulb,
    description: "Performance under varied lighting conditions",
  },
  {
    key: "camera_readiness_score" as const,
    label: "Camera Readiness",
    icon: Camera,
    description: "Suitability for photography and video content",
  },
] as const;

type ResultTab = "scores" | "feedback" | "heatmap";

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [analysis, setAnalysis]   = useState<MakeupAnalysis | null>(null);
  const [loading, setLoading]     = useState(true);
  const [notFound, setNotFound]   = useState(false);
  const [activeTab, setActiveTab] = useState<ResultTab>("scores");

  useEffect(() => {
    // First try sessionStorage (immediate post-analysis)
    const cached = sessionStorage.getItem(`analysis:${id}`);
    if (cached) {
      try {
        setAnalysis(JSON.parse(cached));
        setLoading(false);
        return;
      } catch {
        sessionStorage.removeItem(`analysis:${id}`);
      }
    }

    // Fall back to API
    fetch(`/api/analyses/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        setAnalysis(data.analysis);
      })
      .catch(() => {
        setNotFound(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    } catch {
      toast.error("Could not copy link");
    }
  };

  const handleSave = () => {
    toast.success("Look saved to your library");
  };

  if (loading) return <ResultsSkeleton />;
  if (notFound || !analysis) return <ResultsNotFound />;

  const scoreColor = getScoreColor(analysis.overall_score);

  return (
    <div className="min-h-screen pt-20 pb-24">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-1/4 w-[500px] h-[400px] blob opacity-15"
          style={{
            background: `radial-gradient(circle, ${scoreColor}20 0%, transparent 70%)`,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Button variant="ghost" size="sm" className="text-muted-foreground" render={<Link href="/upload" />}>
            <ArrowLeft className="size-4" data-icon="inline-start" />
            New Analysis
          </Button>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          {/* Score grade + title row */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-4">
            <div className="flex items-end gap-4">
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: -6 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 180 }}
                className="grade-stamp gradient-text shrink-0"
              >
                {analysis.overall_score >= 90 ? "S" : analysis.overall_score >= 80 ? "A" : analysis.overall_score >= 70 ? "B" : "C"}
              </motion.div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="sticker sticker-green text-[9px]">✓ analysis complete</span>
                  <span className="font-mono-ui text-[9px] text-muted-foreground/40 uppercase tracking-widest">
                    {new Date(analysis.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                </div>
                {/* Serif display — "The Apple Store" headline energy */}
                <h1 className="serif-display text-3xl sm:text-4xl text-white">
                  {analysis.style_detected} Look
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:ml-auto">
              <Button variant="outline" size="sm" onClick={handleSave}>
                <BookmarkPlus className="size-4" data-icon="inline-start" />
                Save
              </Button>
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share2 className="size-4" data-icon="inline-start" />
                Share
              </Button>
              <Button variant="outline" size="sm" onClick={() => {}}>
                <Download className="size-4" data-icon="inline-start" />
                Export
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN — folder-card with tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="lg:col-span-2 folder-card"
          >
            {/* Folder tabs */}
            <div className="folder-tabs" role="tablist" aria-label="Analysis sections">
              {(["scores", "feedback", "heatmap"] as ResultTab[]).map((tab) => {
                const labels: Record<ResultTab, string> = {
                  scores:   "Scores",
                  feedback: "Feedback",
                  heatmap:  "Heatmap",
                };
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={activeTab === tab}
                    aria-controls={`results-panel-${tab}`}
                    className={cn("folder-tab", activeTab === tab && "folder-tab-active")}
                    onClick={() => setActiveTab(tab)}
                  >
                    {labels[tab]}
                  </button>
                );
              })}
            </div>

            <div className="folder-body">
              {/* Address bar chrome */}
              <div className="address-bar" aria-hidden="true">
                <span className="address-bar-label">Address</span>
                <span className="address-bar-url">
                  {`http://blendsense.ai/results/${id}/${activeTab}`}
                </span>
              </div>

              <AnimatePresence mode="wait">

                {/* Tab: Scores */}
                {activeTab === "scores" && (
                  <motion.div
                    key="scores"
                    id="results-panel-scores"
                    role="tabpanel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="p-6 flex flex-col gap-6"
                  >
                    {/* Score hero */}
                    <div
                      className="relative rounded-2xl border overflow-hidden p-6"
                      style={{ borderColor: `${scoreColor}25`, background: `${scoreColor}06` }}
                    >
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: `radial-gradient(circle at 30% 50%, ${scoreColor}08 0%, transparent 60%)` }}
                      />
                      <div className="relative flex flex-col sm:flex-row items-center gap-6">
                        <ScoreRing score={analysis.overall_score} size={140} />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground">
                              Overall technique score
                            </p>
                            {analysis.overall_score >= 85 && (
                              <span className="sticker sticker-yellow text-[9px] tilt-2">elite ✦</span>
                            )}
                          </div>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                            Blend quality, symmetry, precision, lighting, and camera-readiness.
                          </p>
                          <div className="flex flex-wrap gap-2 mb-3">
                            <Badge
                              className="text-xs font-mono-ui"
                              style={{ background: "rgba(232,213,183,0.1)", color: "#e8d5b7", border: "1px solid rgba(232,213,183,0.2)" }}
                            >
                              ✦ {analysis.style_detected}
                            </Badge>
                            {analysis.style_tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs font-mono-ui">{tag}</Badge>
                            ))}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1 rounded-full bg-white/5">
                              <motion.div
                                className="h-full rounded-full"
                                style={{ background: "#e8d5b7" }}
                                initial={{ width: 0 }}
                                animate={{ width: `${analysis.style_confidence}%` }}
                                transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                              />
                            </div>
                            <span className="font-mono-ui text-[9px] text-muted-foreground uppercase tracking-widest">
                              {analysis.style_confidence}% confidence
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Metric cards */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {METRIC_CONFIG.map((metric, i) => (
                        <MetricCard
                          key={metric.key}
                          icon={metric.icon}
                          label={metric.label}
                          score={analysis[metric.key]}
                          description={metric.description}
                          delay={i * 0.06}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Tab: Feedback */}
                {activeTab === "feedback" && (
                  <motion.div
                    key="feedback"
                    id="results-panel-feedback"
                    role="tabpanel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground">
                        AI technique feedback
                      </p>
                      <span className="sticker sticker-champagne text-[9px]">by GPT-4o ✦</span>
                    </div>
                    <FeedbackSection analysis={analysis} />
                  </motion.div>
                )}

                {/* Tab: Heatmap */}
                {activeTab === "heatmap" && (
                  <motion.div
                    key="heatmap"
                    id="results-panel-heatmap"
                    role="tabpanel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="p-6 flex flex-col gap-6"
                  >
                    <HeatmapOverlay
                      imageUrl={analysis.imageUrl}
                      regions={analysis.heatmap_regions ?? []}
                    />
                    <LightingSimulator imageUrl={analysis.imageUrl} />
                  </motion.div>
                )}

              </AnimatePresence>

              {/* Catalog strip — analysis ID + barcode */}
              <div className="catalog-strip" aria-hidden="true">
                <span>BS-{id.slice(0, 8).toUpperCase()}</span>
                <span className="catalog-strip-sep">|</span>
                <span>
                  {new Date(analysis.createdAt).toLocaleDateString("en-US", {
                    month: "short", day: "numeric", year: "numeric",
                  })}
                </span>
                <span className="catalog-strip-sep">|</span>
                <span>Score: {analysis.overall_score}/100</span>
                <span className="catalog-barcode">
                  {BARCODE.map((w, i) => (
                    <span key={i} style={{ width: w, height: i % 2 === 0 ? 13 : 9 }} />
                  ))}
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-5">

            {/* Quick nav hint */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="folder-card"
            >
              <div className="folder-tabs">
                <span className="folder-tab folder-tab-active">Quick Nav</span>
              </div>
              <div className="folder-body">
                <div className="address-bar" aria-hidden="true">
                  <span className="address-bar-label">Jump to</span>
                  <span className="address-bar-url">blendsense.ai/results/{id.slice(0,6)}</span>
                </div>
                <div className="p-4 flex flex-col gap-1.5">
                  {(["scores", "feedback", "heatmap"] as ResultTab[]).map((tab) => {
                    const meta: Record<ResultTab, { emoji: string; label: string }> = {
                      scores:   { emoji: "📊", label: "Score breakdown" },
                      feedback: { emoji: "💬", label: "AI technique notes" },
                      heatmap:  { emoji: "🗺️", label: "Heatmap + lighting" },
                    };
                    return (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors text-sm",
                          activeTab === tab
                            ? "bg-[rgba(232,213,183,0.08)] border border-[rgba(232,213,183,0.15)]"
                            : "hover:bg-white/5 border border-transparent"
                        )}
                      >
                        <span className="text-base">{meta[tab].emoji}</span>
                        <span className={cn("font-mono-ui text-[9px] uppercase tracking-widest", activeTab === tab ? "text-[#e8d5b7]" : "text-muted-foreground")}>
                          {meta[tab].label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Analyze again CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="folder-card"
            >
              <div className="folder-tabs">
                <span className="folder-tab folder-tab-active">Next Look</span>
              </div>
              <div className="folder-body">
                <div className="address-bar" aria-hidden="true">
                  <span className="address-bar-label">Address</span>
                  <span className="address-bar-url">blendsense.ai/upload/new</span>
                </div>
                <div className="p-5 text-center">
                  <p className="text-2xl mb-2">🪄</p>
                  <p className="serif-display text-lg text-white mb-1">
                    ready to level up?
                  </p>
                  <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground mb-4">
                    Apply · Fix · Rescan · Improve
                  </p>
                  <Button
                    className="w-full bg-primary text-primary-foreground font-bold"
                    size="sm"
                    render={<Link href="/upload" />}
                  >
                    Scan Another Look ✦
                  </Button>
                </div>
                <div className="catalog-strip" aria-hidden="true">
                  <span>Growth unlocked</span>
                  <span className="catalog-strip-sep">|</span>
                  <span>☺ keep going</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="min-h-screen pt-20 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-8 w-32 mb-8" />
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Skeleton className="h-48 rounded-3xl" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-2xl" />
              ))}
            </div>
            <Skeleton className="h-64 rounded-2xl" />
          </div>
          <div className="flex flex-col gap-6">
            <Skeleton className="h-80 rounded-2xl" />
            <Skeleton className="h-64 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultsNotFound() {
  const router = useRouter();
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center">
      <div className="text-center px-4">
        <p className="text-5xl mb-4">🔍</p>
        <h2 className="text-2xl font-black mb-2">nothing here!</h2>
        <p className="text-muted-foreground text-sm mb-2">
          This analysis expired or the link is no longer valid.
        </p>
        <p className="text-muted-foreground/50 text-xs mb-6">
          (we auto-delete images for your privacy — nothing personal 💛)
        </p>
        <Button className="bg-primary text-primary-foreground font-bold" onClick={() => router.push("/upload")}>
          Start a Fresh Scan ✦
        </Button>
      </div>
    </div>
  );
}
