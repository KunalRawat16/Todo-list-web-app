import React from 'react';
import { 
  HiCheckCircle, 
  HiClock, 
  HiExclamationTriangle, 
  HiChartBar,
  HiFire
} from 'react-icons/hi2';

function StatsOverview({ todos }) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const pending = total - completed;
  const highPriority = todos.filter(t => t.priority === 'high' && !t.completed).length;
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Metric 1: Total Tasks */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between border border-slate-800/60 bg-slate-900/40 relative overflow-hidden group hover:border-slate-700/80 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Tasks</span>
          <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20 group-hover:scale-110 transition-transform">
            <HiChartBar className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <span className="text-2xl sm:text-3xl font-extrabold text-white font-heading">{total}</span>
          <span className="text-xs text-slate-400 ml-2">in dashboard</span>
        </div>
      </div>

      {/* Metric 2: Completion Percentage */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between border border-slate-800/60 bg-slate-900/40 relative overflow-hidden group hover:border-slate-700/80 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Progress</span>
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 group-hover:scale-110 transition-transform">
            <HiCheckCircle className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-heading">{completionPercentage}%</span>
            <span className="text-xs text-emerald-400 font-semibold">{completed}/{total} done</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Metric 3: Pending Tasks */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between border border-slate-800/60 bg-slate-900/40 relative overflow-hidden group hover:border-slate-700/80 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">In Progress</span>
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20 group-hover:scale-110 transition-transform">
            <HiClock className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <span className="text-2xl sm:text-3xl font-extrabold text-white font-heading">{pending}</span>
          <span className="text-xs text-slate-400 ml-2">remaining</span>
        </div>
      </div>

      {/* Metric 4: High Priority */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between border border-slate-800/60 bg-slate-900/40 relative overflow-hidden group hover:border-slate-700/80 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">High Priority</span>
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center border border-rose-500/20 group-hover:scale-110 transition-transform">
            <HiFire className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3">
          <span className="text-2xl sm:text-3xl font-extrabold text-white font-heading">{highPriority}</span>
          <span className="text-xs text-rose-400 ml-2 font-medium">urgent tasks</span>
        </div>
      </div>
    </div>
  );
}

export default StatsOverview;
