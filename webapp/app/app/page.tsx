"use client";

import {
  demoBudget,
  demoWeeklySpending,
  demoCategorySpending,
  demoTopStores,
  demoPrediction,
} from "@/lib/demo-data";
import SpendingChart from "@/components/spending-chart";
import CategoryChart from "@/components/category-chart";

export default function DashboardPage() {
  const weekSpending = 247.5;
  const budget = demoBudget.weekly_budget;
  const progressPct = Math.round((weekSpending / budget) * 100);
  const remaining = budget - weekSpending;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-gray-600">Welcome back!</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-sm font-medium text-gray-500">This Week&apos;s Spending</h3>
          <p className="mt-2 text-2xl font-bold text-gray-900">${weekSpending.toFixed(2)}</p>
          <p className="text-sm text-gray-600">of ${budget} budget</p>
          <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all"
              style={{ width: `${Math.min(progressPct, 100)}%` }}
            />
          </div>
          <p className="mt-1 text-xs text-gray-500">{progressPct}% used</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-sm font-medium text-gray-500">Budget Status</h3>
          <span className="mt-2 inline-block px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
            Under Budget
          </span>
          <p className="mt-3 text-lg font-semibold text-gray-900">${remaining.toFixed(2)} remaining</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-sm font-medium text-gray-500">AI Forecast</h3>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            Next Week: ${demoPrediction.predicted_total}
          </p>
          <p className="text-sm text-gray-600">
            ±${Math.round((demoPrediction.confidence_upper - demoPrediction.confidence_lower) / 2)}
          </p>
          <span className="mt-2 inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-sm font-medium rounded-full">
            Near Budget
          </span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Weekly Spending</h3>
          <SpendingChart data={demoWeeklySpending} />
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Spending by Category</h3>
          <CategoryChart data={demoCategorySpending} />
        </div>
      </div>

      {/* Top Stores */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Top Stores</h3>
        <div className="space-y-4">
          {demoTopStores.map(({ store, total }) => {
            const maxTotal = Math.max(...demoTopStores.map((s) => s.total));
            const pct = (total / maxTotal) * 100;
            return (
              <div key={store} className="flex items-center gap-4">
                <span className="w-32 text-sm font-medium text-gray-700 truncate">{store}</span>
                <div className="flex-1 h-6 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-green-500 rounded-lg transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-20 text-sm font-semibold text-gray-900 text-right">
                  ${total.toFixed(2)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
