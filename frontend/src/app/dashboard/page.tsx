'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { LayoutWrapper } from '../../components/LayoutWrapper';
import { MetricCard } from '../../components/MetricCard';
import {
  ExpenseTrendChart,
  CategoryDistributionChart,
  IncomeExpenseChart
} from '../../components/ExpenseCharts';
import { api } from '../../utils/api';
import { DashboardData } from '../../types';
import {
  TrendingUp,
  TrendingDown,
  Scale,
  Percent,
  Plus,
  RefreshCw,
  AlertCircle,
  FileSpreadsheet
} from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<DashboardData>('/dashboard');
      if (res.success && res.data) {
        setData(res.data);
      } else {
        setData(res as any); // Fallback if result is returned directly
      }
    } catch (err: any) {
      console.error('Failed to load dashboard data:', err);
      setError(err.message || 'Could not connect to API server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <LayoutWrapper>
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Welcome back, <span className="font-semibold text-indigo-400">{user?.name}</span>! Here's your financial status.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchDashboardData}
            disabled={loading}
            className="p-2.5 rounded-xl border border-slate-900 bg-slate-900/50 hover:bg-slate-900 text-slate-400 hover:text-white transition-all disabled:opacity-50 cursor-pointer"
            title="Refresh statistics"
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          </button>
          <Link
            href="/expenses"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
          >
            <Plus size={16} />
            Add Expense
          </Link>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-5 rounded-2xl bg-red-950/20 border border-red-500/30 flex flex-col md:flex-row items-center justify-between gap-4 mb-8 text-red-300">
          <div className="flex items-center gap-3">
            <AlertCircle size={24} className="shrink-0 text-red-400" />
            <div>
              <h4 className="font-bold text-sm">Dashboard synchronization failed</h4>
              <p className="text-xs text-red-400/80 mt-0.5">{error}</p>
            </div>
          </div>
          <button
            onClick={fetchDashboardData}
            className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-300 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer"
          >
            Retry Sync
          </button>
        </div>
      )}

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <MetricCard
          title="Total Income"
          value={loading || !data ? '$0' : `$${data.totalIncome.toLocaleString()}`}
          subtext="Base payroll & side tasks"
          icon={<TrendingUp size={22} />}
          variant="emerald"
          loading={loading}
        />
        <MetricCard
          title="Total Expenses"
          value={loading || !data ? '$0' : `$${data.totalExpense.toLocaleString()}`}
          subtext="Logged category expenses"
          icon={<TrendingDown size={22} />}
          variant="crimson"
          loading={loading}
        />
        <MetricCard
          title="Current Balance"
          value={loading || !data ? '$0' : `$${data.balance.toLocaleString()}`}
          subtext="Available disposable income"
          icon={<Scale size={22} />}
          variant="indigo"
          loading={loading}
        />
        <MetricCard
          title="Budget Utilization"
          value={loading || !data ? '0%' : `${data.budgetUtilization}%`}
          subtext={
            data && data.budgetUtilization > 80
              ? 'Warning: Near limit thresholds!'
              : 'Within safe margins'
          }
          icon={<Percent size={22} />}
          variant={data && data.budgetUtilization > 80 ? 'amber' : 'slate'}
          loading={loading}
        />
      </div>

      {/* Widgets & Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Trend chart */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-900/60 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-200 text-sm">Monthly Expense Trend</h3>
            <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Rolling 6 Months
            </span>
          </div>
          <ExpenseTrendChart data={data?.monthlyTrend || []} loading={loading} />
        </div>

        {/* Category distribution */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-900/60">
          <h3 className="font-bold text-slate-200 text-sm">Category-wise Expenses</h3>
          <CategoryDistributionChart data={data?.categoryBreakdown || []} loading={loading} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Income vs Expense chart */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-900/60 lg:col-span-2">
          <h3 className="font-bold text-slate-200 text-sm">Income vs Expense Comparison</h3>
          <IncomeExpenseChart data={data?.monthlyTrend || []} loading={loading} />
        </div>

        {/* Recent Transactions List */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-900/60 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-200 text-sm">Recent Activity</h3>
            <Link href="/expenses" className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold hover:underline">
              View All
            </Link>
          </div>

          {loading ? (
            <div className="flex-1 flex flex-col gap-3 justify-center">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="flex justify-between items-center py-2 animate-pulse">
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-lg bg-slate-950"></div>
                    <div className="space-y-1">
                      <div className="h-3 bg-slate-950 w-20 rounded"></div>
                      <div className="h-2 bg-slate-950 w-12 rounded"></div>
                    </div>
                  </div>
                  <div className="h-3 bg-slate-950 w-10 rounded"></div>
                </div>
              ))}
            </div>
          ) : !data || data.recentTransactions.length === 0 ? (
            /* Empty State */
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 text-slate-500 gap-2 border border-slate-900 border-dashed rounded-xl">
              <FileSpreadsheet size={32} className="text-slate-600" />
              <div>
                <p className="text-xs font-semibold text-slate-400">No expenses logged yet</p>
                <p className="text-[10px] mt-0.5 text-slate-500">Record a new transaction to begin</p>
              </div>
              <Link
                href="/expenses"
                className="mt-2 text-[10px] bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-lg hover:text-white transition-all font-semibold"
              >
                Log First Expense
              </Link>
            </div>
          ) : (
            <div className="flex-1 flex flex-col divide-y divide-slate-900/50">
              {data.recentTransactions.map((tx) => (
                <div key={tx.id} className="flex justify-between items-center py-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center text-xs font-bold ${
                        tx.type === 'income'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-red-500/10 text-red-400 border-red-500/20'
                      }`}
                    >
                      {tx.type === 'income' ? 'IN' : 'EX'}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-200 truncate max-w-[140px]">
                        {tx.type === 'income' ? tx.source : tx.description || tx.category}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{tx.date}</p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      tx.type === 'income' ? 'text-emerald-400' : 'text-slate-200'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </LayoutWrapper>
  );
}
