'use client';

import React, { useState, useEffect } from 'react';
import { Expense } from '../../types';
import { api } from '../../utils/api';
import { LayoutWrapper } from '../../components/LayoutWrapper';
import {
  CreditCard,
  Plus,
  Search,
  Filter,
  Calendar,
  Edit2,
  Trash2,
  AlertCircle,
  X
} from 'lucide-react';



export default function Expenses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
 const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);

const [expenses, setExpenses] = useState<Expense[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

const [page, setPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);


const categories = ['All', 'Food', 'Travel', 'Education', 'Entertainment', 'Shopping', 'Health', 'Other'];

const fetchExpenses = async () => {
  try {
    setLoading(true);

    const params = new URLSearchParams({
      page: page.toString(),
      limit: '10',
      search: searchTerm,
      category: categoryFilter,
    });

    const response = await api.get<Expense[]>(
      `/expenses?${params.toString()}`
    );
    setExpenses(response.data || []);
    setTotalPages(response.totalPages || 1);
  } catch (err: any) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  fetchExpenses();
}, [page, searchTerm, categoryFilter]);

const [newExpense, setNewExpense] = useState({
  amount: '',
  category: 'Food',
  description: '',
  date: '',
});

const createExpense = async () => {
  try {
    await api.post('/expenses', {
      amount: Number(newExpense.amount),
      category: newExpense.category,
      description: newExpense.description,
      date: newExpense.date,
    });

    setIsAddModalOpen(false);

    setNewExpense({
      amount: '',
      category: 'Food',
      description: '',
      date: '',
    });

    fetchExpenses();

  } catch (err: any) {
    alert(err.message);
  }
};

const [editExpense, setEditExpense] = useState({
  amount: '',
  category: 'Food',
  description: '',
  date: '',
});

const deleteExpense = async (id: string) => {
  try {
    const confirmed = window.confirm(
      'Are you sure you want to delete this expense?'
    );

    if (!confirmed) return;

    await api.delete(`/expenses/${id}`);

    fetchExpenses();

  } catch (err: any) {
    alert(err.message);
  }
};

