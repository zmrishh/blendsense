"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowUpRight } from "lucide-react";
import type { MakeupAnalysis } from "@/lib/types";

interface FeedbackSectionProps {
  analysis: MakeupAnalysis;
}

const FEEDBACK_LABELS: Record<keyof MakeupAnalysis["detailed_feedback"], string> = {
  foundation: "Foundation",
  eyeliner: "Eyeliner",
  lips: "Lips",
  contour: "Contour & Blush",
  brows: "Brows",
  lighting: "Lighting & Camera",
};

export function FeedbackSection({ analysis }: FeedbackSectionProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Strengths */}
      {analysis.strengths.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-3">
            What&apos;s Working Well
          </h3>
          <div className="flex flex-col gap-2">
            {analysis.strengths.map((strength, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="flex items-start gap-3 p-3.5 rounded-xl border border-[rgba(74,222,128,0.15)] bg-[rgba(74,222,128,0.05)]"
              >
                <CheckCircle className="size-4 text-[#4ade80] mt-0.5 shrink-0" />
                <p className="text-sm">{strength}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Improvements */}
      {analysis.improvements.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-3">
            Refinement Opportunities
          </h3>
          <div className="flex flex-col gap-2">
            {analysis.improvements.map((improvement, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.07, duration: 0.4 }}
                className="flex items-start gap-3 p-3.5 rounded-xl border border-[rgba(232,213,183,0.12)] bg-[rgba(232,213,183,0.04)]"
              >
                <ArrowUpRight className="size-4 text-[#e8d5b7] mt-0.5 shrink-0" />
                <p className="text-sm">{improvement}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Detailed feedback by zone */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-3">
          Zone-by-Zone Analysis
        </h3>
        <div className="flex flex-col gap-3">
          {Object.entries(analysis.detailed_feedback).map(([key, value], i) => {
            if (!value) return null;
            const label = FEEDBACK_LABELS[key as keyof typeof FEEDBACK_LABELS] ?? key;
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.06, duration: 0.4 }}
                className="p-4 rounded-xl border border-border bg-card"
              >
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">
                  {label}
                </p>
                <p className="text-sm text-foreground leading-relaxed">{value}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
