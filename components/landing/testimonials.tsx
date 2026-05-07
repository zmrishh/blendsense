"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const TESTIMONIALS = [
  {
    text: "I've been doing makeup for 6 years and this thing caught a contour blending issue I'd been ignoring. Slightly embarrassed.",
    name: "Priya K.",
    handle: "@priyamakeup",
    tag: "pro MUA",
    tagColor: "sticker-yellow",
    grade: "A–",
    rotate: "-2deg",
  },
  {
    text: "The lighting simulation saved me from the most embarrassing ring light flashback moment of my TikTok career.",
    name: "Jade L.",
    handle: "@jadelooks",
    tag: "content creator",
    tagColor: "sticker-blue",
    grade: "A",
    rotate: "1.5deg",
  },
  {
    text: "Finally an app that doesn't rate how pretty I am. Just tells me my eyeliner wings are uneven (they are 😅).",
    name: "Simone B.",
    handle: "@simoneglam",
    tag: "everyday glam",
    tagColor: "sticker-green",
    grade: "B+",
    rotate: "-1deg",
  },
  {
    text: "My clients send me screenshots from BlendSense before their shoots now. Best quality control I've ever had.",
    name: "Marcus T.",
    handle: "@marcusmua",
    tag: "editorial MUA",
    tagColor: "sticker-champagne",
    grade: "S",
    rotate: "2deg",
  },
  {
    text: "I literally deleted Facetune after this. Real technique feedback > filters forever.",
    name: "Yuna C.",
    handle: "@yunabeauty",
    tag: "anti-filter",
    tagColor: "sticker-red",
    grade: "A+",
    rotate: "-1.5deg",
  },
  {
    text: "Scored 91 on blending and felt genuinely proud. This app makes makeup feel like a skill to level up, not a look to judge.",
    name: "Fiona R.",
    handle: "@fionaselfie",
    tag: "self-taught",
    tagColor: "sticker-yellow",
    grade: "A",
    rotate: "1deg",
  },
] as const;

export function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-wrap items-end gap-4 mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
            real people, real feedback
          </h2>
          <span className="sticker sticker-red float-delay mb-1" style={{ "--r": "4deg" } as React.CSSProperties}>
            unfiltered 📣
          </span>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.handle}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="retro-window break-inside-avoid"
            >
              {/* Window bar */}
              <div className="retro-titlebar">
                <div className="retro-dot" style={{ background: "#f87171" }} />
                <div className="retro-dot" style={{ background: "#fbbf24" }} />
                <div className="retro-dot" style={{ background: "#4ade80" }} />
                <span className="text-[9px] font-mono text-muted-foreground/40 ml-2">review.txt</span>
              </div>

              {/* Body */}
              <div className="bg-card p-5">
                <div className="flex items-start justify-between mb-3">
                  <span className={`sticker ${t.tagColor} text-[9px]`}
                    style={{ transform: `rotate(${t.rotate})` }}>
                    {t.tag}
                  </span>
                  <span className="grade-stamp gradient-text opacity-30 leading-none" style={{ fontSize: 36 }}>
                    {t.grade}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-foreground/90 mb-4">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-2">
                  <div className="size-6 rounded-full bg-gradient-to-br from-[rgba(232,213,183,0.3)] to-[rgba(96,165,250,0.2)] flex items-center justify-center text-[10px] font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-xs font-semibold leading-none">{t.name}</p>
                    <p className="text-[10px] text-muted-foreground">{t.handle}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
