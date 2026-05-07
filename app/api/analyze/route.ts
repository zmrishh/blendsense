import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { analyzeMakeupImage, buildAnalysisFromResponse } from "@/lib/openai";
import { createAdminClient } from "@/lib/supabase";
import { buildThumbnailUrl } from "@/lib/cloudinary";
import { nanoid } from "nanoid";

export const runtime = "nodejs";
export const maxDuration = 60;

const AnalyzeRequestSchema = z.object({
  imageUrl: z.string().url("imageUrl must be a valid URL"),
  publicId: z.string().min(1, "publicId is required"),
  userId: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = AnalyzeRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message ?? "Invalid request body.",
          code: "ANALYSIS_FAILED",
        },
        { status: 400 }
      );
    }

    const { imageUrl, publicId, userId } = parsed.data;

    const aiResponse = await analyzeMakeupImage(imageUrl);
    const analysisId = nanoid();
    const thumbnailUrl = buildThumbnailUrl(publicId);

    const analysis = buildAnalysisFromResponse(analysisId, imageUrl, aiResponse);
    analysis.thumbnailUrl = thumbnailUrl;
    if (userId) analysis.userId = userId;

    // Persist to Supabase (non-blocking — we still return even if DB write fails)
    try {
      const supabase = createAdminClient();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase.from("analyses") as any).insert({
        id: analysisId,
        user_id: userId ?? null,
        image_url: imageUrl,
        thumbnail_url: thumbnailUrl,
        cloudinary_public_id: publicId,
        image_deleted: false,
        overall_score: analysis.overall_score,
        blend_score: analysis.blend_score,
        symmetry_score: analysis.symmetry_score,
        precision_score: analysis.precision_score,
        lighting_score: analysis.lighting_score,
        camera_readiness_score: analysis.camera_readiness_score,
        style_detected: analysis.style_detected,
        style_confidence: analysis.style_confidence,
        style_tags: analysis.style_tags,
        strengths: analysis.strengths,
        improvements: analysis.improvements,
        detailed_feedback: analysis.detailed_feedback as unknown as Record<string, string>,
        heatmap_regions: (analysis.heatmap_regions ?? []) as unknown as Record<string, unknown>[],
        is_saved: false,
      });
    } catch (dbErr) {
      console.error("[analyze/route] DB write failed (non-fatal):", dbErr);
    }

    return NextResponse.json({ success: true, analysis });
  } catch (err) {
    console.error("[analyze/route] Error:", err);

    const message =
      err instanceof Error ? err.message : "Analysis could not be completed.";

    if (message.includes("API key")) {
      return NextResponse.json(
        { success: false, error: "AI service unavailable.", code: "AI_UNAVAILABLE" },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Analysis failed. Please try again.", code: "ANALYSIS_FAILED" },
      { status: 500 }
    );
  }
}
