"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Video, Radio, TrendingUp, ArrowRight, CircleDot } from "lucide-react";

const CREATOR_FEATURES = [
  {
    icon: CircleDot,
    label: "Ring Light Optimization",
    description: "Tune your look specifically for circular key lighting",
  },
  {
    icon: Video,
    label: "Video Makeup Analysis",
    description: "Evaluate how makeup reads on camera vs in person",
  },
  {
    icon: Radio,
    label: "Streaming Mode",
    description: "Optimize for Twitch, YouTube, and live broadcast setups",
  },
  {
    icon: TrendingUp,
    label: "Creator Score",
    description: "Track camera readiness across your content history",
  },
] as const;

export function CreatorSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-border bg-card overflow-hidden p-8 md:p-12">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none">
            <div
              className="absolute inset-0 blob opacity-20"
              style={{ background: "radial-gradient(circle, rgba(232,213,183,0.2) 0%, transparent 70%)" }}
            />
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-2 mb-5">
                  <span className="sticker sticker-red text-[9px]">📸 creator mode</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4 leading-none">
                  built for the camera
                  <span className="gradient-text italic">-first generation</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Filming tutorials? Going live? Creator Mode grades your makeup for
                  the lens — not just the mirror. Flash-safe. Ring-light-ready. Content-approved.
                </p>
                <Button
                  className="bg-primary text-primary-foreground font-bold"
                  render={<Link href="/upload?mode=creator" />}
                >
                  Try Creator Mode ✦
                  <ArrowRight className="size-4 ml-2" />
                </Button>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {CREATOR_FEATURES.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.label}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
                    className="p-4 rounded-2xl bg-[#1a1a1a] border border-border hover:border-[rgba(232,213,183,0.15)] transition-colors"
                  >
                    <Icon className="size-5 text-[#e8d5b7] mb-2.5" />
                    <p className="text-xs font-medium mb-1">{feature.label}</p>
                    <p className="text-[11px] text-muted-foreground">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
