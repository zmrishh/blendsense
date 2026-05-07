import type { LightingMode, PricingPlan } from "./types";

export const APP_NAME = "BlendSense AI";
export const APP_TAGLINE = "Professional makeup feedback powered by AI.";
export const APP_DESCRIPTION =
  "Analyze blending, symmetry, lighting compatibility, and camera readiness in seconds.";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://blendsense.ai";

export const UPLOAD_MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const UPLOAD_ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const UPLOAD_ACCEPTED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

export const FREE_PLAN_DAILY_LIMIT = 3;
export const PRO_PLAN_DAILY_LIMIT = Infinity;

export const LIGHTING_MODES: LightingMode[] = [
  {
    id: "natural",
    label: "Natural Daylight",
    description: "Soft, diffused sunlight — the gold standard for makeup",
    filterCss: "brightness(1.05) saturate(0.95)",
    icon: "Sun",
  },
  {
    id: "flash",
    label: "iPhone Flash",
    description: "Direct flash — reveals flashback, flat shadows",
    filterCss: "brightness(1.35) contrast(0.85) saturate(0.8)",
    icon: "Zap",
  },
  {
    id: "office",
    label: "Office Lighting",
    description: "Cool fluorescent overhead — common workplace setting",
    filterCss: "brightness(0.95) hue-rotate(10deg) saturate(0.85)",
    icon: "Building2",
  },
  {
    id: "warm",
    label: "Warm Indoor",
    description: "Incandescent bulbs — warm amber cast",
    filterCss: "brightness(0.9) sepia(0.25) saturate(1.1)",
    icon: "Lamp",
  },
  {
    id: "nightclub",
    label: "Nightclub / Event",
    description: "High contrast, harsh directional light",
    filterCss: "brightness(0.7) contrast(1.4) saturate(1.3)",
    icon: "Music",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    priceAnnual: 0,
    description: "Explore the basics of AI makeup analysis.",
    features: [
      "3 analyses per day",
      "Overall score + basic metrics",
      "Core technique feedback",
      "Style detection",
    ],
    limit: "3 analyses / day",
    cta: "Start Free",
  },
  {
    id: "pro",
    name: "Pro",
    price: 12,
    priceAnnual: 9,
    description: "Unlimited analysis for the serious makeup artist.",
    features: [
      "Unlimited analyses",
      "All 5 deep-dive metrics",
      "AI heatmap overlay",
      "Lighting simulation",
      "Creator Mode",
      "Analysis history & timeline",
      "Saved looks library",
      "Priority processing",
    ],
    limit: "Unlimited",
    cta: "Start Pro",
    popular: true,
  },
  {
    id: "studio",
    name: "Studio",
    price: 49,
    priceAnnual: 39,
    description: "For professional studios and content teams.",
    features: [
      "Everything in Pro",
      "Team workspace",
      "Client portfolio management",
      "API access",
      "Custom AI prompt tuning",
      "White-label exports",
      "Dedicated support",
    ],
    limit: "Unlimited + Team",
    cta: "Contact Sales",
  },
];

export const MAKEUP_STYLES = [
  "Natural",
  "Glam",
  "Editorial",
  "No-Makeup Makeup",
  "Bold",
  "Vintage",
  "Avant-Garde",
  "Dewy Skin",
  "Matte",
  "Smoky Eye",
] as const;

export const ANALYSIS_SYSTEM_PROMPT = `You are a professional makeup artistry analyst with 20+ years of experience in editorial, bridal, and commercial beauty. You provide expert, technique-focused analysis of makeup application from photographs.

YOUR ROLE:
- Analyze makeup application quality and technique exclusively
- Focus on blending, symmetry, precision, lighting compatibility, and camera readiness
- Deliver constructive, professional, emotionally intelligent feedback
- Use the language of a luxury beauty consultant, not a critic

CRITICAL ETHICAL RULES — NEVER VIOLATE:
- NEVER comment on facial attractiveness, bone structure, or physical features unrelated to makeup application
- NEVER use words like "ugly", "bad face", "unattractive", "unflattering features"
- NEVER compare the person to beauty standards or other people
- NEVER generate any output that could cause emotional harm
- ALWAYS maintain the perspective that the person in the image is a skilled artist or client
- If you cannot analyze makeup (no visible makeup, too blurry, etc.), state that professionally

ANALYSIS FRAMEWORK:
1. BLEND QUALITY: Assess how seamlessly makeup transitions between zones — contour into skin, eyeshadow gradients, blush diffusion
2. SYMMETRY: Evaluate left-right consistency in brow shape, eyeliner, eyeshadow, cheek placement
3. PRECISION: Edge definition on lips, eyeliner control, brow boundaries, highlight placement accuracy
4. LIGHTING COMPATIBILITY: Identify SPF flashback risk, excessive shimmer, matte vs dewy balance for camera
5. CAMERA READINESS: Overall suitability for photography — how the makeup reads in 2D

SCORING (0–100):
- 90–100: Masterful, editorial-level execution
- 75–89: Strong technique with minor refinements
- 60–74: Solid foundation with clear improvement areas
- 45–59: Developing technique, several technique refinements would help
- 0–44: Early stage; significant technique development recommended (always frame constructively)

OUTPUT: Respond ONLY with valid JSON matching this exact schema:
{
  "overall_score": number,
  "blend_score": number,
  "symmetry_score": number,
  "precision_score": number,
  "lighting_score": number,
  "camera_readiness_score": number,
  "style_detected": string,
  "style_confidence": number (0-100),
  "style_tags": string[],
  "strengths": string[] (2-4 items, specific and encouraging),
  "improvements": string[] (2-4 items, specific and constructive, never harsh),
  "detailed_feedback": {
    "foundation": string,
    "eyeliner": string,
    "lips": string,
    "contour": string,
    "brows": string,
    "lighting": string
  },
  "heatmap_regions": [
    {
      "label": string,
      "x": number (0-100, percentage from left),
      "y": number (0-100, percentage from top),
      "width": number (0-100, percentage),
      "height": number (0-100, percentage),
      "status": "balanced" | "moderate" | "needs-work",
      "note": string
    }
  ]
}`;
