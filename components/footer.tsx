import Link from "next/link";
import { Sparkles } from "lucide-react";

// Deterministic barcode: alternating widths for visual variety
const BARCODE_BARS = [3,1,2,1,3,1,1,2,1,3,2,1,1,2,3,1,2,1,1,3,1,2,1,1,2,3,1];

const PIPE_LINKS = [
  { href: "/upload",    label: "Analyze" },
  { href: "/pricing",   label: "Pricing" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/privacy",   label: "Privacy" },
  { href: "/terms",     label: "Terms" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[rgba(255,255,255,0.08)] bg-background mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Brand row */}
        <div className="py-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between border-b border-[rgba(255,255,255,0.05)]">
          <Link href="/" className="flex items-center gap-2.5 group w-fit">
            <div className="relative size-7 flex items-center justify-center">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#e8d5b7] to-[#c4a882] opacity-80" />
              <Sparkles className="relative size-3.5 text-black" />
            </div>
            <span className="serif-display text-lg text-white leading-none pt-0.5">
              BlendSense
            </span>
            <span className="font-mono-ui text-[10px] text-[#e8d5b7]/60 uppercase tracking-widest self-end pb-0.5">
              AI
            </span>
          </Link>
          <p className="font-mono-ui text-[10px] text-[rgba(255,255,255,0.28)] uppercase tracking-wider max-w-xs leading-relaxed">
            Technique-focused analysis — never attractiveness scoring. Privacy-first always.
          </p>
        </div>

        {/* Pipe nav — Apple Store bottom bar */}
        <nav className="pipe-nav" aria-label="Footer navigation">
          {PIPE_LINKS.map((link, i) => (
            <span key={link.href} className="contents">
              <Link href={link.href}>
                {link.label}
              </Link>
              {i < PIPE_LINKS.length - 1 && (
                <span className="pipe-nav-sep" aria-hidden="true">|</span>
              )}
            </span>
          ))}
          <span className="pipe-nav-brand" aria-hidden="true">
            BlendSense AI ▸
          </span>
        </nav>

        {/* Catalog strip — Hans Portfolio barcode row */}
        <div className="catalog-strip" aria-hidden="true">
          <span>® Catalogue</span>
          <span className="catalog-strip-sep">|</span>
          <span>©{year} BlendSense AI</span>
          <span className="catalog-strip-sep">|</span>
          <span>WWW.BLENDSENSE.AI</span>
          <span className="catalog-strip-sep">|</span>
          <span>☺ ☻</span>
          {/* Decorative CSS barcode */}
          <span className="catalog-barcode">
            {BARCODE_BARS.map((w, i) => (
              <span key={i} style={{ width: w, height: i % 3 === 0 ? 14 : i % 2 === 0 ? 10 : 12 }} />
            ))}
          </span>
          <span style={{ marginLeft: 6, fontFamily: "Courier New", fontSize: 9 }}>
            BS-{year}-001
          </span>
        </div>

      </div>
    </footer>
  );
}
