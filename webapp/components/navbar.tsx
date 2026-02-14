"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-gray-900"
          >
            <ShoppingCart className="w-6 h-6 text-green-500" />
            <span>
              GroceryBudget<span className="text-green-500">AI</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/#features"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Features
            </Link>
            <Link
              href="/about-data"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              About Data
            </Link>
            <Link
              href="/responsible-ai"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Responsible AI
            </Link>
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-green-500 px-4 py-2 text-sm font-medium text-white hover:bg-green-600 transition-colors"
            >
              Sign Up
            </Link>
          </div>
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold text-gray-900"
            >
              <ShoppingCart className="w-5 h-5 text-green-500" />
              <span className="text-sm">GroceryBudgetAI</span>
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-green-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-600 transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
