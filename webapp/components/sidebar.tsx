"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShoppingCart,
  LayoutDashboard,
  Receipt,
  Wallet,
  Lightbulb,
  ClipboardList,
  LogOut,
} from "lucide-react";

const navItems = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/grocery-list", label: "Grocery List", icon: ClipboardList },
  { href: "/app/transactions", label: "Transactions", icon: Receipt },
  { href: "/app/budget", label: "Budget", icon: Wallet },
  { href: "/app/recommendations", label: "Recommendations", icon: Lightbulb },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-800 text-white flex flex-col">
      <div className="p-6">
        <Link href="/app" className="flex items-center gap-2 font-semibold text-lg">
          <ShoppingCart className="w-6 h-6 text-green-500" />
          <span>
            GroceryBudget<span className="text-green-400">AI</span>
          </span>
        </Link>
      </div>
      <nav className="flex flex-col gap-1 mt-8 px-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-green-500/20 text-green-400"
                  : "text-gray-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto p-4 border-t border-slate-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold text-sm shrink-0">
            JD
          </div>
          <div className="min-w-0">
            <p className="font-medium text-white truncate">John Doe</p>
            <p className="text-xs text-gray-400 truncate">Demo User</p>
          </div>
        </div>
        <Link
          href="/login"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:bg-slate-700 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          Sign Out
        </Link>
      </div>
    </aside>
  );
}
