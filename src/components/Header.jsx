import React from 'react';
import { 
  HiBars3, 
  HiMagnifyingGlass, 
  HiXMark, 
  HiPlus, 
  HiAdjustmentsHorizontal,
  HiSparkles
} from 'react-icons/hi2';

function Header({ 
  searchQuery, 
  setSearchQuery, 
  onOpenNewTaskModal, 
  onToggleSidebar,
  sortBy,
  setSortBy
}) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning ☀️';
    if (hour < 18) return 'Good Afternoon 🌤️';
    return 'Good Evening 🌙';
  };

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/60 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Left Section: Mobile Menu & Greeting */}
        <div className="flex items-center justify-between md:justify-start gap-3">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 transition-colors"
            aria-label="Toggle menu"
          >
            <HiBars3 className="w-6 h-6" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {formattedDate}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight">
              {getGreeting()}
            </h2>
          </div>

          <div className="md:hidden">
            <button
              onClick={onOpenNewTaskModal}
              className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-500/25 flex items-center justify-center"
            >
              <HiPlus className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Center & Right: Search, Filter, Add Task */}
        <div className="flex items-center gap-3 flex-1 md:max-w-xl">
          {/* Search Input Box */}
          <div className="relative flex-1">
            <HiMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks, descriptions, subtasks..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-slate-100 placeholder-slate-400 text-sm transition-all outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-200"
              >
                <HiXMark className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="relative hidden sm:block">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60 text-slate-300 text-xs font-semibold cursor-pointer focus:outline-none focus:border-indigo-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="priority">Priority</option>
              <option value="dueDate">Due Date</option>
              <option value="alphabetical">A - Z</option>
            </select>
            <HiAdjustmentsHorizontal className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          {/* Create Task Button (Desktop) */}
          <button
            onClick={onOpenNewTaskModal}
            className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium text-sm shadow-lg shadow-indigo-500/25 glow-indigo transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <HiPlus className="w-5 h-5" />
            <span>New Task</span>
          </button>
        </div>

      </div>
    </header>
  );
}

export default Header;
