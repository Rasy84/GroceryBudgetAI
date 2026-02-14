import Link from "next/link";
import {
  ShoppingCart,
  TrendingUp,
  Lightbulb,
  BarChart3,
  Wallet,
  ArrowRight,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 font-semibold text-xl text-gray-900">
              <ShoppingCart className="w-6 h-6 text-green-500" />
              GroceryBudgetAI
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-gray-600 hover:text-green-600 transition-colors">
                Features
              </Link>
              <Link href="/about-data" className="text-gray-600 hover:text-green-600 transition-colors">
                About Data
              </Link>
              <Link href="/responsible-ai" className="text-gray-600 hover:text-green-600 transition-colors">
                Responsible AI
              </Link>
              <Link href="/login" className="text-gray-600 hover:text-green-600 transition-colors">
                Login
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                Sign Up
              </Link>
            </div>
            <div className="md:hidden flex items-center gap-2">
              <Link href="/login" className="text-sm text-gray-600">Login</Link>
              <Link href="/signup" className="px-3 py-1.5 bg-green-500 text-white rounded-lg text-sm">Sign Up</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Smart Grocery Budget Planning with AI
          </h1>
          <p className="mt-6 text-xl text-gray-600">
            Track your spending, forecast future costs, and get personalized recommendations — all powered by machine learning to help you stay on budget.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/app"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors shadow-sm"
            >
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-green-500 text-green-600 font-semibold rounded-xl hover:bg-green-50 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Link
            href="/app/budget"
            className="group p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all duration-200"
          >
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
              <Wallet className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 group-hover:text-green-600 transition-colors flex items-center gap-2">
              Budget Tracking
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </h3>
            <p className="mt-2 text-gray-600 text-sm">
              Monitor your weekly grocery spending against your budget with clear visual dashboards.
            </p>
          </Link>
          <Link
            href="/app"
            className="group p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all duration-200"
          >
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 group-hover:text-green-600 transition-colors flex items-center gap-2">
              AI Forecasting
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </h3>
            <p className="mt-2 text-gray-600 text-sm">
              Predict next week&apos;s spending with confidence intervals powered by ML models.
            </p>
          </Link>
          <Link
            href="/app/recommendations"
            className="group p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all duration-200"
          >
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
              <Lightbulb className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 group-hover:text-green-600 transition-colors flex items-center gap-2">
              Smart Recommendations
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </h3>
            <p className="mt-2 text-gray-600 text-sm">
              Discover items frequently bought together to plan smarter shopping trips.
            </p>
          </Link>
          <Link
            href="/app"
            className="group p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all duration-200"
          >
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
              <BarChart3 className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 group-hover:text-green-600 transition-colors flex items-center gap-2">
              Visual Dashboards
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </h3>
            <p className="mt-2 text-gray-600 text-sm">
              See spending by category and store with interactive charts and insights.
            </p>
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-gray-50">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How it works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
              1
            </div>
            <h3 className="font-semibold text-lg text-gray-900">Add your transactions</h3>
            <p className="mt-2 text-gray-600">
              Log grocery purchases with store, category, and amount. Our system learns your patterns.
            </p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
              2
            </div>
            <h3 className="font-semibold text-lg text-gray-900">Set your budget</h3>
            <p className="mt-2 text-gray-600">
              Define your weekly grocery budget. We&apos;ll track progress and alert you when you&apos;re nearing limits.
            </p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
              3
            </div>
            <h3 className="font-semibold text-lg text-gray-900">Get AI insights</h3>
            <p className="mt-2 text-gray-600">
              Receive forecasts, recommendations, and visual reports to make smarter spending decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>© 2026 GroceryBudgetAI — DSA 502 Course Project</p>
        </div>
      </footer>
    </div>
  );
}
