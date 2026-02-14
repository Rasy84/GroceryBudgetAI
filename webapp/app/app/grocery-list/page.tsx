"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Trash2,
  Check,
  ShoppingCart,
  Calculator,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  X,
} from "lucide-react";
import { demoBudget, demoTransactions } from "@/lib/demo-data";

// ---------- Types ----------
interface GroceryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  estimatedPrice: number;
  purchased: boolean;
}

// ---------- AI price suggestions (simulates smart pricing) ----------
const AI_PRICE_SUGGESTIONS: Record<string, { price: number; unit: string }> = {
  bananas: { price: 0.59, unit: "lb" },
  apples: { price: 1.99, unit: "lb" },
  milk: { price: 3.49, unit: "gal" },
  "whole milk": { price: 3.49, unit: "gal" },
  bread: { price: 2.99, unit: "loaf" },
  eggs: { price: 3.99, unit: "dozen" },
  "organic eggs": { price: 5.49, unit: "dozen" },
  chicken: { price: 4.99, unit: "lb" },
  "chicken breast": { price: 5.49, unit: "lb" },
  rice: { price: 4.99, unit: "bag" },
  pasta: { price: 1.79, unit: "box" },
  butter: { price: 4.29, unit: "stick" },
  cheese: { price: 3.99, unit: "block" },
  "cheddar cheese": { price: 4.49, unit: "block" },
  yogurt: { price: 1.29, unit: "cup" },
  "greek yogurt": { price: 1.49, unit: "cup" },
  tomatoes: { price: 2.49, unit: "lb" },
  onions: { price: 1.29, unit: "lb" },
  potatoes: { price: 3.49, unit: "bag" },
  "potato chips": { price: 3.99, unit: "bag" },
  broccoli: { price: 2.29, unit: "bunch" },
  spinach: { price: 3.49, unit: "bag" },
  "baby spinach": { price: 3.99, unit: "bag" },
  avocado: { price: 1.49, unit: "each" },
  strawberries: { price: 3.99, unit: "pack" },
  blueberries: { price: 4.49, unit: "pack" },
  "orange juice": { price: 3.99, unit: "carton" },
  coffee: { price: 8.99, unit: "bag" },
  cereal: { price: 4.49, unit: "box" },
  "peanut butter": { price: 3.99, unit: "jar" },
  "almond butter": { price: 7.99, unit: "jar" },
  "olive oil": { price: 6.99, unit: "bottle" },
  "soy sauce": { price: 2.99, unit: "bottle" },
  garlic: { price: 0.79, unit: "head" },
  lemon: { price: 0.69, unit: "each" },
  sugar: { price: 3.49, unit: "bag" },
  flour: { price: 2.99, unit: "bag" },
  bacon: { price: 5.99, unit: "pack" },
  ham: { price: 4.99, unit: "lb" },
  lettuce: { price: 1.99, unit: "head" },
  "bell peppers": { price: 1.29, unit: "each" },
  mushrooms: { price: 2.99, unit: "pack" },
  "tomato sauce": { price: 1.99, unit: "can" },
};

// ---------- Starter demo items ----------
const INITIAL_ITEMS: GroceryItem[] = [
  { id: "g1", name: "Bananas", quantity: 2, unit: "lb", estimatedPrice: 0.59, purchased: false },
  { id: "g2", name: "Whole Milk", quantity: 1, unit: "gal", estimatedPrice: 3.49, purchased: false },
  { id: "g3", name: "Bread", quantity: 1, unit: "loaf", estimatedPrice: 2.99, purchased: false },
  { id: "g4", name: "Eggs", quantity: 1, unit: "dozen", estimatedPrice: 3.99, purchased: false },
  { id: "g5", name: "Chicken Breast", quantity: 2, unit: "lb", estimatedPrice: 5.49, purchased: true },
  { id: "g6", name: "Rice", quantity: 1, unit: "bag", estimatedPrice: 4.99, purchased: true },
];

