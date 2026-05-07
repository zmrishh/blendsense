export interface MakeupAnalysis {
  id: string;
  userId?: string;
  imageUrl: string;
  thumbnailUrl?: string;
  createdAt: string;
  overall_score: number;
  blend_score: number;
  symmetry_score: number;
  precision_score: number;
  lighting_score: number;
  camera_readiness_score: number;
  style_detected: string;
  style_confidence: number;
  style_tags: string[];
  strengths: string[];
  improvements: string[];
  detailed_feedback: DetailedFeedback;
  heatmap_regions?: HeatmapRegion[];
  face_geometry?: FaceGeometry;
}

export interface DetailedFeedback {
  foundation: string;
  eyeliner: string;
  lips: string;
  contour: string;
  brows: string;
  lighting: string;
}

export interface HeatmapRegion {
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  status: "balanced" | "moderate" | "needs-work";
  note: string;
}

export interface FaceGeometry {
  landmarks: number[][];
  symmetry_axis: number;
  regions: FaceRegion[];
}

export interface FaceRegion {
  name: string;
  points: number[][];
}

export interface AnalysisResult {
  success: true;
  analysis: MakeupAnalysis;
}

export interface AnalysisError {
  success: false;
  error: string;
  code: UploadErrorCode | AnalysisErrorCode;
}

export type UploadErrorCode =
  | "NO_FACE_DETECTED"
  | "MULTIPLE_FACES"
  | "BLURRY_IMAGE"
  | "POOR_LIGHTING"
  | "FILE_TOO_LARGE"
  | "INVALID_FORMAT"
  | "UPLOAD_FAILED";

export type AnalysisErrorCode =
  | "ANALYSIS_FAILED"
  | "AI_UNAVAILABLE"
  | "RATE_LIMITED";

export interface UploadState {
  status: "idle" | "uploading" | "processing" | "done" | "error";
  progress: number;
  error?: string;
  analysisId?: string;
}

export interface LightingMode {
  id: string;
  label: string;
  description: string;
  filterCss: string;
  icon: string;
}

export type MakeupStyle =
  | "natural"
  | "glam"
  | "editorial"
  | "no-makeup makeup"
  | "bold"
  | "vintage"
  | "avant-garde"
  | "dewy"
  | "matte"
  | "smoky"
  | "unknown";

export interface PricingPlan {
  id: "free" | "pro" | "studio";
  name: string;
  price: number;
  priceAnnual: number;
  description: string;
  features: string[];
  limit: string;
  cta: string;
  popular?: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  plan: "free" | "pro" | "studio";
  analysesUsed: number;
  analysesLimit: number;
  createdAt: string;
}

export interface SavedLook {
  id: string;
  userId: string;
  analysisId: string;
  name: string;
  thumbnailUrl: string;
  createdAt: string;
}

export type ScoreLevel = "excellent" | "good" | "moderate" | "needs-work";

export function getScoreLevel(score: number): ScoreLevel {
  if (score >= 85) return "excellent";
  if (score >= 70) return "good";
  if (score >= 50) return "moderate";
  return "needs-work";
}

export function getScoreColor(score: number): string {
  const level = getScoreLevel(score);
  const map: Record<ScoreLevel, string> = {
    excellent: "#4ade80",
    good: "#a3e635",
    moderate: "#fbbf24",
    "needs-work": "#f87171",
  };
  return map[level];
}

export function getScoreLabel(score: number): string {
  const level = getScoreLevel(score);
  const map: Record<ScoreLevel, string> = {
    excellent: "Excellent",
    good: "Well Done",
    moderate: "Room to Refine",
    "needs-work": "Needs Attention",
  };
  return map[level];
}
