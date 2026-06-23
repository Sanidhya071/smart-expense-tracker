import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtext?: string;
  icon?: React.ReactNode;
  variant?: 'indigo' | 'emerald' | 'crimson' | 'amber' | 'slate';
  loading?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtext,
  icon,
  variant = 'slate',
  loading = false,
}) => {
  const getColors = () => {
    switch (variant) {
      case 'indigo':
        return {
          iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          glow: 'group-hover:shadow-indigo-500/5',
        };
      case 'emerald':
        return {
          iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          glow: 'group-hover:shadow-emerald-500/5',
        };
      case 'crimson':
        return {
          iconBg: 'bg-red-500/10 text-red-400 border-red-500/20',
          glow: 'group-hover:shadow-red-500/5',
        };
      case 'amber':
        return {
          iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          glow: 'group-hover:shadow-amber-500/5',
        };
      default:
        return {
          iconBg: 'bg-slate-800/50 text-slate-400 border-slate-700/30',
          glow: 'group-hover:shadow-slate-500/5',
        };
    }
  };

  const colors = getColors();

  if (loading) {
    return (
      <div className="glass-panel p-6 rounded-2xl border border-slate-900 animate-pulse">
        <div className="flex justify-between items-start mb-4">
          <div className="h-4 bg-slate-800 rounded w-24"></div>
          <div className="w-10 h-10 rounded-xl bg-slate-800"></div>
        </div>
        <div className="h-8 bg-slate-800 rounded w-32 mb-2"></div>
        <div className="h-3 bg-slate-800 rounded w-20"></div>
      </div>
    );
  }

  return (
    <div className={`glass-panel p-6 rounded-2xl border border-slate-900/60 hover:border-slate-800 transition-all duration-300 group hover:shadow-2xl hover:-translate-y-0.5 ${colors.glow}`}>
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</span>
        {icon && (
          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${colors.iconBg}`}>
            {icon}
          </div>
        )}
      </div>
      <div>
        <h3 className="text-2xl md:text-3xl font-bold text-slate-100 tracking-tight mb-1">
          {value}
        </h3>
        {subtext && (
          <p className="text-xs text-slate-400 font-medium">
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
