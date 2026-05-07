"use client";

import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { getScoreColor, getScoreLabel } from "@/lib/types";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  score: number;
  description: string;
  delay?: number;
}

export function MetricCard({
  icon: Icon,
  label,
  score,
  description,
  delay = 0,
}: MetricCardProps) {
  const color = getScoreColor(score);
  const levelLabel = getScoreLabel(score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      className="group p-5 rounded-2xl border border-border bg-card hover:border-[rgba(255,255,255,0.12)] transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="size-9 rounded-xl flex items-center justify-center"
          style={{ background: `${color}12`, border: `1px solid ${color}25` }}
        >
          <Icon className="size-4" style={{ color }} />
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold" style={{ color }}>
            {score}
          </span>
          <span className="text-xs text-muted-foreground ml-1">/100</span>
        </div>
      </div>

      <p className="text-sm font-medium mb-1">{label}</p>
      <p className="text-xs text-muted-foreground leading-relaxed mb-4">{description}</p>

      <div className="flex items-center gap-3">
        <div className="flex-1 relative h-1.5 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ background: color }}
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ delay: delay + 0.3, duration: 0.8, ease: "easeOut" }}
          />
        </div>
        <span
          className="text-[10px] font-medium shrink-0"
          style={{ color }}
        >
          {levelLabel}
        </span>
      </div>
    </motion.div>
  );
}
