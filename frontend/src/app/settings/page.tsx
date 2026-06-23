'use client';

import React, { useState } from 'react';
import { LayoutWrapper } from '../../components/LayoutWrapper';
import { Settings as SettingsIcon, Sun, Moon, DollarSign, Sliders, Bell, Eye, AlertCircle } from 'lucide-react';

export default function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [currency, setCurrency] = useState('USD');
  const [notification, setNotification] = useState(true);

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight">
          Application Settings
        </h1>
        <p className="text-xs md:text-sm text-slate-400 mt-1">
          Adjust local currencies, display preferences, security configs, and alert triggers.
        </p>
      </div>

      {/* Phase 1 Notice */}
      <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/25 flex items-start gap-3 text-indigo-300 text-xs mb-6">
        <AlertCircle size={16} className="shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Phase 1 Foundation Setup:</span> Preference configurations below are client-saved UI state mockups. Persistent database sync is ready for Phase 2.
        </div>
      </div>

      <div className="max-w-3xl flex flex-col gap-6 text-xs text-slate-300">
        {/* Preference Card */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-900/60 flex flex-col gap-5">
          <div className="flex items-center gap-2 border-b border-slate-900 pb-3">
            <Sliders size={18} className="text-indigo-400" />
            <h3 className="font-bold text-slate-200 text-sm">General Preferences</h3>
          </div>

          <div className="divide-y divide-slate-900/50 space-y-4">
            {/* Dark Theme */}
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                  {darkMode ? <Moon size={14} className="text-indigo-400" /> : <Sun size={14} className="text-amber-400" />}
                  Theme Configuration
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">Toggle interface between dark and light configurations.</p>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 flex items-center ${
                  darkMode ? 'bg-indigo-600 justify-end' : 'bg-slate-800 justify-start'
                } cursor-pointer`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow" />
              </button>
            </div>

            {/* Currency Choice */}
            <div className="flex items-center justify-between pt-4 pb-2">
              <div>
                <p className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                  <DollarSign size={14} className="text-indigo-400" />
                  Primary Currency Symbol
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">Adjust currency denominators across all trackers.</p>
              </div>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-slate-950 border border-slate-900 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none cursor-pointer"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="INR">INR (₹)</option>
              </select>
            </div>

            {/* Notifications Toggle */}
            <div className="flex items-center justify-between pt-4 pb-2">
              <div>
                <p className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                  <Bell size={14} className="text-indigo-400" />
                  Warning Notifications
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">Trigger red alerts if expense levels pass 85% of budgets.</p>
              </div>
              <button
                onClick={() => setNotification(!notification)}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 flex items-center ${
                  notification ? 'bg-indigo-600 justify-end' : 'bg-slate-800 justify-start'
                } cursor-pointer`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow" />
              </button>
            </div>
          </div>
        </div>

        {/* Security / System information */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-900/60 flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-slate-900 pb-3">
            <Eye size={18} className="text-indigo-400" />
            <h3 className="font-bold text-slate-200 text-sm">System Information</h3>
          </div>
          <div className="flex flex-col gap-2.5 text-[10px] text-slate-500 leading-relaxed">
            <p><strong>App Version:</strong> 1.0.0-phase1-mvp</p>
            <p><strong>Environment:</strong> Next.js 15 App Router | Tailwind CSS v4 | MongoDB Mongoose</p>
            <p><strong>Security Layer:</strong> JWT auth cookies and authorization headers verification active.</p>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  );
}
