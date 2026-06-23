'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { Wallet, ArrowRight, Shield, BarChart3, Target } from 'lucide-react';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading || user) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-slate-950 text-slate-100 flex-col gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-500/20 rounded-full"></div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="text-sm font-medium text-slate-400">Verifying session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between selection:bg-indigo-500/30">
      {/* Header */}
      <header className="px-6 py-5 max-w-7xl mx-auto w-full flex items-center justify-between border-b border-slate-900/60 sticky top-0 bg-slate-950/80 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-600/15 border border-indigo-500/30 text-indigo-400">
            <Wallet size={22} />
          </div>
          <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent">
            SmartExpense
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link
            href="/register"
            className="text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl transition-all shadow-md shadow-indigo-600/10"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero section */}
      <main className="max-w-7xl mx-auto px-6 py-16 md:py-24 flex-1 flex flex-col items-center justify-center text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-6 tracking-wide animate-pulse">
          ⚡ Secure Phase 1 MVP Foundation Running
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 max-w-3xl leading-[1.1]">
          Take Control of Your Finance with{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-indigo-600 bg-clip-text text-transparent">
            Smart Analytics
          </span>
        </h1>
        
        <p className="text-slate-400 text-base md:text-lg max-w-2xl mb-10 leading-relaxed">
          The smart expense and budget tracker built for students and young professionals. Log expenses, outline category budgets, and analyze spending patterns in real-time.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20 w-full max-w-md">
          <Link
            href="/register"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-indigo-600/20 group text-sm"
          >
            Create Free Account
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800/80 font-semibold px-8 py-4 rounded-xl transition-all text-sm"
          >
            Access Dashboard
          </Link>
        </div>

        {/* Feature widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          <div className="glass-panel p-6 rounded-2xl border border-slate-900/60 text-left flex flex-col gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <BarChart3 size={20} />
            </div>
            <h3 className="font-bold text-slate-200">Interactive Analytics</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Visualize monthly trends and category breakdowns via dynamic Recharts Area and Pie charts.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-900/60 text-left flex flex-col gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Target size={20} />
            </div>
            <h3 className="font-bold text-slate-200">Budget Controls</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Define category limits, trace remaining budget amounts, and toggle warnings when parameters are exceeded.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-900/60 text-left flex flex-col gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
              <Shield size={20} />
            </div>
            <h3 className="font-bold text-slate-200">Secure Core</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Protected routing session state coupled with industry-grade JWT session authentication cookies.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 text-center border-t border-slate-900/40 text-xs text-slate-600 max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© 2026 SmartExpense Tracker. Clean Architecture Phase 1 Foundation. All rights reserved.</p>
        <div className="flex gap-6">
          <span className="hover:text-slate-400 cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-slate-400 cursor-pointer transition-colors">Terms of Service</span>
        </div>
      </footer>
    </div>
  );
}
