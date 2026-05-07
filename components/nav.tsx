"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Show, UserButton, SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { href: "/upload",    label: "Analyze" },
  { href: "/pricing",   label: "Pricing" },
  { href: "/dashboard", label: "History" },
] as const;

// Map pathnames to URL-bar display strings
function getDisplayUrl(pathname: string): string {
  const map: Record<string, string> = {
    "/":          "http://blendsense.ai/",
    "/upload":    "http://blendsense.ai/upload",
    "/pricing":   "http://blendsense.ai/pricing",
    "/dashboard": "http://blendsense.ai/dashboard",
    "/settings":  "http://blendsense.ai/settings",
    "/privacy":   "http://blendsense.ai/privacy",
    "/terms":     "http://blendsense.ai/terms",
  };
  if (pathname.startsWith("/results/")) return `http://blendsense.ai${pathname}`;
  return map[pathname] ?? `http://blendsense.ai${pathname}`;
}

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/80 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.06)]"
          : "bg-transparent"
      )}
    >
      {/* Main nav row */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative size-6 flex items-center justify-center">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#e8d5b7] to-[#c4a882] opacity-90 group-hover:opacity-100 transition-opacity" />
              <Sparkles className="relative size-3 text-black" />
            </div>
            <span className="serif-display text-base text-white leading-none pt-0.5">
              BlendSense
            </span>
            <span className="font-mono-ui text-[9px] text-[#e8d5b7]/70 uppercase tracking-widest self-end pb-0.5">
              AI
            </span>
            <span
              className="sticker sticker-yellow text-[8px] hidden sm:inline-flex opacity-60 group-hover:opacity-100 transition-opacity"
              style={{ transform: "rotate(-6deg)" }}
            >
              ✦ beta
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-mono-ui text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-lg transition-colors duration-200",
                  pathname === link.href
                    ? "text-foreground bg-white/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Show when="signed-out">
              <SignInButton mode="redirect">
                <Button variant="ghost" size="sm" className="font-mono-ui text-[10px] uppercase tracking-widest">
                  Sign in
                </Button>
              </SignInButton>
              <SignUpButton mode="redirect">
                <Button size="sm" className="bg-primary text-primary-foreground font-mono-ui text-[10px] uppercase tracking-widest">
                  <Sparkles className="size-3" data-icon="inline-start" />
                  Analyze
                </Button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <Link href="/upload">
                <Button size="sm" className="bg-primary text-primary-foreground font-mono-ui text-[10px] uppercase tracking-widest">
                  <Sparkles className="size-3" data-icon="inline-start" />
                  Analyze
                </Button>
              </Link>
              <UserButton
                appearance={{
                  elements: { avatarBox: "size-7 rounded-lg ring-1 ring-white/10" },
                }}
              />
            </Show>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Address bar strip — shown when scrolled */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[rgba(255,255,255,0.05)]"
            aria-hidden="true"
          >
            <div className="address-bar mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <span className="address-bar-label">Address</span>
              <span className="address-bar-url">{getDisplayUrl(pathname)}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-b border-border bg-background/95 backdrop-blur-xl"
          >
            <div className="px-4 pt-2 pb-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "font-mono-ui text-[10px] uppercase tracking-widest px-3 py-3 rounded-lg transition-colors",
                    pathname === link.href
                      ? "text-foreground bg-white/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-border flex flex-col gap-2">
                <Show when="signed-out">
                  <SignInButton mode="redirect">
                    <Button variant="ghost" className="w-full justify-start font-mono-ui text-[10px] uppercase tracking-widest">
                      Sign in
                    </Button>
                  </SignInButton>
                  <SignUpButton mode="redirect">
                    <Button className="w-full bg-primary text-primary-foreground font-mono-ui text-[10px] uppercase tracking-widest">
                      Analyze Now
                    </Button>
                  </SignUpButton>
                </Show>
                <Show when="signed-in">
                  <Link href="/upload" className="w-full">
                    <Button className="w-full bg-primary text-primary-foreground font-mono-ui text-[10px] uppercase tracking-widest">
                      Analyze
                    </Button>
                  </Link>
                </Show>
              </div>

              {/* Mobile address bar */}
              <div className="address-bar mt-3 rounded-lg overflow-hidden" aria-hidden="true">
                <span className="address-bar-label">Address</span>
                <span className="address-bar-url">{getDisplayUrl(pathname)}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
