import OpenAI from "openai";
import { z } from "zod";
import { ANALYSIS_SYSTEM_PROMPT } from "./constants";
import type { MakeupAnalysis } from "./types";

const HeatmapRegionSchema = z.object({
  label: z.string(),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  width: z.number().min(0).max(100),
  height: z.number().min(0).max(100),
  status: z.enum(["balanced", "moderate", "needs-work"]),
  note: z.string(),
});

const AnalysisResponseSchema = z.object({
  overall_score: z.number().min(0).max(100),
  blend_score: z.number().min(0).max(100),
  symmetry_score: z.number().min(0).max(100),
  precision_score: z.number().min(0).max(100),
  lighting_score: z.number().min(0).max(100),
  camera_readiness_score: z.number().min(0).max(100),
  style_detected: z.string(),
  style_confidence: z.number().min(0).max(100),
  style_tags: z.array(z.string()),
  strengths: z.array(z.string()),
  improvements: z.array(z.string()),
  detailed_feedback: z.object({
    foundation: z.string(),
    eyeliner: z.string(),
    lips: z.string(),
    contour: z.string(),
    brows: z.string(),
    lighting: z.string(),
  }),
  heatmap_regions: z.array(HeatmapRegionSchema).optional(),
});

type AnalysisResponse = z.infer<typeof AnalysisResponseSchema>;

function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }
  return new OpenAI({ apiKey });
}

export async function analyzeMakeupImage(
  imageUrl: string
): Promise<AnalysisResponse> {
  const client = getOpenAIClient();

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    max_tokens: 2000,
    messages: [
      {
        role: "system",
        content: ANALYSIS_SYSTEM_PROMPT,
      },
      {
        role: "user",
        content: [
          {
            type: "image_url",
            image_url: {
              url: imageUrl,
              detail: "high",
            },
          },
          {
            type: "text",
            text: "Please analyze the makeup application technique in this image. Focus exclusively on makeup craft — blending quality, symmetry, precision, lighting compatibility, and camera readiness. Return your analysis as JSON only.",
          },
        ],
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("OpenAI returned an empty response");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("OpenAI response was not valid JSON");
  }

  const validated = AnalysisResponseSchema.safeParse(parsed);
  if (!validated.success) {
    // Attempt graceful recovery by filling in defaults for missing fields
    const raw = parsed as Record<string, unknown>;
    const recovered: AnalysisResponse = {
      overall_score: Number(raw.overall_score ?? 70),
      blend_score: Number(raw.blend_score ?? 70),
      symmetry_score: Number(raw.symmetry_score ?? 70),
      precision_score: Number(raw.precision_score ?? 70),
      lighting_score: Number(raw.lighting_score ?? 70),
      camera_readiness_score: Number(raw.camera_readiness_score ?? 70),
      style_detected: String(raw.style_detected ?? "Natural"),
      style_confidence: Number(raw.style_confidence ?? 80),
      style_tags: Array.isArray(raw.style_tags) ? raw.style_tags.map(String) : [],
      strengths: Array.isArray(raw.strengths) ? raw.strengths.map(String) : [],
      improvements: Array.isArray(raw.improvements)
        ? raw.improvements.map(String)
        : [],
      detailed_feedback: {
        foundation: String((raw.detailed_feedback as Record<string, unknown>)?.foundation ?? ""),
        eyeliner: String((raw.detailed_feedback as Record<string, unknown>)?.eyeliner ?? ""),
        lips: String((raw.detailed_feedback as Record<string, unknown>)?.lips ?? ""),
        contour: String((raw.detailed_feedback as Record<string, unknown>)?.contour ?? ""),
        brows: String((raw.detailed_feedback as Record<string, unknown>)?.brows ?? ""),
        lighting: String((raw.detailed_feedback as Record<string, unknown>)?.lighting ?? ""),
      },
      heatmap_regions: [],
    };
    return recovered;
  }

  return validated.data;
}

export function buildAnalysisFromResponse(
  id: string,
  imageUrl: string,
  response: AnalysisResponse
): MakeupAnalysis {
  return {
    id,
    imageUrl,
    createdAt: new Date().toISOString(),
    ...response,
    heatmap_regions: response.heatmap_regions ?? [],
    style_tags: response.style_tags ?? [],
  };
}
