import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AboutDataPage() {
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
        <h1 className="text-3xl font-bold text-gray-900">About Our Data</h1>
        <p className="mt-2 text-gray-600">
          GroceryBudgetAI uses publicly available datasets for training and demonstration.
        </p>

        <div className="mt-12 space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Datasets</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900">Supermarket Sales</h3>
                <ul className="mt-3 space-y-1 text-sm text-gray-600">
                  <li><strong>Source:</strong>{" "}
                    <a
                      href="https://www.kaggle.com/datasets/aungpyaeap/supermarket-sales"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:underline"
                    >
                      Kaggle
                    </a>
                  </li>
                  <li><strong>License:</strong> DbCL v1.0</li>
                  <li><strong>Size:</strong> 1000 rows, 17 columns</li>
                  <li><strong>Geography:</strong> Myanmar cities</li>
                  <li><strong>Period:</strong> Jan–Mar 2019</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900">Instacart Market Basket</h3>
                <ul className="mt-3 space-y-1 text-sm text-gray-600">
                  <li><strong>Source:</strong>{" "}
                    <a
                      href="https://www.kaggle.com/c/instacart-market-basket-analysis"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:underline"
                    >
                      Kaggle competition
                    </a>
                  </li>
                  <li><strong>Size:</strong> ~3.4M orders, 50K products</li>
                  <li><strong>Market:</strong> US</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Data Card</h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 font-medium text-gray-700 w-40">Unit of analysis</td>
                    <td className="py-3 px-4 text-gray-600">Transaction / order</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 font-medium text-gray-700">Key fields</td>
                    <td className="py-3 px-4 text-gray-600">Date, store, category, total, payment method, product names</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 font-medium text-gray-700">Target</td>
                    <td className="py-3 px-4 text-gray-600">Weekly spending (forecast), co-purchase (recommendations)</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 font-medium text-gray-700">Missingness</td>
                    <td className="py-3 px-4 text-gray-600">Supermarket Sales: minimal. Instacart: anonymized, no demographics.</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 font-medium text-gray-700">Leakage risks</td>
                    <td className="py-3 px-4 text-gray-600">Future data not used in training. Recommendation model uses product co-occurrence only.</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 font-medium text-gray-700">Biases</td>
                    <td className="py-3 px-4 text-gray-600">Geographic (Myanmar, US), temporal (2017, 2019), store-type bias.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-gray-700">Privacy</td>
                    <td className="py-3 px-4 text-gray-600">Public datasets; no personal identifiers. User data in production would require consent and anonymization.</td>
                  </tr>
                </tbody>
              </table>
            </div>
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