// ---------- Component ----------
export default function GroceryListPage() {
  const [items, setItems] = useState<GroceryItem[]>(INITIAL_ITEMS);
  const [newName, setNewName] = useState("");
  const [newQty, setNewQty] = useState(1);
  const [newUnit, setNewUnit] = useState("each");
  const [newPrice, setNewPrice] = useState<number | "">("");
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [showCompleted, setShowCompleted] = useState(true);

  // Budget data
  const weeklyBudget = demoBudget.weekly_budget;
  const currency = demoBudget.currency;

  // Calculate already-spent this week from demo transactions
  const alreadySpent = useMemo(() => {
    const now = new Date("2026-02-14");
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay()); // Start of week (Sunday)
    return demoTransactions
      .filter((t) => new Date(t.txn_date) >= weekStart)
      .reduce((sum, t) => sum + t.total, 0);
  }, []);

  // AI Calculator — computed totals
  const listTotal = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity * item.estimatedPrice, 0),
    [items]
  );
  const purchasedTotal = useMemo(
    () => items.filter((i) => i.purchased).reduce((sum, i) => sum + i.quantity * i.estimatedPrice, 0),
    [items]
  );
  const unpurchasedTotal = listTotal - purchasedTotal;
  const totalSpent = alreadySpent + purchasedTotal;
  const remainingBudget = weeklyBudget - totalSpent;
  const projectedRemaining = weeklyBudget - totalSpent - unpurchasedTotal;

  // Budget status
  const getBudgetStatus = () => {
    if (projectedRemaining < 0)
      return { label: "Over Budget", color: "text-red-600", bg: "bg-red-50", border: "border-red-200", icon: TrendingUp };
    if (projectedRemaining < weeklyBudget * 0.15)
      return { label: "Near Limit", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", icon: AlertTriangle };
    return { label: "On Track", color: "text-green-600", bg: "bg-green-50", border: "border-green-200", icon: TrendingDown };
  };
  const budgetStatus = getBudgetStatus();
  const BudgetIcon = budgetStatus.icon;

  // AI price lookup
  const handleNameChange = (name: string) => {
    setNewName(name);
    const key = name.toLowerCase().trim();
    const suggestion = AI_PRICE_SUGGESTIONS[key];
    if (suggestion) {
      setAiSuggestion(`AI suggests: $${suggestion.price.toFixed(2)} / ${suggestion.unit}`);
      if (newPrice === "" || newPrice === 0) {
        setNewPrice(suggestion.price);
        setNewUnit(suggestion.unit);
      }
    } else {
      setAiSuggestion(null);
    }
  };

  // Add item
  const handleAdd = () => {
    if (!newName.trim() || !newPrice) return;
    const item: GroceryItem = {
      id: crypto.randomUUID(),
      name: newName.trim(),
      quantity: newQty,
      unit: newUnit,
      estimatedPrice: Number(newPrice),
      purchased: false,
    };
    setItems((prev) => [...prev, item]);
    setNewName("");
    setNewQty(1);
    setNewUnit("each");
    setNewPrice("");
    setAiSuggestion(null);
  };

  // Toggle purchased
  const togglePurchased = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, purchased: !item.purchased } : item))
    );
  };

  // Delete item
  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Update quantity inline
  const updateQuantity = (id: string, qty: number) => {
    if (qty < 1) return;
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const pendingItems = items.filter((i) => !i.purchased);
  const completedItems = items.filter((i) => i.purchased);

  const formatCurrency = (amount: number) =>
    `$${Math.abs(amount).toFixed(2)}`;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <ShoppingCart className="w-7 h-7 text-green-500" />
          Grocery List
        </h1>
        <p className="text-gray-500 mt-1">
          Add items, let the AI calculator estimate your total, and track your remaining budget.
        </p>
      </div>

      {/* ============ AI BUDGET CALCULATOR ============ */}
      <div className={`rounded-2xl border-2 ${budgetStatus.border} ${budgetStatus.bg} p-6`}>
        <div className="flex items-center gap-2 mb-4">
          <Calculator className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold text-gray-900">AI Budget Calculator</h2>
          <span className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${budgetStatus.bg} ${budgetStatus.color} border ${budgetStatus.border}`}>
            <BudgetIcon className="w-4 h-4" />
            {budgetStatus.label}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Weekly Budget */}
          <div className="bg-white/80 rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Weekly Budget</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(weeklyBudget)}</p>
          </div>

          {/* Already Spent */}
          <div className="bg-white/80 rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Already Spent</p>
            <p className="text-2xl font-bold text-orange-600 mt-1">{formatCurrency(totalSpent)}</p>
            <p className="text-xs text-gray-400 mt-0.5">
              Transactions + purchased items
            </p>
          </div>

          {/* This List Total */}
          <div className="bg-white/80 rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Grocery List Total</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{formatCurrency(listTotal)}</p>
            <p className="text-xs text-gray-400 mt-0.5">
              {items.length} item{items.length !== 1 ? "s" : ""} ({pendingItems.length} pending)
            </p>
          </div>

          {/* Remaining Balance */}
          <div className="bg-white/80 rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Remaining After List</p>
            <p className={`text-2xl font-bold mt-1 ${projectedRemaining >= 0 ? "text-green-600" : "text-red-600"}`}>
              {projectedRemaining < 0 ? "-" : ""}
              {formatCurrency(projectedRemaining)}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              {projectedRemaining >= 0 ? "left to spend this week" : "over your weekly budget"}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Budget usage</span>
            <span>{Math.min(100, Math.round(((totalSpent + unpurchasedTotal) / weeklyBudget) * 100))}%</span>
          </div>
          <div className="w-full bg-white/60 rounded-full h-3 overflow-hidden">
            {/* Already spent portion */}
            <div className="h-full flex">
              <div
                className="bg-orange-400 h-full transition-all duration-500"
                style={{ width: `${Math.min(100, (totalSpent / weeklyBudget) * 100)}%` }}
              />
              <div
                className="bg-blue-400 h-full transition-all duration-500"
                style={{ width: `${Math.min(100 - (totalSpent / weeklyBudget) * 100, (unpurchasedTotal / weeklyBudget) * 100)}%` }}
              />
            </div>
          </div>
          <div className="flex gap-4 mt-1.5 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-orange-400 inline-block" /> Spent
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" /> Pending items
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-gray-200 inline-block" /> Remaining
            </span>
          </div>
        </div>
      </div>

      {/* ============ ADD ITEM FORM ============ */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5 text-green-500" />
          Add Item to List
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          {/* Item Name */}
          <div className="sm:col-span-4">
            <label className="block text-xs font-medium text-gray-500 mb-1">Item Name</label>
            <input
              type="text"
              placeholder="e.g. Bananas, Milk, Eggs..."
              value={newName}
              onChange={(e) => handleNameChange(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
            />
            {aiSuggestion && (
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {aiSuggestion}
              </p>
            )}
          </div>

          {/* Quantity */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">Qty</label>
            <input
              type="number"
              min={1}
              value={newQty}
              onChange={(e) => setNewQty(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
            />
          </div>

          {/* Unit */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">Unit</label>
            <select
              value={newUnit}
              onChange={(e) => setNewUnit(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none bg-white"
            >
              {["each", "lb", "oz", "gal", "dozen", "pack", "bag", "box", "loaf", "bunch", "can", "bottle", "jar", "cup", "carton", "stick", "head", "block"].map(
                (u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                )
              )}
            </select>
          </div>

          {/* Price */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">Est. Price</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
              <input
                type="number"
                step="0.01"
                min={0}
                placeholder="0.00"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value === "" ? "" : parseFloat(e.target.value))}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                className="w-full rounded-lg border border-gray-200 pl-7 pr-3 py-2.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
              />
            </div>
          </div>

          {/* Add Button */}
          <div className="sm:col-span-2">
            <button
              onClick={handleAdd}
              disabled={!newName.trim() || !newPrice}
              className="w-full bg-green-500 text-white px-4 py-2.5 rounded-lg hover:bg-green-600 transition font-medium text-sm disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
        </div>
      </div>

      {/* ============ GROCERY LIST ============ */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Pending Items */}
        <div className="p-6 pb-3">
          <h3 className="font-semibold text-gray-900 flex items-center justify-between">
            <span>Shopping List ({pendingItems.length} item{pendingItems.length !== 1 ? "s" : ""})</span>
            <span className="text-sm font-normal text-gray-400">
              Subtotal: <span className="text-blue-600 font-semibold">{formatCurrency(unpurchasedTotal)}</span>
            </span>
          </h3>
        </div>

        {pendingItems.length === 0 ? (
          <div className="px-6 pb-6 text-center text-gray-400 py-8">
            <ShoppingCart className="w-10 h-10 mx-auto mb-2 text-gray-300" />
            <p>No pending items. Add items above to get started!</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {pendingItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition group"
              >
                {/* Check button */}
                <button
                  onClick={() => togglePurchased(item.id)}
                  className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-green-500 hover:bg-green-50 transition shrink-0"
                >
                  <Check className="w-3.5 h-3.5 text-transparent group-hover:text-green-500" />
                </button>

                {/* Item info */}
                <div className="flex-1 min-w-0">
                  <span className="font-medium text-gray-900">{item.name}</span>
                </div>

                {/* Qty control */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-6 h-6 rounded-md bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="text-sm text-gray-600 w-12 text-center">
                    {item.quantity} {item.unit}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-6 h-6 rounded-md bg-gray-100 text-gray-500 hover:bg-gray-200 flex items-center justify-center text-sm font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Price */}
                <span className="text-sm font-semibold text-gray-900 w-20 text-right">
                  {formatCurrency(item.quantity * item.estimatedPrice)}
                </span>

                {/* Delete */}
                <button
                  onClick={() => deleteItem(item.id)}
                  className="text-gray-300 hover:text-red-500 transition shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Completed / Purchased Items */}
        {completedItems.length > 0 && (
          <>
            <div className="px-6 pt-4 pb-2 border-t border-gray-100">
              <button
                onClick={() => setShowCompleted(!showCompleted)}
                className="text-sm font-medium text-gray-500 hover:text-gray-700 transition flex items-center gap-1"
              >
                <Check className="w-4 h-4 text-green-500" />
                Purchased ({completedItems.length})
                <span className="text-green-600 font-semibold ml-1">{formatCurrency(purchasedTotal)}</span>
                <span className="ml-1 text-xs">{showCompleted ? "▼" : "▶"}</span>
              </button>
            </div>

            {showCompleted && (
              <ul className="divide-y divide-gray-50 opacity-60">
                {completedItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 px-6 py-3 hover:bg-gray-50 transition group"
                  >
                    {/* Checked */}
                    <button
                      onClick={() => togglePurchased(item.id)}
                      className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shrink-0"
                    >
                      <Check className="w-3.5 h-3.5 text-white" />
                    </button>

                    {/* Item info (strikethrough) */}
                    <div className="flex-1 min-w-0">
                      <span className="font-medium text-gray-500 line-through">{item.name}</span>
                    </div>

                    {/* Qty */}
                    <span className="text-sm text-gray-400 w-12 text-center">
                      {item.quantity} {item.unit}
                    </span>

                    {/* Price */}
                    <span className="text-sm font-semibold text-gray-400 line-through w-20 text-right">
                      {formatCurrency(item.quantity * item.estimatedPrice)}
                    </span>

                    {/* Delete */}
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="text-gray-300 hover:text-red-500 transition shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      {/* ============ AFTER-SHOPPING SUMMARY ============ */}
      {completedItems.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-green-500" />
            After-Shopping Summary
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-green-50 border border-green-100 p-4 text-center">
              <p className="text-xs font-medium text-green-700 uppercase tracking-wide">Groceries Purchased</p>
              <p className="text-3xl font-bold text-green-700 mt-1">{formatCurrency(purchasedTotal)}</p>
              <p className="text-xs text-green-600 mt-1">{completedItems.length} item{completedItems.length !== 1 ? "s" : ""} checked off</p>
            </div>
            <div className="rounded-xl bg-gray-50 border border-gray-100 p-4 text-center">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total Spent This Week</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{formatCurrency(totalSpent)}</p>
              <p className="text-xs text-gray-400 mt-1">
                {formatCurrency(alreadySpent)} prior + {formatCurrency(purchasedTotal)} today
              </p>
            </div>
            <div className={`rounded-xl p-4 text-center ${remainingBudget >= 0 ? "bg-blue-50 border border-blue-100" : "bg-red-50 border border-red-100"}`}>
              <p className={`text-xs font-medium uppercase tracking-wide ${remainingBudget >= 0 ? "text-blue-700" : "text-red-700"}`}>
                Remaining Balance
              </p>
              <p className={`text-3xl font-bold mt-1 ${remainingBudget >= 0 ? "text-blue-700" : "text-red-700"}`}>
                {remainingBudget < 0 ? "-" : ""}
                {formatCurrency(remainingBudget)}
              </p>
              <p className={`text-xs mt-1 ${remainingBudget >= 0 ? "text-blue-600" : "text-red-600"}`}>
                {remainingBudget >= 0
                  ? `You can still spend ${formatCurrency(remainingBudget)} this week`
                  : `You are ${formatCurrency(remainingBudget)} over budget`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ============ AI TIPS ============ */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100 p-5">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-semibold text-green-800 text-sm">AI Budget Tips</h4>
            <ul className="mt-2 space-y-1 text-sm text-green-700">
              {projectedRemaining < 0 && (
                <li>
                  Consider removing {formatCurrency(Math.abs(projectedRemaining))} worth of items to stay within budget.
                </li>
              )}
              {projectedRemaining >= 0 && projectedRemaining < weeklyBudget * 0.1 && (
                <li>
                  You are very close to your limit. Consider prioritizing essential items only.
                </li>
              )}
              <li>
                Type an item name and the AI will suggest an estimated price automatically.
              </li>
              <li>
                Check off items as you shop to track your actual grocery spending in real time.
              </li>
              <li>
                Prices are estimates based on average US grocery prices. Your actual total may vary.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
