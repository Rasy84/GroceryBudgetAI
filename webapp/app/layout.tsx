import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GroceryBudgetAI — Smart Grocery Budget Planner",
  description:
    "Track spending, forecast your grocery budget, and discover items frequently bought together — powered by machine learning.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-gray-900">{children}</body>
    </html>
  );
}
