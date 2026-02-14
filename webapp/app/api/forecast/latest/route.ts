import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * GET /api/forecast/latest
 * Returns the latest forecast prediction for the current user.
 * In demo mode (no Supabase): returns mock prediction.
 * With Supabase: fetches latest row from model_predictions.
 */
export async function GET() {
  try {
    const supabase = await createClient();

    // Demo mode: no Supabase or placeholder URL
    if (
      !supabase ||
      process.env.NEXT_PUBLIC_SUPABASE_URL === "your-supabase-url"
    ) {
      const mockPrediction = {
        horizon: "week",
        predicted_total: 289,
        confidence_lower: 254,
        confidence_upper: 324,
        model_version: "v1-demo",
      };
      return NextResponse.json(mockPrediction);
    }

    // Get authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Fetch latest prediction for user
    const { data: prediction, error } = await supabase
      .from("model_predictions")
      .select("horizon, predicted_total, confidence_lower, confidence_upper, model_version, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (error || !prediction) {
      // No prediction yet — return demo-style default
      const defaultPrediction = {
        horizon: "week",
        predicted_total: 289,
        confidence_lower: 254,
        confidence_upper: 324,
        model_version: "v1-demo",
      };
      return NextResponse.json(defaultPrediction);
    }

    return NextResponse.json({
      horizon: prediction.horizon,
      predicted_total: prediction.predicted_total,
      confidence_lower: prediction.confidence_lower,
      confidence_upper: prediction.confidence_upper,
      model_version: prediction.model_version,
      created_at: prediction.created_at,
    });
  } catch (err) {
    console.error("Forecast latest error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
