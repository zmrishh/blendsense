import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  try {
    const supabase = createAdminClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase.from("analyses") as any)
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "Analysis not found" }, { status: 404 });
    }

    // Map DB row → MakeupAnalysis shape
    const analysis = {
      id: data.id,
      userId: data.user_id,
      imageUrl: data.image_url,
      thumbnailUrl: data.thumbnail_url,
      createdAt: data.created_at,
      overall_score: data.overall_score,
      blend_score: data.blend_score,
      symmetry_score: data.symmetry_score,
      precision_score: data.precision_score,
      lighting_score: data.lighting_score,
      camera_readiness_score: data.camera_readiness_score,
      style_detected: data.style_detected,
      style_confidence: data.style_confidence,
      style_tags: data.style_tags,
      strengths: data.strengths,
      improvements: data.improvements,
      detailed_feedback: data.detailed_feedback,
      heatmap_regions: data.heatmap_regions,
    };

    return NextResponse.json({ success: true, analysis });
  } catch (err) {
    console.error("[analyses/[id]] Error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
