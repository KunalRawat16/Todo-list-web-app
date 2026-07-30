import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsOverview from './components/StatsOverview';
import TodoList from './components/TodoList';
import TaskFormModal from './components/TaskFormModal';
import Toast from './components/Toast';
import { INITIAL_TODOS } from './constants/categories';
import { HiPlus, HiSparkles } from 'react-icons/hi2';

function TodoApp() {
  // Persistence state
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('taskflow_todos');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse saved todos', e);
    }
    return INITIAL_TODOS;
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('taskflow_theme') !== 'light';
  });

  // UI state
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Quick Inline Input
  const [quickTitle, setQuickTitle] = useState('');

  // Toast feedback
  const [toast, setToast] = useState(null);

  // Sync todos to localStorage
  useEffect(() => {
    localStorage.setItem('taskflow_todos', JSON.stringify(todos));
  }, [todos]);

  // Sync theme mode
  useEffect(() => {
    localStorage.setItem('taskflow_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Handle Quick Task Add
  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      text: quickTitle.trim(),
      description: '',
      category: activeCategory === 'all' ? 'work' : activeCategory,
      priority: 'medium',
      dueDate: activeFilter === 'today' ? new Date().toISOString().split('T')[0] : '',
      completed: false,
      pinned: false,
      subtasks: [],
      createdAt: new Date().toISOString(),
    };

    setTodos([newTask, ...todos]);
    setQuickTitle('');
    showToast('Task added successfully! 🎉', 'info');
  };

  // Save Task from Modal (Create or Edit)
  const handleSaveTaskModal = (taskData) => {
    const existingIndex = todos.findIndex(t => t.id === taskData.id);
    if (existingIndex > -1) {
      setTodos(todos.map(t => t.id === taskData.id ? taskData : t));
      showToast('Task updated successfully! ✨', 'info');
    } else {
      setTodos([taskData, ...todos]);
      showToast('New task created! 🚀', 'info');
    }
  };

  // Toggle Completion
  const handleToggleComplete = (id) => {
    setTodos(todos.map(t => {
      if (t.id === id) {
        const nextState = !t.completed;
        if (nextState) showToast('Task completed! Great job! 👏', 'complete');
        return { ...t, completed: nextState };
      }
      return t;
    }));
  };

  // Toggle Pin
  const handleTogglePin = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, pinned: !t.pinned } : t));
  };

  // Toggle Subtask
  const handleToggleSubtask = (todoId, subtaskId) => {
    setTodos(todos.map(t => {
      if (t.id === todoId && t.subtasks) {
        const updatedSubtasks = t.subtasks.map(st => 
          st.id === subtaskId ? { ...st, completed: !st.completed } : st
        );
        return { ...t, subtasks: updatedSubtasks };
      }
      return t;
    }));
  };

  // Delete Task with Undo capability
  const handleDeleteTask = (id) => {
    const taskToDelete = todos.find(t => t.id === id);
    setTodos(todos.filter(t => t.id !== id));
    if (taskToDelete) {
      showToast(`Deleted "${taskToDelete.text.slice(0, 20)}..."`, 'delete', taskToDelete);
    }
  };

  // Undo Delete
  const handleUndoDelete = (deletedTask) => {
    setTodos(prev => [deletedTask, ...prev]);
    showToast('Task restored!', 'info');
  };

  // Clear Completed Tasks
  const handleClearCompleted = () => {
    const active = todos.filter(t => !t.completed);
    setTodos(active);
    showToast('Cleared completed tasks!', 'info');
  };

  // Reset demo data
  const handleResetDefaultData = () => {
    setTodos(INITIAL_TODOS);
    showToast('Reset to demo task flow!', 'info');
  };

  // Toast trigger helper
  const showToast = (message, type = 'info', undoData = null) => {
    setToast({ message, type, undoData });
  };

  // Filtering Logic
  const filteredTodos = todos.filter(todo => {
    // 1. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchText = todo.text.toLowerCase().includes(q);
      const matchDesc = todo.description && todo.description.toLowerCase().includes(q);
      const matchSub = todo.subtasks && todo.subtasks.some(s => s.text.toLowerCase().includes(q));
      if (!matchText && !matchDesc && !matchSub) return false;
    }

    // 2. Category Filter
    if (activeCategory !== 'all' && todo.category !== activeCategory) {
      return false;
    }

    // 3. Quick Views Filter
    if (activeFilter === 'today') {
      const todayStr = new Date().toISOString().split('T')[0];
      return todo.dueDate === todayStr;
    }
    if (activeFilter === 'pinned') {
      return todo.pinned;
    }
    if (activeFilter === 'completed') {
      return todo.completed;
    }

    return true;
  });

  // Sorting Logic
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    if (sortBy === 'oldest') return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
    if (sortBy === 'priority') {
      const priorityMap = { high: 3, medium: 2, low: 1 };
      return (priorityMap[b.priority] || 0) - (priorityMap[a.priority] || 0);
    }
    if (sortBy === 'dueDate') {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    if (sortBy === 'alphabetical') return a.text.localeCompare(b.text);
    return 0;
  });

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Background Animated Ambient Lights */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/15 blur-[120px] animate-ambient-1" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[140px] animate-ambient-2" />
      </div>

      <div className="relative z-10 flex flex-1 w-full min-h-screen">
        {/* Navigation Sidebar */}
        <Sidebar
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          todos={todos}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          handleResetDefaultData={handleResetDefaultData}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />

        {/* Main Dashboard Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Header
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onOpenNewTaskModal={() => {
              setEditingTask(null);
              setIsTaskModalOpen(true);
            }}
            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
            {/* Analytics Dashboard */}
            <StatsOverview todos={todos} />

            {/* Quick Task Creation Card */}
            <div className="glass-panel p-3 sm:p-4 rounded-2xl border border-slate-800/80 bg-slate-900/40">
              <form onSubmit={handleQuickAdd} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0">
                  <HiSparkles className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={quickTitle}
                  onChange={(e) => setQuickTitle(e.target.value)}
                  placeholder="Quick add a new task... (press Enter)"
                  className="flex-1 bg-transparent border-none text-slate-100 placeholder-slate-500 text-sm sm:text-base focus:outline-none px-2"
                />
                <button
                  type="button"
                  onClick={() => {
                    setEditingTask(null);
                    setIsTaskModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors hidden sm:block"
                >
                  More Details
                </button>
                <button
                  type="submit"
                  disabled={!quickTitle.trim()}
                  className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:pointer-events-none text-white transition-all shadow-md shadow-indigo-600/30"
                >
                  <HiPlus className="w-5 h-5" />
                </button>
              </form>
            </div>

            {/* Task List Workspace */}
            <TodoList
              todos={sortedTodos}
              onToggleComplete={handleToggleComplete}
              onTogglePin={handleTogglePin}
              onEditTask={(task) => {
                setEditingTask(task);
                setIsTaskModalOpen(true);
              }}
              onDeleteTask={handleDeleteTask}
              onToggleSubtask={handleToggleSubtask}
              onClearCompleted={handleClearCompleted}
              onOpenNewTaskModal={() => {
                setEditingTask(null);
                setIsTaskModalOpen(true);
              }}
              activeFilter={activeFilter}
              activeCategory={activeCategory}
              searchQuery={searchQuery}
            />
          </main>
        </div>
      </div>

      {/* Task Create / Edit Modal */}
      <TaskFormModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSaveTask={handleSaveTaskModal}
        initialData={editingTask}
      />

      {/* Toast Feedback */}
      <Toast
        toast={toast}
        onClose={() => setToast(null)}
        onUndo={handleUndoDelete}
      />
    </div>
  );
}

export default TodoApp;