'use client';

import React, { useState, useEffect } from 'react';
import { Income } from '../../types';
import { api } from '../../utils/api';
import { LayoutWrapper } from '../../components/LayoutWrapper';
import {
  TrendingUp,
  Plus,
  Edit2,
  Trash2,
  AlertCircle,
  X
} from 'lucide-react';


export default function IncomePage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedIncome, setSelectedIncome] = useState<Income | null>(null);
  const [incomes, setIncomes] = useState<Income[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
const [page, setPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);
const [newIncome, setNewIncome] = useState({
  amount: '',
  source: '',
  date: '',
});

const [editIncome, setEditIncome] = useState({
  amount: '',
  source: '',
  date: '',
});

  const fetchIncomes = async () => {
  try {
    setLoading(true);

    const response = await api.get<Income[]>(
      `/income?page=${page}&limit=10`
    );
    setIncomes(response.data || []);
    setTotalPages(response.totalPages || 1);
  } catch (err: any) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  fetchIncomes();
}, [page]);

const createIncome = async () => {
  console.log("Creating income...");

  try {
    const response = await api.post('/income', {
      amount: Number(newIncome.amount),
      source: newIncome.source,
      date: newIncome.date,
    });

    console.log("Income created:", response);

    setIsAddModalOpen(false);

    setNewIncome({
      amount: '',
      source: '',
      date: '',
    });

    await fetchIncomes();

  } catch (err: any) {
    console.error(err);
    alert(err.message);
  }
};

const deleteIncome = async (id: string) => {
  try {
    const confirmed = window.confirm(
      'Are you sure you want to delete this income entry?'
    );

    if (!confirmed) return;

    await api.delete(`/income/${id}`);

    fetchIncomes();

  } catch (err: any) {
    alert(err.message);
  }
};



const updateIncome = async () => {
  console.log("Updating income...");

  try {
    if (!selectedIncome) return;

    await api.put(`/income/${selectedIncome._id}`, {
      amount: Number(editIncome.amount),
      source: editIncome.source,
      date: editIncome.date,
    });

    setIsEditModalOpen(false);

    fetchIncomes();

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
            Income Management
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Log your regular payroll, side incomes, and trace your historical cashflows.
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
        >
          <Plus size={16} />
          Add Income
        </button>
      </div>

      {/* Phase 1 Notice */}
      <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/25 flex items-start gap-3 text-indigo-300 text-xs mb-6">
        <AlertCircle size={16} className="shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Phase 1 Foundation Setup:</span> CRUD actions below are UI-interactive visual placeholders. Database hookups will run in Phase 2.
        </div>
      </div>

      {/* Income Table */}
      <div className="glass-panel rounded-2xl border border-slate-900/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-900 bg-slate-900/20 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Source</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/40 text-xs text-slate-300">
              {incomes.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500 font-semibold">
                    No income sources logged. Add your first income to start tracking balance.
                  </td>
                </tr>
              ) : (
                incomes.map((inc) => (
                  <tr key={inc._id} className="hover:bg-slate-900/20 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-400">{inc.date}</td>
                    <td className="px-6 py-4 text-slate-200 font-semibold">{inc.source}</td>
                    <td className="px-6 py-4 text-right font-extrabold text-emerald-400">
                      +${inc.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => {
  setSelectedIncome(inc);

  setEditIncome({
    amount: inc.amount.toString(),
    source: inc.source,
    date: inc.date.split('T')[0],
  });

  setIsEditModalOpen(true);
}}
                          className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-400/30 transition-all cursor-pointer"
                        >
                          <Edit2 size={12} />
                        </button>
                        <button
                          onClick={() => deleteIncome(inc._id)}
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

      {/* Add Income Modal Skeleton */}
      {isAddModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 px-4">
          <div className="glass-panel w-full max-w-md rounded-3xl border border-slate-900 p-6 flex flex-col gap-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-900 pb-3">
              <div className="flex items-center gap-2 text-indigo-400">
                <TrendingUp size={18} />
                <h3 className="font-bold text-slate-200 text-sm">Add Income Entry</h3>
              </div>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white p-1 rounded-lg">
                <X size={16} />
              </button>
            </div>
            
            <form className="space-y-4 text-xs" onSubmit={(e) => {
  e.preventDefault();
  createIncome();
}}>
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Amount ($)</label>
                <input
  type="number"
  value={newIncome.amount}
  onChange={(e) =>
    setNewIncome({
      ...newIncome,
      amount: e.target.value,
    })
  }
  placeholder="0.00"
  className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none"
/>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Source</label>
                <input
  type="text"
  value={newIncome.source}
  onChange={(e) =>
    setNewIncome({
      ...newIncome,
      source: e.target.value,
    })
  }
  placeholder="Salary, dividends, consulting..."
  className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none"
/>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Date</label>
                <input
  type="date"
  value={newIncome.date}
  onChange={(e) =>
    setNewIncome({
      ...newIncome,
      date: e.target.value,
    })
  }
  className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none"
/>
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

      {/* Edit Income Modal Skeleton */}
      {isEditModalOpen && selectedIncome && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 px-4">
          <div className="glass-panel w-full max-w-md rounded-3xl border border-slate-900 p-6 flex flex-col gap-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-900 pb-3">
              <div className="flex items-center gap-2 text-indigo-400">
                <Edit2 size={18} />
                <h3 className="font-bold text-slate-200 text-sm">Edit Income Details</h3>
              </div>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-white p-1 rounded-lg">
                <X size={16} />
              </button>
            </div>
            
            <form
  className="space-y-4 text-xs"
  onSubmit={(e) => {
    e.preventDefault();
    updateIncome();
  }}
>
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Amount ($)</label>
                <input type="number" value={editIncome.amount}
onChange={(e) =>
  setEditIncome({
    ...editIncome,
    amount: e.target.value,
  })
} className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none" required />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Source</label>
                <input type="text" value={editIncome.source}
onChange={(e) =>
  setEditIncome({
    ...editIncome,
    source: e.target.value,
  })
} className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none" required />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400">Date</label>
                <input type="date" value={editIncome.date}
onChange={(e) =>
  setEditIncome({
    ...editIncome,
    date: e.target.value,
  })
}className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none" required />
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