const updateExpense = async () => {
  try {
    if (!selectedExpense) return;

    await api.put(
      `/expenses/${selectedExpense._id}`,
      {
        amount: Number(editExpense.amount),
        category: editExpense.category,
        description: editExpense.description,
        date: editExpense.date,
      }
    );

    setIsEditModalOpen(false);

    fetchExpenses();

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
            Expense Management
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Log and review your transactions, categorize items, and manage budgets.
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
        >
          <Plus size={16} />
          Add Expense
        </button>
      </div>

      {/* Phase 1 Notice */}
      <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/25 flex items-start gap-3 text-indigo-300 text-xs mb-6">
        <AlertCircle size={16} className="shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Phase 1 Foundation Setup:</span> CRUD actions below are UI-interactive visual placeholders. Database hookups will run in Phase 2.
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-900/60 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <Search size={16} />
          </div>
          <input
            type="text"
            placeholder="Search description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-xs text-slate-100 placeholder-slate-600 glass-input focus:outline-none"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto items-stretch sm:items-center">
          {/* Category Filter */}
          <div className="flex items-center gap-2 border border-slate-900 bg-slate-950/50 rounded-xl px-3 py-2 text-xs text-slate-400">
            <Filter size={14} />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-transparent text-slate-200 outline-none cursor-pointer text-xs"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-slate-950 text-slate-200">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Date Picker Range (Mock) */}
          <div className="flex items-center gap-2 border border-slate-900 bg-slate-950/50 rounded-xl px-3 py-2 text-xs text-slate-400 cursor-pointer hover:text-white transition-colors">
            <Calendar size={14} />
            <span>Select Date Range</span>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="mb-4 p-4 rounded-xl bg-slate-900 text-slate-400">
          Loading expenses...
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="mb-4 p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400">
          {error}
        </div>
      )}

      {/* Expense Table Container */}
      
      <div className="glass-panel rounded-2xl border border-slate-900/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-900 bg-slate-900/20 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/40 text-xs text-slate-300">
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-semibold">
                    No expenses found. Add your first expense.
                  </td>
                </tr>
              ) : (
                expenses.map((exp) => (
                  <tr key={exp._id} className="hover:bg-slate-900/20 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-400">{exp.date}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        {exp.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-200">{exp.description}</td>
                    <td className="px-6 py-4 text-right font-extrabold text-slate-100">
                      ${exp.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => {
  setSelectedExpense(exp);

  setEditExpense({
    amount: exp.amount.toString(),
    category: exp.category,
    description: exp.description || '',
    date: exp.date.split('T')[0],
  });

  setIsEditModalOpen(true);
}}
                          className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-400/30 transition-all cursor-pointer"
                        >
                          <Edit2 size={12} />
                        </button>
                        <button
                          onClick={() => deleteExpense(exp._id)}
                          className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-red-400 hover:border-red-400/30 transition-all cursor-pointer"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Expense Modal Skeleton */}
      {isAddModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 px-4">
          <div className="glass-panel w-full max-w-md rounded-3xl border border-slate-900 p-6 flex flex-col gap-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-900 pb-3">
              <div className="flex items-center gap-2 text-indigo-400">
                <CreditCard size={18} />
                <h3 className="font-bold text-slate-200 text-sm">Add Expense Entry</h3>
              </div>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white p-1 rounded-lg">
                <X size={16} />
              </button>
            </div>
            
            <form
  className="space-y-4 text-xs"
  onSubmit={(e) => {
    e.preventDefault();
    createExpense();
  }}
>
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Amount ($)</label>
                <input type="number"value={newExpense.amount}onChange={(e) =>setNewExpense({...newExpense,amount: e.target.value,})}placeholder="0.00"className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none"required/>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Category</label>
                <select value={newExpense.category}onChange={(e) =>setNewExpense({...newExpense,category: e.target.value,})}className="w-full px-4 py-2.5 rounded-xl border border-slate-900 bg-slate-950 text-slate-200 outline-none">
                  {categories.slice(1).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Description</label>
                <input
  type="text"
  value={newExpense.description}
  onChange={(e) =>
    setNewExpense({
      ...newExpense,
      description: e.target.value,
    })
  }
  placeholder="Costco, rent, course fee..."
  className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none"
  required
/>

              <div className="space-y-1.5">
  <label className="font-semibold text-slate-400">Date</label>

  <input
    type="date"
    value={newExpense.date}
    onChange={(e) =>
      setNewExpense({
        ...newExpense,
        date: e.target.value,
      })
    }
    className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none"
    required
  />
</div>
              </div>

              <div className="flex gap-3 justify-end pt-3">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-xl font-semibold cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold cursor-pointer">
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Expense Modal Skeleton */}
      {isEditModalOpen && selectedExpense && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 px-4">
          <div className="glass-panel w-full max-w-md rounded-3xl border border-slate-900 p-6 flex flex-col gap-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-900 pb-3">
              <div className="flex items-center gap-2 text-indigo-400">
                <Edit2 size={18} />
                <h3 className="font-bold text-slate-200 text-sm">Edit Expense Details</h3>
              </div>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-white p-1 rounded-lg">
                <X size={16} />
              </button>
            </div>
            
            <form
  className="space-y-4 text-xs"
  onSubmit={(e) => {
    e.preventDefault();
    updateExpense();
  }}
>
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Amount ($)</label>
                <input type="number" value={editExpense.amount}onChange={(e) =>setEditExpense({...editExpense,amount: e.target.value,})} className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none" required />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Category</label>
                <select value={editExpense.category}
onChange={(e) =>
  setEditExpense({
    ...editExpense,
    category: e.target.value,
  })
} className="w-full px-4 py-2.5 rounded-xl border border-slate-900 bg-slate-950 text-slate-200 outline-none">
                  {categories.slice(1).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Description</label>
                <input type="text" value={editExpense.description}
onChange={(e) =>
  setEditExpense({
    ...editExpense,
    description: e.target.value,
  })
} className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none" required />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Date</label>
                <input type="date" value={editExpense.date}
onChange={(e) =>
  setEditExpense({
    ...editExpense,
    date: e.target.value,
  })
} className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none" required />
              </div>

              <div className="flex gap-3 justify-end pt-3">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-400 rounded-xl font-semibold cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold cursor-pointer">
                  Update Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </LayoutWrapper>
  );
}
