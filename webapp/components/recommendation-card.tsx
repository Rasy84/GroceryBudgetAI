"use client";

interface RecommendationCardProps {
  name: string;
  confidence: number;
  count: number;
}

export default function RecommendationCard({
  name,
  confidence,
  count,
}: RecommendationCardProps) {
  const confidencePercent = Math.round(confidence * 100);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <h4 className="font-semibold text-gray-900">{name}</h4>
      <p className="text-sm text-gray-600 mt-1">
        Confidence: {confidencePercent}%
      </p>
      <div className="mt-2 w-full bg-gray-100 rounded-full h-2 overflow-hidden">
        <div
          className="bg-green-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${confidencePercent}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-2">
        Bought together {count.toLocaleString()} times
      </p>
    </div>
  );
}
