"use client";

import { useState, useMemo } from "react";
import {
  demoTransactions,
  CATEGORIES,
  STORES,
  PAYMENT_METHODS,
} from "@/lib/demo-data";
import type { Transaction } from "@/lib/demo-data";
import TransactionForm from "@/components/transaction-form";
import TransactionList from "@/components/transaction-list";
import { Plus } from "lucide-react";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(demoTransactions);
  const [showForm, setShowForm] = useState(false);
  const [filterCategory, setFilterCategory] = useState("");
  const [filterStore, setFilterStore] = useState("");
  const [filterPayment, setFilterPayment] = useState("");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (filterCategory && t.category !== filterCategory) return false;
      if (filterStore && t.store !== filterStore) return false;
      if (filterPayment && t.payment !== filterPayment) return false;
      return true;
    });
  }, [transactions, filterCategory, filterStore, filterPayment]);

  const handleAdd = (txn: {
    txn_date: string;
    store: string;
    category: string;
    total: number;
    payment: string;
  }) => {
    setTransactions((prev) => [
      { ...txn, id: crypto.randomUUID() },
      ...prev,
    ]);
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const clearFilters = () => {
    setFilterCategory("");
    setFilterStore("");
    setFilterPayment("");
  };

  const hasFilters = filterCategory || filterStore || filterPayment;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Transaction
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={filterStore}
          onChange={(e) => setFilterStore(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
        >
          <option value="">All stores</option>
          {STORES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          value={filterPayment}
          onChange={(e) => setFilterPayment(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
        >
          <option value="">All payment methods</option>
          {PAYMENT_METHODS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {showForm && (
        <TransactionForm onAdd={handleAdd} />
      )}

      <TransactionList transactions={filteredTransactions} onDelete={handleDelete} />
    </div>
  );
}
