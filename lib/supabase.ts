import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import type { cookies } from "next/headers";

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          clerk_id: string;
          email: string;
          name: string | null;
          avatar_url: string | null;
          plan: "free" | "pro" | "studio";
          analyses_used_today: number;
          last_analysis_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["users"]["Row"], "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["users"]["Insert"]>;
      };
      analyses: {
        Row: {
          id: string;
          user_id: string | null;
          image_url: string;
          thumbnail_url: string | null;
          cloudinary_public_id: string | null;
          image_deleted: boolean;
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
          detailed_feedback: Record<string, string>;
          heatmap_regions: Record<string, unknown>[];
          is_saved: boolean;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["analyses"]["Row"], "created_at">;
        Update: Partial<Database["public"]["Tables"]["analyses"]["Insert"]>;
      };
      saved_looks: {
        Row: {
          id: string;
          user_id: string;
          analysis_id: string;
          name: string;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["saved_looks"]["Row"], "created_at">;
        Update: Partial<Database["public"]["Tables"]["saved_looks"]["Insert"]>;
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          stripe_subscription_id: string | null;
          plan: "free" | "pro" | "studio";
          status: "active" | "canceled" | "past_due";
          current_period_end: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["subscriptions"]["Row"], "created_at">;
        Update: Partial<Database["public"]["Tables"]["subscriptions"]["Insert"]>;
      };
    };
  };
};

function getSupabaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) throw new Error("NEXT_PUBLIC_SUPABASE_URL is not set");
  return url;
}

function getSupabaseAnonKey(): string {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!key) throw new Error("NEXT_PUBLIC_SUPABASE_ANON_KEY is not set");
  return key;
}

function getSupabaseServiceKey(): string {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set");
  return key;
}

/** Public client — respects RLS, safe for client components */
export function createPublicClient() {
  return createClient<Database>(getSupabaseUrl(), getSupabaseAnonKey());
}

/** Server-side client with user session from cookies */
export function createServerComponentClient(
  cookieStore: Awaited<ReturnType<typeof cookies>>
) {
  return createServerClient<Database>(getSupabaseUrl(), getSupabaseAnonKey(), {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          try {
            cookieStore.set(name, value, options);
          } catch {
            // Read-only cookie store in Server Components — safe to ignore
          }
        });
      },
    },
  });
}

/** Admin client — bypasses RLS, server-side only */
export function createAdminClient() {
  return createClient<Database>(getSupabaseUrl(), getSupabaseServiceKey(), {
    auth: { persistSession: false },
  });
}
