// ============================================================
// Demo data — used when Supabase is not configured (demo mode)
// ============================================================

export const DEMO_MODE =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL === "your-supabase-url";

// ---------- Shared types ----------
export interface Transaction {
  id: string;
  txn_date: string;
  store: string;
  category: string;
  total: number;
  payment: string;
}

export interface Budget {
  weekly_budget: number;
  currency: string;
}

export interface Prediction {
  horizon: string;
  predicted_total: number;
  confidence_lower: number;
  confidence_upper: number;
  model_version: string;
}

// ---------- Constants ----------
export const CATEGORIES = [
  "Food and beverages",
  "Health and beauty",
  "Home and lifestyle",
  "Electronic accessories",
  "Fashion accessories",
  "Sports and travel",
];

export const STORES = [
  "Walmart",
  "Target",
  "Whole Foods",
  "Costco",
  "Trader Joe's",
  "CVS",
  "Kroger",
];

export const PAYMENT_METHODS = ["Cash", "Credit card", "Ewallet"];

export const CURRENCIES = ["USD", "EUR", "GBP", "CAD", "AUD"];

// ---------- Demo transactions ----------
export const demoTransactions: Transaction[] = [
  { id: "1", txn_date: "2026-02-12", store: "Walmart", category: "Food and beverages", total: 67.5, payment: "Credit card" },
  { id: "2", txn_date: "2026-02-11", store: "Target", category: "Home and lifestyle", total: 43.2, payment: "Ewallet" },
  { id: "3", txn_date: "2026-02-10", store: "Whole Foods", category: "Food and beverages", total: 89.15, payment: "Cash" },
  { id: "4", txn_date: "2026-02-09", store: "CVS", category: "Health and beauty", total: 24.8, payment: "Credit card" },
  { id: "5", txn_date: "2026-02-08", store: "Costco", category: "Food and beverages", total: 156.3, payment: "Ewallet" },
  { id: "6", txn_date: "2026-02-07", store: "Walmart", category: "Electronic accessories", total: 32.99, payment: "Cash" },
  { id: "7", txn_date: "2026-02-05", store: "Trader Joe's", category: "Food and beverages", total: 78.4, payment: "Credit card" },
  { id: "8", txn_date: "2026-02-04", store: "Target", category: "Fashion accessories", total: 54.6, payment: "Ewallet" },
  { id: "9", txn_date: "2026-02-03", store: "Kroger", category: "Food and beverages", total: 112.75, payment: "Cash" },
  { id: "10", txn_date: "2026-02-01", store: "Walmart", category: "Sports and travel", total: 45.9, payment: "Credit card" },
  { id: "11", txn_date: "2026-01-30", store: "Whole Foods", category: "Food and beverages", total: 92.3, payment: "Ewallet" },
  { id: "12", txn_date: "2026-01-28", store: "CVS", category: "Health and beauty", total: 36.5, payment: "Cash" },
];

// ---------- Demo budget ----------
export const demoBudget: Budget = {
  weekly_budget: 350,
  currency: "USD",
};

// ---------- Chart data ----------
export const demoWeeklySpending = [
  { week: "Jan 6", spending: 180, budget: 350 },
  { week: "Jan 13", spending: 245, budget: 350 },
  { week: "Jan 20", spending: 312, budget: 350 },
  { week: "Jan 27", spending: 198, budget: 350 },
  { week: "Feb 3", spending: 367, budget: 350 },
  { week: "Feb 10", spending: 289, budget: 350 },
  { week: "Feb 17", spending: 334, budget: 350 },
  { week: "Feb 24", spending: 247, budget: 350 },
];

export const demoCategorySpending = [
  { name: "Food & Beverages", value: 596.4, color: "#22c55e" },
  { name: "Health & Beauty", value: 61.3, color: "#3b82f6" },
  { name: "Home & Lifestyle", value: 43.2, color: "#f97316" },
  { name: "Electronics", value: 32.99, color: "#a855f7" },
  { name: "Fashion", value: 54.6, color: "#ec4899" },
  { name: "Sports & Travel", value: 45.9, color: "#14b8a6" },
];

export const demoTopStores = [
  { store: "Whole Foods", total: 181.45 },
  { store: "Costco", total: 156.3 },
  { store: "Walmart", total: 146.39 },
  { store: "Target", total: 97.8 },
  { store: "Trader Joe's", total: 78.4 },
];

