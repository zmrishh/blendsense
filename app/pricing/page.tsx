"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { CheckCircle, X } from "lucide-react";
import { PRICING_PLANS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const FULL_FEATURE_TABLE = [
  { feature: "Daily analyses", free: "3 / day", pro: "Unlimited", studio: "Unlimited" },
  { feature: "Overall score", free: true, pro: true, studio: true },
  { feature: "5 deep-dive metrics", free: false, pro: true, studio: true },
  { feature: "AI heatmap overlay", free: false, pro: true, studio: true },
  { feature: "Zone-by-zone feedback", free: "Basic", pro: "Full", studio: "Full" },
  { feature: "Lighting simulation", free: false, pro: true, studio: true },
  { feature: "Creator Mode", free: false, pro: true, studio: true },
  { feature: "Analysis history", free: false, pro: true, studio: true },
  { feature: "Saved looks library", free: false, pro: true, studio: true },
  { feature: "Team workspace", free: false, pro: false, studio: true },
  { feature: "API access", free: false, pro: false, studio: true },
  { feature: "White-label exports", free: false, pro: false, studio: true },
  { feature: "Priority processing", free: false, pro: true, studio: true },
  { feature: "Dedicated support", free: false, pro: false, studio: true },
] as const;

function FeatureValue({ value }: { value: boolean | string }) {
  if (value === true) return <CheckCircle className="size-4 text-[#4ade80] mx-auto" />;
  if (value === false) return <X className="size-4 text-muted-foreground/40 mx-auto" />;
  return <span className="text-xs text-muted-foreground">{value}</span>;
}

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="min-h-screen pt-24 pb-24">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] blob opacity-15"
          style={{ background: "radial-gradient(circle, rgba(232,213,183,0.1) 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="sticker sticker-yellow float" style={{ "--r": "-4deg" } as React.CSSProperties}>
              no CC needed ✦
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4 leading-none">
            start free.
            <br />
            <span className="gradient-text italic">go unlimited.</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Cancel anytime. Every plan analyzes technique — <em>never</em> attractiveness.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-3">
            <span className={cn("text-sm", !annual ? "text-foreground" : "text-muted-foreground")}>
              Monthly
            </span>
            <Switch
              checked={annual}
              onCheckedChange={setAnnual}
              className="data-[state=checked]:bg-primary"
            />
            <span className={cn("text-sm", annual ? "text-foreground" : "text-muted-foreground")}>
              Annual
            </span>
            <Badge className="bg-[rgba(74,222,128,0.1)] text-[#4ade80] border border-[rgba(74,222,128,0.2)] text-xs">
              Save 25%
            </Badge>
          </div>
        </motion.div>

        {/* Pricing cards — folder-card style with catalog strips */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="folder-card"
            >
              {/* Folder tab with plan name */}
              <div className="folder-tabs">
                <span className={cn("folder-tab", plan.popular ? "folder-tab-active" : "")}>
                  {plan.name}
                </span>
                {plan.popular && (
                  <span className="sticker sticker-yellow text-[8px] ml-2 self-center" style={{ transform: "rotate(-3deg)" }}>
                    popular ✦
                  </span>
                )}
              </div>

              <div className={cn(
                "folder-body relative",
                plan.popular ? "border-[rgba(232,213,183,0.25)] glow-champagne-sm" : ""
              )}>
                {/* Address bar */}
                <div className="address-bar" aria-hidden="true">
                  <span className="address-bar-label">Plan</span>
                  <span className="address-bar-url">blendsense.ai/pricing/{plan.id}</span>
                </div>

                {/* Price tag sticker on popular */}
                {plan.popular && (
                  <div className="sticker-price" aria-label="Most Popular">
                    BEST<br/>VALUE
                  </div>
                )}

                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex items-end gap-2 mb-2">
                      <span className="serif-display text-white" style={{ fontSize: 52, lineHeight: 1 }}>
                        {plan.price === 0
                          ? "free"
                          : `$${annual ? plan.priceAnnual : plan.price}`}
                      </span>
                      {plan.price > 0 && (
                        <span className="font-mono-ui text-[10px] text-muted-foreground uppercase tracking-widest pb-2">
                          /mo{annual ? " · annual" : ""}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>

                  <Button
                    className={cn(
                      "w-full mb-5 font-mono-ui text-[10px] uppercase tracking-widest font-bold",
                      plan.popular
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : ""
                    )}
                    variant={plan.popular ? "default" : "outline"}
                    render={<Link href={plan.id === "studio" ? "/contact" : "/sign-up"} />}
                  >
                    {plan.cta}
                  </Button>

                  <ul className="flex flex-col gap-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle className="size-3.5 text-[#4ade80] mt-0.5 shrink-0" />
                        <span className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Catalog strip per plan */}
                <div className="catalog-strip" aria-hidden="true">
                  <span>Plan {plan.id.toUpperCase()}</span>
                  <span className="catalog-strip-sep">|</span>
                  <span>
                    {plan.price === 0 ? "Free forever" : `$${annual ? plan.priceAnnual : plan.price}/mo`}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h2 className="serif-display text-2xl sm:text-3xl text-white text-center mb-8">
            Compare all features
          </h2>
          <div className="retro-window overflow-hidden">
            {/* Address bar chrome on table */}
            <div className="address-bar" aria-hidden="true">
              <span className="address-bar-label">Table</span>
              <span className="address-bar-url">blendsense.ai/pricing/compare-all</span>
            </div>
            {/* Table header */}
            <div className="grid grid-cols-4 bg-card px-5 py-4 border-b border-border">
              <div className="font-mono-ui text-[9px] text-muted-foreground uppercase tracking-widest">
                Feature
              </div>
              {PRICING_PLANS.map((plan) => (
                <div key={plan.id} className="text-center">
                  <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground">{plan.name}</p>
                </div>
              ))}
            </div>

            {/* Table rows */}
            {FULL_FEATURE_TABLE.map((row, i) => (
              <div
                key={row.feature}
                className={cn(
                  "grid grid-cols-4 px-5 py-3.5 border-b border-border last:border-0",
                  i % 2 === 0 ? "bg-background" : "bg-card"
                )}
              >
                <div className="font-mono-ui text-[9px] uppercase tracking-wider text-muted-foreground">{row.feature}</div>
                <div className="text-center">
                  <FeatureValue value={row.free} />
                </div>
                <div className="text-center">
                  <FeatureValue value={row.pro} />
                </div>
                <div className="text-center">
                  <FeatureValue value={row.studio} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ / Trust note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground text-sm mb-2">
            All plans include: privacy-first analysis, technique-only feedback, and zero attractiveness scoring.
          </p>
          <p className="text-muted-foreground/60 text-xs">
            Questions?{" "}
            <Link href="mailto:hello@blendsense.ai" className="underline underline-offset-4 hover:text-foreground transition-colors">
              Get in touch
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
