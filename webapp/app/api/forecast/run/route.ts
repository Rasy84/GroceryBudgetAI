import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * POST /api/forecast/run
 * Runs the spending forecast model and returns prediction.
 * In demo mode (no Supabase): returns mock prediction.
 * With Supabase: computes from user transactions, stores in model_predictions.
 */
export async function POST() {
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

    // Fetch user's transactions
    const { data: transactions, error: txnError } = await supabase
      .from("transactions")
      .select("txn_date, total")
      .eq("user_id", user.id)
      .order("txn_date", { ascending: false });

    if (txnError) {
      console.error("Forecast run: transaction fetch error", txnError);
      return NextResponse.json(
        { error: "Failed to fetch transactions" },
        { status: 500 }
      );
    }

    // Compute simple average weekly spend
    let predictedTotal = 289; // default if no data
    if (transactions && transactions.length > 0) {
      const totalSpend = transactions.reduce((sum, t) => sum + (t.total ?? 0), 0);
      const daysSpan = transactions.length > 1
        ? Math.max(
            1,
            (new Date(transactions[0].txn_date).getTime() -
              new Date(transactions[transactions.length - 1].txn_date).getTime()) /
              (1000 * 60 * 60 * 24)
          )
        : 1;
      const weeklyAvg = (totalSpend / Math.max(1, daysSpan / 7));
      predictedTotal = Math.round(weeklyAvg * 10) / 10;
    }

    // Add noise for confidence band (±15% heuristic)
    const margin = Math.max(20, predictedTotal * 0.15);
    const confidenceLower = Math.round(predictedTotal - margin);
    const confidenceUpper = Math.round(predictedTotal + margin);

    const prediction = {
      horizon: "week",
      predicted_total: Math.round(predictedTotal),
      confidence_lower: confidenceLower,
      confidence_upper: confidenceUpper,
      model_version: "v1",
    };

    // Store in model_predictions table
    const { error: insertError } = await supabase.from("model_predictions").insert({
      user_id: user.id,
      horizon: prediction.horizon,
      predicted_total: prediction.predicted_total,
      confidence_lower: prediction.confidence_lower,
      confidence_upper: prediction.confidence_upper,
      model_version: prediction.model_version,
    });

    if (insertError) {
      console.error("Forecast run: insert error", insertError);
      // Still return prediction even if insert failed
    }

    return NextResponse.json(prediction);
  } catch (err) {
    console.error("Forecast run error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
