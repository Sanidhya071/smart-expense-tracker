'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  CreditCard,
  DollarSign,
  PieChart,
  User as UserIcon,
  Settings as SettingsIcon,
  LogOut,
  Menu,
  X,
  Wallet
} from 'lucide-react';

interface SidebarLinkProps {
  href: string;
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick?: () => void;
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ href, label, icon, active, onClick }) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        active
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
          : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
      }`}
    >
      <div className={`transition-transform duration-200 group-hover:scale-110 ${active ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'}`}>
        {icon}
      </div>
      <span className="font-medium text-sm">{label}</span>
    </Link>
  );
};

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  const navigation = [
    { href: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { href: '/expenses', label: 'Expenses', icon: <CreditCard size={20} /> },
    { href: '/income', label: 'Income', icon: <DollarSign size={20} /> },
    { href: '/budgets', label: 'Budgets', icon: <PieChart size={20} /> },
    { href: '/profile', label: 'Profile', icon: <UserIcon size={20} /> },
    { href: '/settings', label: 'Settings', icon: <SettingsIcon size={20} /> },
  ];

  return (
    <>
      {/* Top navbar for mobile */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-indigo-600/10 border border-indigo-500/20 text-indigo-400">
            <Wallet size={20} className="animate-pulse" />
          </div>
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            SmartExpense
          </span>
        </div>
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-950/50"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Slide-out Overlay drawer for mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 w-64 bg-slate-950 border-r border-slate-900 z-50 flex flex-col justify-between py-6 px-4 transition-transform duration-300 transform md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:sticky md:h-screen md:w-64`}
      >
        <div className="flex flex-col gap-8">
          {/* Header/Logo */}
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-600/15 border border-indigo-500/30 text-indigo-400">
                <Wallet size={24} />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
                SmartExpense
              </span>
            </div>
            {/* Close button for mobile */}
            <button onClick={closeSidebar} className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900">
              <X size={18} />
            </button>
          </div>

          {/* User info card */}
          {user && (
            <div className="mx-2 p-4 rounded-2xl bg-slate-900/50 border border-slate-900 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="overflow-hidden">
                <h4 className="text-sm font-semibold text-slate-200 truncate">{user.name}</h4>
                <p className="text-xs text-slate-500 truncate">{user.email}</p>
              </div>
            </div>
          )}

          {/* Navigation links */}
          <nav className="flex flex-col gap-1.5">
            {navigation.map((link) => (
              <SidebarLink
                key={link.href}
                href={link.href}
                label={link.label}
                icon={link.icon}
                active={pathname === link.href}
                onClick={closeSidebar}
              />
            ))}
          </nav>
        </div>

        {/* Footer actions / Logout */}
        <div className="flex flex-col gap-2">
          <button
            onClick={() => {
              closeSidebar();
              logout();
            }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-rose-400 hover:bg-rose-950/20 hover:text-rose-300 transition-all duration-200 w-full group"
          >
            <div className="transition-transform duration-200 group-hover:scale-110">
              <LogOut size={20} />
            </div>
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};
