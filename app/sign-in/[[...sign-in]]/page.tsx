import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your BlendSense AI account.",
};

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-16 px-4">
      <div className="relative">
        {/* Background glow */}
        <div
          className="absolute inset-0 -z-10 blob opacity-30"
          style={{
            width: 400,
            height: 400,
            top: -100,
            left: -50,
            background: "radial-gradient(circle, rgba(232,213,183,0.12) 0%, transparent 70%)",
          }}
        />
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Sign in to access your analysis history
          </p>
        </div>
        <SignIn
          appearance={{
            elements: {
              rootBox: "mx-auto",
              card: "bg-card border border-border rounded-2xl shadow-none",
              headerTitle: "hidden",
              headerSubtitle: "hidden",
              socialButtonsBlockButton:
                "bg-secondary border border-border hover:bg-secondary/80 text-foreground",
              formButtonPrimary:
                "bg-primary text-primary-foreground hover:bg-primary/90",
              formFieldInput:
                "bg-background border-border text-foreground",
              footerActionLink: "text-primary",
            },
          }}
        />
      </div>
    </div>
  );
}
