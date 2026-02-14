"use client";

import { useState } from "react";
import { CURRENCIES } from "@/lib/demo-data";

export default function BudgetPage() {
  const [weeklyBudget, setWeeklyBudget] = useState(350);
  const [currency, setCurrency] = useState("USD");
  const [savedBudget, setSavedBudget] = useState(350);
  const [savedCurrency, setSavedCurrency] = useState("USD");

  const handleSave = () => {
    setSavedBudget(weeklyBudget);
    setSavedCurrency(currency);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Budget Settings</h1>
        <p className="mt-1 text-gray-600">Manage your weekly grocery budget</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-lg">
        <h2 className="font-semibold text-gray-900 mb-4">Set Budget</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Weekly budget</label>
            <input
              type="number"
              min="0"
              step="1"
              value={weeklyBudget}
              onChange={(e) => setWeeklyBudget(parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition-colors"
          >
            Save Budget
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-lg">
        <h2 className="font-semibold text-gray-900 mb-2">Current Budget</h2>
        <p className="text-3xl font-bold text-gray-900">
          {savedCurrency} {savedBudget.toLocaleString()}
        </p>
        <p className="text-sm text-gray-500 mt-1">per week</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 max-w-2xl">
        <p className="text-sm text-blue-800">
          Your budget is used to calculate spending alerts and forecast comparisons.
        </p>
      </div>
    </div>
  );
}
