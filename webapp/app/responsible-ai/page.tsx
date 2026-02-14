import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ResponsibleAIPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Responsible AI</h1>
        <p className="mt-2 text-gray-600">
          Our commitment to transparency and ethical use of AI in grocery budget planning.
        </p>

        <div className="mt-12 space-y-10">
          <section>
            <h2 className="text-xl font-semibold text-gray-900">Who could be harmed?</h2>
            <p className="mt-2 text-gray-600 leading-relaxed">
              Budget recommendations and forecasts are intended for informational purposes only. They do not constitute financial advice. Users who rely on our predictions to make critical spending decisions may be harmed if the model is inaccurate. We encourage users to treat all forecasts as estimates and to consult qualified financial advisors for significant budget decisions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Data Biases</h2>
            <p className="mt-2 text-gray-600 leading-relaxed">
              Our models are trained on limited datasets. The Supermarket Sales dataset covers transactions from Myanmar cities (Jan–Mar 2019), and the Instacart Market Basket data reflects US consumer behavior. These sources are not globally representative. Predictions and recommendations may not generalize well to other regions, cultures, or store types.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Failure Modes</h2>
            <p className="mt-2 text-gray-600 leading-relaxed">
              The model is trained on limited historical data. Predictions may not generalize to unusual spending patterns, seasonal shifts, or economic changes. Edge cases—such as users with very high or very low budgets—may produce unreliable forecasts. We continuously monitor model performance and encourage user feedback.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Uncertainty</h2>
            <p className="mt-2 text-gray-600 leading-relaxed">
              We display confidence intervals (e.g., ±$35) alongside forecasts to communicate uncertainty. Users should treat all predictions as estimates, not guarantees. Actual spending may fall outside the displayed range due to variability in behavior and external factors.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Monitoring Plan</h2>
            <p className="mt-2 text-gray-600 leading-relaxed">
              In production, we would monitor prediction accuracy over time (e.g., mean absolute error, calibration of confidence intervals). Significant drift in model performance or user feedback would trigger retraining or model updates. We would also track recommendation engagement and adjust thresholds if needed.
            </p>
          </section>
        </div>

        <p className="mt-12">
          <Link href="/" className="text-green-600 hover:text-green-700 font-medium">
            ← Back to home
          </Link>
        </p>
      </main>
    </div>
  );
}
