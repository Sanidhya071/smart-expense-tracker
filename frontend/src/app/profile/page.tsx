'use client';

import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LayoutWrapper } from '../../components/LayoutWrapper';
import { User, Mail, Calendar, Key, ShieldCheck, AlertCircle } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();

  return (
    <LayoutWrapper>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight">
          User Profile
        </h1>
        <p className="text-xs md:text-sm text-slate-400 mt-1">
          Manage your account specifications, credentials, and track session status.
        </p>
      </div>

      {/* Phase 1 Notice */}
      <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/25 flex items-start gap-3 text-indigo-300 text-xs mb-6">
        <AlertCircle size={16} className="shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Phase 1 Foundation Setup:</span> User updates below are UI placeholders. Database synchronizations will run in Phase 2.
        </div>
      </div>

      {/* Profile Details Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Card info */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-900/60 flex flex-col items-center text-center gap-4">
          <div className="w-24 h-24 rounded-full bg-indigo-600/10 border-2 border-indigo-500/30 flex items-center justify-center text-indigo-400 font-extrabold text-3xl shadow-lg shadow-indigo-500/5 select-none animate-pulse">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-slate-200 text-lg">{user?.name}</h3>
            <p className="text-xs text-slate-500 mt-1">{user?.email}</p>
          </div>
          <div className="w-full border-t border-slate-900/60 pt-4 flex justify-around text-xs">
            <div>
              <p className="font-bold text-slate-400">Account Type</p>
              <p className="text-slate-500 mt-0.5">SaaS Member</p>
            </div>
            <div className="w-px bg-slate-900"></div>
            <div>
              <p className="font-bold text-slate-400">Status</p>
              <p className="text-emerald-400 mt-0.5 font-semibold flex items-center gap-1 justify-center">
                <ShieldCheck size={12} />
                Active
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Form Skeletons */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-900/60 lg:col-span-2 flex flex-col gap-6">
          <h3 className="font-bold text-slate-200 text-sm border-b border-slate-900 pb-3">
            Account Specifications
          </h3>

          <form className="space-y-4 text-xs" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400 flex items-center gap-1.5">
                  <User size={14} /> Full Name
                </label>
                <input
                  type="text"
                  defaultValue={user?.name}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none"
                  disabled
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-400 flex items-center gap-1.5">
                  <Mail size={14} /> Email Address
                </label>
                <input
                  type="email"
                  defaultValue={user?.email}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-100 outline-none"
                  disabled
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-400 flex items-center gap-1.5">
                <Calendar size={14} /> Created At
              </label>
              <input
                type="text"
                defaultValue={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-slate-500 outline-none"
                disabled
              />
            </div>

            <div className="border-t border-slate-900 pt-6 flex flex-col gap-4">
              <h4 className="font-bold text-slate-300 text-xs flex items-center gap-1.5">
                <Key size={14} /> Credentials Security
              </h4>
              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-900/60 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-300 text-xs">Password Status</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Password has been securely hashed on servers.</p>
                </div>
                <button
                  type="button"
                  onClick={() => alert('Phase 1: Update Password skeleton clicked')}
                  className="px-4 py-2 bg-slate-800 border border-slate-700/80 hover:bg-slate-700 hover:text-white text-slate-300 font-semibold rounded-xl text-xs transition-all cursor-pointer"
                >
                  Change Password
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </LayoutWrapper>
  );
}
