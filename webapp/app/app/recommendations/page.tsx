"use client";

import { useState } from "react";
import {
  demoRecommendations,
  popularItems,
} from "@/lib/demo-data";
import RecommendationCard from "@/components/recommendation-card";

export default function RecommendationsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<{ name: string; confidence: number; count: number }[]>([]);
  const [searched, setSearched] = useState(false);
  const [noMatch, setNoMatch] = useState(false);

  const runSearch = () => {
    setSearched(true);
    const key = searchTerm.toLowerCase().trim();
    const recs = demoRecommendations[key];
    if (recs) {
      setResults(recs);
      setNoMatch(false);
    } else {
      setResults([]);
      setNoMatch(true);
    }
  };

  const handleChipClick = (item: string) => {
    setSearchTerm(item);
    setSearched(true);
    const key = item.toLowerCase().trim();
    const recs = demoRecommendations[key];
    if (recs) {
      setResults(recs);
      setNoMatch(false);
    } else {
      setResults([]);
      setNoMatch(true);
    }
  };

  const fallbackResults = noMatch
    ? popularItems.slice(0, 5).flatMap((item) => {
        const key = item.toLowerCase().replace(/\s+/g, " ");
        const recs = demoRecommendations[key];
        return recs ? recs.slice(0, 3) : [];
      }).slice(0, 6)
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Smart Recommendations</h1>
        <p className="mt-1 text-gray-600">
          Find items frequently bought together based on market basket data
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for an item (e.g. bananas, bread)"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
        />
        <button
          onClick={runSearch}
          className="px-6 py-2 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition-colors"
        >
          Find Recommendations
        </button>
      </div>

      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Quick pick:</p>
        <div className="flex flex-wrap gap-2">
          {popularItems.slice(0, 5).map((item) => (
            <button
              key={item}
              onClick={() => handleChipClick(item)}
              className="px-4 py-2 bg-gray-100 hover:bg-green-50 text-gray-700 hover:text-green-700 rounded-full text-sm font-medium transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {searched && (
        <div className="space-y-4">
          <h2 className="font-semibold text-gray-900">
            {noMatch ? "No exact match — try these popular items:" : "Results"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(noMatch ? fallbackResults : results).map((r, i) => (
              <RecommendationCard key={`${r.name}-${i}`} name={r.name} confidence={r.confidence} count={r.count} />
            ))}
          </div>
          {noMatch && results.length === 0 && fallbackResults.length === 0 && (
            <p className="text-gray-500">Try searching for bananas, whole milk, bread, organic eggs, or chicken breast.</p>
          )}
        </div>
      )}

      <div>
        <h3 className="font-semibold text-gray-900 mb-2">Popular Items</h3>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {popularItems.map((item) => (
            <span
              key={item}
              className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm whitespace-nowrap"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
        <p className="text-sm text-blue-800">
          <strong>Disclaimer:</strong> Recommendation data is derived from Instacart market basket analysis. Results reflect co-purchase patterns in the US market and may not apply to all regions or stores.
        </p>
      </div>
    </div>
  );
}