// ---------- Demo forecast ----------
export const demoPrediction: Prediction = {
  horizon: "week",
  predicted_total: 289,
  confidence_lower: 254,
  confidence_upper: 324,
  model_version: "v1",
};

// ---------- Recommendation data (simulates Instacart co-occurrence) ----------
export const demoRecommendations: Record<
  string,
  { name: string; confidence: number; count: number }[]
> = {
  bananas: [
    { name: "Strawberries", confidence: 0.78, count: 2341 },
    { name: "Organic Whole Milk", confidence: 0.72, count: 2108 },
    { name: "Baby Spinach", confidence: 0.65, count: 1892 },
    { name: "Avocado", confidence: 0.61, count: 1654 },
    { name: "Greek Yogurt", confidence: 0.58, count: 1423 },
    { name: "Blueberries", confidence: 0.54, count: 1201 },
    { name: "Almond Milk", confidence: 0.51, count: 1098 },
    { name: "Honey", confidence: 0.47, count: 987 },
    { name: "Granola", confidence: 0.44, count: 876 },
    { name: "Peanut Butter", confidence: 0.41, count: 765 },
  ],
  "whole milk": [
    { name: "Bananas", confidence: 0.75, count: 2456 },
    { name: "Bread", confidence: 0.71, count: 2234 },
    { name: "Eggs", confidence: 0.68, count: 2109 },
    { name: "Butter", confidence: 0.64, count: 1876 },
    { name: "Cereal", confidence: 0.59, count: 1654 },
    { name: "Sugar", confidence: 0.55, count: 1432 },
    { name: "Coffee", confidence: 0.52, count: 1298 },
    { name: "Cheese", confidence: 0.48, count: 1123 },
    { name: "Yogurt", confidence: 0.45, count: 987 },
    { name: "Orange Juice", confidence: 0.42, count: 876 },
  ],
  bread: [
    { name: "Butter", confidence: 0.82, count: 3102 },
    { name: "Eggs", confidence: 0.76, count: 2876 },
    { name: "Whole Milk", confidence: 0.71, count: 2543 },
    { name: "Cheese", confidence: 0.65, count: 2198 },
    { name: "Ham", confidence: 0.61, count: 1876 },
    { name: "Tomatoes", confidence: 0.57, count: 1654 },
    { name: "Lettuce", confidence: 0.53, count: 1432 },
    { name: "Mayonnaise", confidence: 0.49, count: 1234 },
    { name: "Mustard", confidence: 0.45, count: 1098 },
    { name: "Avocado", confidence: 0.42, count: 965 },
  ],
  "organic eggs": [
    { name: "Bread", confidence: 0.79, count: 2987 },
    { name: "Butter", confidence: 0.74, count: 2765 },
    { name: "Whole Milk", confidence: 0.7, count: 2543 },
    { name: "Cheese", confidence: 0.66, count: 2234 },
    { name: "Bacon", confidence: 0.62, count: 1987 },
    { name: "Orange Juice", confidence: 0.57, count: 1654 },
    { name: "Tomatoes", confidence: 0.53, count: 1432 },
    { name: "Onions", confidence: 0.49, count: 1234 },
    { name: "Bell Peppers", confidence: 0.45, count: 1098 },
    { name: "Mushrooms", confidence: 0.42, count: 976 },
  ],
  "chicken breast": [
    { name: "Broccoli", confidence: 0.74, count: 2345 },
    { name: "Rice", confidence: 0.71, count: 2198 },
    { name: "Garlic", confidence: 0.67, count: 1987 },
    { name: "Olive Oil", confidence: 0.63, count: 1765 },
    { name: "Onions", confidence: 0.59, count: 1543 },
    { name: "Bell Peppers", confidence: 0.55, count: 1321 },
    { name: "Lemon", confidence: 0.51, count: 1198 },
    { name: "Soy Sauce", confidence: 0.47, count: 1032 },
    { name: "Pasta", confidence: 0.44, count: 976 },
    { name: "Tomato Sauce", confidence: 0.41, count: 854 },
  ],
};

export const popularItems = [
  "Bananas",
  "Whole Milk",
  "Organic Eggs",
  "Bread",
  "Chicken Breast",
  "Avocado",
  "Strawberries",
  "Greek Yogurt",
  "Baby Spinach",
  "Almond Butter",
  "Potato Chips",
  "Pasta",
  "Cheddar Cheese",
  "Tomatoes",
  "Rice",
];
