'use client';

import React, { useState, useEffect } from 'react';
import { Budget } from '../../types';
import { api } from '../../utils/api';
import { LayoutWrapper } from '../../components/LayoutWrapper';
import {
  PieChart,
  Plus,
  Edit2,
  Trash2,
  AlertCircle,
  X,
  AlertTriangle
} from 'lucide-react';


export default function Budgets() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null);
  const [budgets, setBudgets] = useState<any[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

  const categories = ['Food', 'Travel', 'Education', 'Entertainment', 'Shopping', 'Health', 'Other'];

  const getProgressColor = (percent: number) => {
    if (percent >= 100) return 'bg-rose-500 shadow-md shadow-rose-500/25 animate-pulse';
    if (percent >= 85) return 'bg-amber-500 shadow-md shadow-amber-500/25';
    return 'bg-indigo-600';
  };

  const [budgetForm, setBudgetForm] = useState({
  category: 'Food',
  limit: '',
});

const createBudget = async () => {
  try {
    await api.post('/budgets', {
      category: budgetForm.category,
      limit: Number(budgetForm.limit),
    });

    setIsModalOpen(false);

    setBudgetForm({
      category: 'Food',
      limit: '',
    });

    fetchBudgets();

  } catch (err: any) {
    alert(err.message);
  }
};

  const getBorderColor = (percent: number) => {
    if (percent >= 100) return 'border-rose-500/30';
    if (percent >= 85) return 'border-amber-500/30';
    return 'border-slate-900/60';
  };

  const fetchBudgets = async () => {
  try {
    setLoading(true);

    const response = await api.get<any[]>('/budgets');

    setBudgets(response.data || []);

  } catch (err: any) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchBudgets();
}, []);

const updateBudget = async () => {
  try {
    if (!selectedBudget) return;

    await api.put(`/budgets/${selectedBudget._id}`, {
      limit: Number(budgetForm.limit),
    });

    setIsModalOpen(false);

    fetchBudgets();

  } catch (err: any) {
    alert(err.message);
  }
};

const deleteBudget = async (id: string) => {
  try {
    const confirmed = window.confirm(
      'Are you sure you want to delete this budget?'
    );

    if (!confirmed) return;

    await api.delete(`/budgets/${id}`);

    fetchBudgets();

  } catch (err: any) {
    alert(err.message);
  }
};

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight">
            Budget Management
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Establish spending caps for expense categories and monitor your thresholds in real-time.
          </p>
        </div>
        <button
          onClick={() => {
            setSelectedBudget(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
        >
          <Plus size={16} />
          Create Budget
        </button>
      </div>

      {/* Phase 1 Notice */}
      <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/25 flex items-start gap-3 text-indigo-300 text-xs mb-8">
        <AlertCircle size={16} className="shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Phase 1 Foundation Setup:</span> Budget creation and editing configurations below are interactive UI skeletons. API integrations will deploy in Phase 2.
        </div>
      </div>

      {/* Budget Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((budget) => {
          const percent = Math.min(Math.round((budget.spent / budget.limit) * 100), 200);
          const remaining = budget.limit - budget.spent;
          const isOver = remaining < 0;

          return (
            <div
              key={budget._id}
              className={`glass-panel p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${getBorderColor(
                percent
              )}`}
            >
              <div>
                {/* Title */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-slate-200 text-base">{budget.category}</h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">Category Cap</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
  setSelectedBudget(budget);

  setBudgetForm({
    category: budget.category,
    limit: budget.limit.toString(),
  });

  setIsModalOpen(true);
}}
                      className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Edit2 size={12} />
                    </button>
                    <button
                      onClick={() => deleteBudget(budget._id)}
                      className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-400">{percent}% used</span>
                    <span className={isOver ? 'text-rose-400' : 'text-slate-200'}>
                      ${budget.spent.toLocaleString()} / ${budget.limit.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${getProgressColor(
                        percent
                      )}`}
                      style={{ width: `${Math.min(percent, 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Status Alert Banner */}
              <div
                className={`p-3 rounded-xl flex items-center gap-2.5 text-[11px] ${
                  isOver
                    ? 'bg-rose-950/20 text-rose-300 border border-rose-500/20'
                    : percent >= 85
                    ? 'bg-amber-950/20 text-amber-300 border border-amber-500/20'
                    : 'bg-slate-900/50 text-slate-400 border border-slate-800/60'
                }`}
              >
                {isOver ? (
                  <>
                    <AlertTriangle size={14} className="shrink-0 text-rose-400 animate-bounce" />
                    <span>Over budget by <span className="font-bold">${Math.abs(remaining).toLocaleString()}</span>!</span>
                  </>
                ) : percent >= 85 ? (
                  <>
                    <AlertCircle size={14} className="shrink-0 text-amber-400" />
                    <span>Warning: Only <span className="font-bold">${remaining.toLocaleString()}</span> left.</span>
                  </>
                ) : (
                  <>
                    <span>Remaining budget is <span className="font-bold text-indigo-400">${remaining.toLocaleString()}</span>.</span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create / Edit Budget Modal Skeleton */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 px-4">
          <div className="glass-panel w-full max-w-md rounded-3xl border border-slate-900 p-6 flex flex-col gap-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-900 pb-3">
              <div className="flex items-center gap-2 text-indigo-400">
                <PieChart size={18} />
                <h3 className="font-bold text-slate-200 text-sm">
                  {selectedBudget ? `Edit ${selectedBudget.category} Budget` : 'Create Budget Limit'}
                </h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white p-1 rounded-lg">
                <X size={16} />
              </button>
            </div>

            <form
              className="space-y-4 text-xs"
              onSubmit={(e) => {
  e.preventDefault();

  if (selectedBudget) {
    updateBudget();
  } else {
    createBudget();
  }
}}
            >
              {!selectedBudget && (
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-400">Category Selection</label>
                  <select
  value={budgetForm.category}
  onChange={(e) =>
    setBudgetForm({
      ...budgetForm,
      category: e.target.value,
    })
  }
  className="w-full px-4 py-2.5 rounded-xl border border-slate-900 bg-slate-950 text-slate-200 outline-none"
>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Monthly Limit Amount ($)</label>
                <input
                  type="number"
                  value={budgetForm.limit}
onChange={(e) =>
  setBudgetForm({
    ...budgetForm,
    limit: e.target.value,
  })
}
                  placeholder="e.g. 500"
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none"
                  required
                />
              </div>

              <div className="flex gap-3 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold cursor-pointer"
                >
                  Confirm Budget
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </LayoutWrapper>
  );
}
