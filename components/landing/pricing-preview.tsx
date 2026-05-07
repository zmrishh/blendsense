"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowRight } from "lucide-react";
import { PRICING_PLANS } from "@/lib/constants";

export function PricingPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-[#0d0d0d]" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="sticker sticker-yellow" style={{ transform: "rotate(-3deg)" }}>
              no CC needed ✦
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4 leading-none">
            start free.{" "}
            <span className="gradient-text italic">go unlimited.</span>
          </h2>
          <p className="text-muted-foreground">
            Upgrade when you&apos;re obsessed. Cancel whenever.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-10">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className={
                plan.popular
                  ? "relative rounded-2xl border border-[rgba(232,213,183,0.3)] bg-card glow-champagne-sm p-6"
                  : "relative rounded-2xl border border-border bg-card p-6"
              }
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs">
                  Most Popular
                </Badge>
              )}
              <div className="mb-4">
                <p className="text-sm font-medium mb-1">{plan.name}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold">
                    {plan.price === 0 ? "Free" : `$${plan.priceAnnual}`}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-xs text-muted-foreground">/mo billed annually</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{plan.limit}</p>
              </div>

              <ul className="flex flex-col gap-2 mb-6">
                {plan.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="size-3.5 text-[#4ade80] mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
                {plan.features.length > 4 && (
                  <li className="text-xs text-muted-foreground/60">
                    +{plan.features.length - 4} more features
                  </li>
                )}
              </ul>

              <Button
                size="sm"
                variant={plan.popular ? "default" : "outline"}
                className={plan.popular ? "w-full bg-primary text-primary-foreground" : "w-full"}
                render={<Link href={plan.id === "studio" ? "/contact" : "/sign-up"} />}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <Button variant="ghost" size="sm" className="text-muted-foreground" render={<Link href="/pricing" />}>
            Compare all features
            <ArrowRight className="size-4 ml-1.5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
