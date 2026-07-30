import React from 'react';
import { 
  HiSparkles, 
  HiCheckCircle, 
  HiStar, 
  HiCalendar, 
  HiSun, 
  HiMoon, 
  HiArrowPath,
  HiBriefcase,
  HiUser,
  HiHeart,
  HiBanknotes,
  HiShoppingCart,
  HiLightBulb,
  HiSquare3Stack3D
} from 'react-icons/hi2';
import { CATEGORIES } from '../constants/categories';

const categoryIcons = {
  all: HiSquare3Stack3D,
  work: HiBriefcase,
  personal: HiUser,
  health: HiHeart,
  finance: HiBanknotes,
  shopping: HiShoppingCart,
  ideas: HiLightBulb,
};

function Sidebar({ 
  activeFilter, 
  setActiveFilter, 
  activeCategory, 
  setActiveCategory, 
  todos, 
  isDarkMode, 
  setIsDarkMode,
  handleResetDefaultData,
  isOpen,
  setIsOpen
}) {
  const getCategoryCount = (catId) => {
    if (catId === 'all') return todos.length;
    return todos.filter(t => t.category === catId).length;
  };

  const getFilterCount = (filterId) => {
    const todayStr = new Date().toISOString().split('T')[0];
    switch (filterId) {
      case 'all': return todos.length;
      case 'today': return todos.filter(t => t.dueDate === todayStr && !t.completed).length;
      case 'pinned': return todos.filter(t => t.pinned).length;
      case 'completed': return todos.filter(t => t.completed).length;
      default: return 0;
    }
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
        />
      )}

      <aside className={`
        fixed lg:static top-0 left-0 bottom-0 z-50
        w-72 bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-xl border-r border-slate-800/60
        text-slate-300 flex flex-col justify-between p-5 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="space-y-6">
          {/* Brand Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 glow-indigo">
                <HiSparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl font-bold font-heading text-white tracking-wide flex items-center gap-1.5">
                  TaskFlow <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-semibold border border-indigo-500/30">PRO</span>
                </h1>
                <p className="text-xs text-slate-400">Master your focus</p>
              </div>
            </div>
          </div>

          {/* Quick Views */}
          <div className="space-y-1">
            <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Views</p>
            
            <button
              onClick={() => { setActiveFilter('all'); setActiveCategory('all'); setIsOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeFilter === 'all' && activeCategory === 'all'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-500/20'
                  : 'hover:bg-slate-800/60 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <HiSquare3Stack3D className="w-5 h-5 text-indigo-400" />
                <span>All Tasks</span>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">
                {getFilterCount('all')}
              </span>
            </button>

            <button
              onClick={() => { setActiveFilter('today'); setActiveCategory('all'); setIsOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeFilter === 'today'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-md shadow-amber-500/20'
                  : 'hover:bg-slate-800/60 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <HiCalendar className="w-5 h-5 text-amber-400" />
                <span>Due Today</span>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">
                {getFilterCount('today')}
              </span>
            </button>

            <button
              onClick={() => { setActiveFilter('pinned'); setActiveCategory('all'); setIsOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeFilter === 'pinned'
                  ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white shadow-md shadow-purple-500/20'
                  : 'hover:bg-slate-800/60 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <HiStar className="w-5 h-5 text-purple-400" />
                <span>Starred & Pinned</span>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">
                {getFilterCount('pinned')}
              </span>
            </button>

            <button
              onClick={() => { setActiveFilter('completed'); setActiveCategory('all'); setIsOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeFilter === 'completed'
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-md shadow-emerald-500/20'
                  : 'hover:bg-slate-800/60 text-slate-300 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <HiCheckCircle className="w-5 h-5 text-emerald-400" />
                <span>Completed</span>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-800 text-slate-400">
                {getFilterCount('completed')}
              </span>
            </button>
          </div>

          {/* Categories Section */}
          <div className="space-y-1 pt-2">
            <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Categories</p>
            {CATEGORIES.filter(c => c.id !== 'all').map((cat) => {
              const IconComponent = categoryIcons[cat.id] || HiBriefcase;
              const count = getCategoryCount(cat.id);
              const isSelected = activeCategory === cat.id && activeFilter === 'all';

              return (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setActiveFilter('all'); setIsOpen(false); }}
                  className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl font-medium text-sm transition-all ${
                    isSelected
                      ? 'bg-slate-800 text-white border border-slate-700/80 shadow-sm'
                      : 'hover:bg-slate-800/40 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className={`w-4 h-4 ${
                      cat.id === 'work' ? 'text-blue-400' :
                      cat.id === 'personal' ? 'text-purple-400' :
                      cat.id === 'health' ? 'text-emerald-400' :
                      cat.id === 'finance' ? 'text-amber-400' :
                      cat.id === 'shopping' ? 'text-rose-400' : 'text-cyan-400'
                    }`} />
                    <span>{cat.label}</span>
                  </div>
                  {count > 0 && (
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-800/80 text-slate-400">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Actions & Theme Switcher */}
        <div className="pt-4 border-t border-slate-800/80 space-y-3">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-800/40 hover:bg-slate-800 text-slate-300 text-sm font-medium transition-all"
          >
            <span className="flex items-center gap-2">
              {isDarkMode ? <HiSun className="w-5 h-5 text-amber-400" /> : <HiMoon className="w-5 h-5 text-indigo-400" />}
              {isDarkMode ? 'Light Interface' : 'Dark Interface'}
            </span>
            <span className="text-xs text-slate-500 font-mono">
              {isDarkMode ? 'DARK' : 'LIGHT'}
            </span>
          </button>

          <button
            onClick={handleResetDefaultData}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 transition-all"
            title="Reset to sample demo data"
          >
            <HiArrowPath className="w-4 h-4" />
            <span>Load Demo Tasks</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
