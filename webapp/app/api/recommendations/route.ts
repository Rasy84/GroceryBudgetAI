import { NextRequest, NextResponse } from "next/server";
import { demoRecommendations, popularItems } from "@/lib/demo-data";

/**
 * GET /api/recommendations?item=...
 * Returns product recommendations for a given item.
 * Looks up item (lowercase) in demoRecommendations.
 * If found: returns { item, recommendations }.
 * If not found: returns { item, recommendations: [], popular: popularItems }.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const item = searchParams.get("item")?.trim() ?? "";

    const itemLower = item.toLowerCase();

    const recommendations = demoRecommendations[itemLower];

    if (recommendations) {
      return NextResponse.json({
        item: item || itemLower,
        recommendations,
      });
    }

    return NextResponse.json({
      item: item || itemLower,
      recommendations: [],
      popular: popularItems,
    });
  } catch (err) {
    console.error("Recommendations API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
