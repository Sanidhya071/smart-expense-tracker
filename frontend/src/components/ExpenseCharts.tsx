'use client';

import React, { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { CategoryBreakdownItem, MonthlyTrendItem } from '../types';

interface TrendChartProps {
  data: MonthlyTrendItem[];
  loading?: boolean;
}

interface DistributionChartProps {
  data: CategoryBreakdownItem[];
  loading?: boolean;
}

interface IncomeExpenseChartProps {
  data: MonthlyTrendItem[];
  loading?: boolean;
}

// Chart Hydration wrapper to prevent SSR mismatch in Next.js
const useHydrated = () => {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
};

// Custom tooltip styles
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl backdrop-blur-md shadow-xl text-xs">
        <p className="font-semibold text-slate-200 mb-1.5">{label}</p>
        {payload.map((pld: any) => (
          <div key={pld.name} className="flex items-center gap-2 py-0.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: pld.color || pld.fill }}
            />
            <span className="text-slate-400 capitalize">{pld.name}:</span>
            <span className="font-bold text-slate-100">${pld.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// 1. Monthly Expense Trend (Area Chart)
export const ExpenseTrendChart: React.FC<TrendChartProps> = ({ data, loading = false }) => {
  const isHydrated = useHydrated();

  if (loading || !isHydrated) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center bg-slate-900/30 border border-slate-900/60 rounded-2xl animate-pulse">
        <span className="text-slate-500 text-sm">Loading trend data...</span>
      </div>
    );
  }

  return (
    <div className="w-full h-[300px] mt-4">
      <ResponsiveContainer width="99%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="expense"
            name="Expense"
            stroke="#6366f1"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorExpense)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// 2. Category-wise Expense Distribution (Pie Chart)
export const CategoryDistributionChart: React.FC<DistributionChartProps> = ({ data, loading = false }) => {
  const isHydrated = useHydrated();

  if (loading || !isHydrated) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center bg-slate-900/30 border border-slate-900/60 rounded-2xl animate-pulse">
        <span className="text-slate-500 text-sm">Loading breakdown...</span>
      </div>
    );
  }

  const hasData = data && data.length > 0 && data.some(item => item.value > 0);

  if (!hasData) {
    return (
      <div className="w-full h-[300px] flex flex-col items-center justify-center bg-slate-900/20 border border-slate-900/40 border-dashed rounded-2xl text-slate-500 gap-1">
        <span className="text-slate-400 font-semibold text-sm">No expense distributions found</span>
        <span className="text-xs">Categories populate as you log expenses</span>
      </div>
    );
  }

  return (
    <div className="w-full h-[300px] flex items-center justify-center mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={90}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(15, 23, 42, 0.9)" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

// 3. Income vs Expense Comparison (Bar Chart)
export const IncomeExpenseChart: React.FC<IncomeExpenseChartProps> = ({ data, loading = false }) => {
  const isHydrated = useHydrated();

  if (loading || !isHydrated) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center bg-slate-900/30 border border-slate-900/60 rounded-2xl animate-pulse">
        <span className="text-slate-500 text-sm">Loading analytics comparison...</span>
      </div>
    );
  }

  return (
    <div className="w-full h-[300px] mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="top"
            height={36}
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }}
          />
          <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" name="Expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
