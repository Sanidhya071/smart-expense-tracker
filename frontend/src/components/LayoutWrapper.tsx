'use client';

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Sidebar } from './Sidebar';

export const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-slate-950 text-slate-100 flex-col gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-500/20 rounded-full"></div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="text-sm font-medium text-slate-400 animate-pulse">Loading secure workspace...</p>
      </div>
    );
  }

  // If auth checks have completed and there's no user, AuthContext redirects to /login.
  // We only render layout and children when user exists to prevent UI flashes.
  if (!user) {
    return null;
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-950">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <div className="p-6 md:p-8 lg:p-10 w-full max-w-7xl mx-auto flex-1 flex flex-col">
          {children}
        </div>
      </main>
    </div>
  );
};
export default LayoutWrapper;
