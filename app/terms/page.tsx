import type { Metadata } from "next";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${APP_NAME}.`,
};

const SECTIONS = [
  {
    title: "Acceptance of terms",
    content:
      "By using BlendSense AI, you agree to these Terms of Service. If you do not agree, please do not use the service.",
  },
  {
    title: "Permitted use",
    content:
      "BlendSense AI is designed for personal and professional makeup technique analysis. You may use the service to analyze your own makeup or the makeup of consenting individuals. You must not use the service to analyze individuals without their consent.",
  },
  {
    title: "Prohibited use",
    content:
      "You may not use BlendSense AI to compare or rank individuals by physical appearance, generate harmful or discriminatory content about others, circumvent rate limits or abuse the platform, submit images that are not your own without consent, or use the service for commercial surveillance or facial recognition.",
  },
  {
    title: "AI output disclaimer",
    content:
      "BlendSense AI provides technique analysis powered by AI. Outputs are educational and informational — not professional makeup artist consultation. Results may be imperfect. We make no guarantee of accuracy. Never use AI analysis to make decisions that could harm another person's wellbeing.",
  },
  {
    title: "Ethical use",
    content:
      "We are committed to ethical AI. BlendSense AI is designed to be constructive, inclusive, and non-judgmental. If you receive output that you find harmful or violating these principles, please report it to ethics@blendsense.ai immediately.",
  },
  {
    title: "Intellectual property",
    content:
      "You retain ownership of all images you upload. By uploading, you grant BlendSense a limited, non-exclusive license to process your image for analysis purposes only. This license expires when the image is deleted. We do not use your images to train AI models.",
  },
  {
    title: "Account termination",
    content:
      "We reserve the right to terminate accounts that violate these terms. You may delete your account at any time from Settings. Deleted accounts and associated data are permanently removed within 30 days.",
  },
  {
    title: "Limitation of liability",
    content:
      "BlendSense AI is provided 'as is'. We are not liable for any indirect, incidental, or consequential damages arising from use of the service. Our maximum liability is limited to the amount you paid us in the last 12 months.",
  },
  {
    title: "Changes to terms",
    content:
      "We may update these terms. We will notify you by email 14 days before material changes take effect. Continued use after that date constitutes acceptance.",
  },
  {
    title: "Contact",
    content: "Legal questions: legal@blendsense.ai",
  },
] as const;

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="sticker sticker-blue text-[9px]">legal stuff 📄</span>
            <span className="text-xs text-muted-foreground/40 font-mono">
              updated {new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })}
            </span>
          </div>
          <h1 className="text-4xl font-black tracking-tight mb-3">
            terms of service 📋
          </h1>
          <p className="text-muted-foreground text-sm">
            Short version: use us nicely, don&apos;t be weird with other people&apos;s photos, and we&apos;re all good 🤝
          </p>
        </div>

        {/* Content in folder-card */}
        <div className="folder-card">
          <div className="folder-tabs">
            <span className="folder-tab folder-tab-active">Terms of Service</span>
          </div>
          <div className="folder-body">
            <div className="address-bar" aria-hidden="true">
              <span className="address-bar-label">Address</span>
              <span className="address-bar-url">http://blendsense.ai/terms</span>
            </div>
            <div className="p-6 flex flex-col gap-6">
              {SECTIONS.map((section) => (
                <div key={section.title}>
                  <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/40 mb-1">
                    {section.title.toLowerCase().replace(/ /g, "_")}.txt
                  </p>
                  <h2 className="text-sm font-bold mb-2 capitalize">{section.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>
            <div className="catalog-strip" aria-hidden="true">
              <span>® BlendSense Terms of Service</span>
              <span className="catalog-strip-sep">|</span>
              <span>legal@blendsense.ai</span>
              <span className="catalog-strip-sep">|</span>
              <span>Be kind ☺</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
