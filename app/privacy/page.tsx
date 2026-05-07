import type { Metadata } from "next";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${APP_NAME} collects, uses, and protects your data.`,
};

const SECTIONS = [
  {
    title: "Our commitment to privacy",
    content: `BlendSense AI is built privacy-first. We analyze makeup technique — never facial recognition, biometrics, or identity. Your images are processed transiently and deleted immediately after analysis unless you explicitly choose to save them. We do not sell your data. We do not use your photos to train AI models.`,
  },
  {
    title: "Images and face data",
    content: `When you upload a photo, it is transmitted securely over TLS, uploaded to Cloudinary's encrypted storage, processed through OpenAI Vision API and MediaPipe Face Mesh for technique analysis only, then permanently deleted from all servers within seconds of analysis completion. We never perform facial recognition, biometric identification, or identity verification. No face geometry or landmark data is persisted.`,
  },
  {
    title: "Analysis scores and history",
    content: `If you are signed in, your analysis scores (numbers, text feedback, style tags) may be stored in our database to power your history dashboard. This numeric data contains no biometric information. You can delete this data at any time from Settings → Privacy → Delete All My Data.`,
  },
  {
    title: "Account information",
    content: `Authentication is handled by Clerk. We store your email address and display name to identify your account. We never store passwords — Clerk handles authentication security.`,
  },
  {
    title: "Cookies and tracking",
    content: `We use minimal, essential cookies only: a session cookie for authentication, and anonymous analytics (no personal identifiers) to understand which features are most useful. We do not use advertising trackers, cross-site tracking, or behavioral profiling.`,
  },
  {
    title: "Third-party services",
    content: `We use: Clerk (authentication), Cloudinary (transient image storage), OpenAI (AI analysis), Supabase (database), Vercel (hosting). Each processes your data under their respective privacy policies. We only share the minimum data required for each service to function.`,
  },
  {
    title: "Your rights",
    content: `You have the right to access your data, correct inaccuracies, delete your account and all associated data, export your analysis history, and opt out of non-essential communications. To exercise these rights, contact privacy@blendsense.ai or use the Settings panel.`,
  },
  {
    title: "Children's privacy",
    content: `BlendSense AI is not directed at children under 13. We do not knowingly collect data from children under 13. If you believe a child has submitted data to us, contact us immediately.`,
  },
  {
    title: "Contact",
    content: `Privacy questions: privacy@blendsense.ai. We respond within 48 hours.`,
  },
] as const;

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="sticker sticker-green text-[9px]">privacy-first ✓</span>
            <span className="text-xs text-muted-foreground/40 font-mono">
              updated {new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })}
            </span>
          </div>
          <h1 className="text-4xl font-black tracking-tight mb-3">
            privacy policy 🛡️
          </h1>
          <p className="text-muted-foreground text-sm">
            The tldr: we don&apos;t store your photos, we don&apos;t sell your data, we don&apos;t judge your face. Ever.
          </p>
        </div>

        <div className="retro-window mb-10">
          <div className="retro-titlebar">
            <div className="retro-dot" style={{ background: "#4ade80" }} />
            <div className="retro-dot" style={{ background: "rgba(255,255,255,0.1)" }} />
            <div className="retro-dot" style={{ background: "rgba(255,255,255,0.1)" }} />
            <span className="text-[10px] font-mono text-muted-foreground/40 ml-2">tldr.txt</span>
          </div>
          <div className="bg-[rgba(74,222,128,0.05)] p-5">
            <p className="text-sm font-bold text-[#4ade80] mb-1">Privacy-first architecture 🏗️</p>
            <p className="text-sm text-muted-foreground">
              Photos deleted after analysis. Technique only — never attractiveness, identity, or biometrics. You own everything.
            </p>
          </div>
        </div>

        {/* Content in folder-card */}
        <div className="folder-card">
          <div className="folder-tabs">
            <span className="folder-tab folder-tab-active">Privacy Policy</span>
          </div>
          <div className="folder-body">
            <div className="address-bar" aria-hidden="true">
              <span className="address-bar-label">Address</span>
              <span className="address-bar-url">http://blendsense.ai/privacy</span>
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
              <span>® BlendSense Privacy Policy</span>
              <span className="catalog-strip-sep">|</span>
              <span>privacy@blendsense.ai</span>
              <span className="catalog-strip-sep">|</span>
              <span>Privacy-first ☺</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
