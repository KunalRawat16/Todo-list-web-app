import React from 'react';
import TaskItem from './TaskItem';
import { HiPlus, HiSparkles, HiTrash, HiCheckBadge } from 'react-icons/hi2';

function TodoList({ 
  todos, 
  onToggleComplete, 
  onTogglePin, 
  onEditTask, 
  onDeleteTask, 
  onToggleSubtask,
  onClearCompleted,
  onOpenNewTaskModal,
  activeFilter,
  activeCategory,
  searchQuery
}) {
  const pinnedTodos = todos.filter(t => t.pinned);
  const regularTodos = todos.filter(t => !t.pinned);

  const completedCount = todos.filter(t => t.completed).length;

  if (todos.length === 0) {
    return (
      <div className="glass-panel rounded-3xl p-10 text-center border border-slate-800/80 bg-slate-900/40 my-6 flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20 shadow-inner">
          <HiSparkles className="w-8 h-8" />
        </div>
        <div className="max-w-md space-y-1">
          <h3 className="text-xl font-bold font-heading text-white">No tasks found</h3>
          <p className="text-sm text-slate-400">
            {searchQuery 
              ? `No matching tasks for "${searchQuery}". Try refining your search query.` 
              : activeFilter === 'completed'
              ? 'No completed tasks yet. Finish a task to see it here!'
              : activeFilter === 'pinned'
              ? 'No starred tasks. Pin important items to keep them accessible.'
              : 'Your workspace is clear! Time to create a new goal.'}
          </p>
        </div>
        <button
          onClick={onOpenNewTaskModal}
          className="mt-2 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-medium text-sm shadow-lg shadow-indigo-500/25 transition-all"
        >
          <HiPlus className="w-5 h-5" />
          <span>Add First Task</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Pinned Tasks Section */}
      {pinnedTodos.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 font-heading">
              Starred & Pinned Tasks ({pinnedTodos.length})
            </h3>
          </div>
          <ul className="space-y-3">
            {pinnedTodos.map(todo => (
              <TaskItem
                key={todo.id}
                todo={todo}
                onToggleComplete={onToggleComplete}
                onTogglePin={onTogglePin}
                onEditTask={onEditTask}
                onDeleteTask={onDeleteTask}
                onToggleSubtask={onToggleSubtask}
              />
            ))}
          </ul>
        </div>
      )}

      {/* Regular Tasks Section */}
      {regularTodos.length > 0 && (
        <div className="space-y-3">
          {pinnedTodos.length > 0 && (
            <div className="flex items-center gap-2 px-1 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
                All Tasks ({regularTodos.length})
              </h3>
            </div>
          )}
          <ul className="space-y-3">
            {regularTodos.map(todo => (
              <TaskItem
                key={todo.id}
                todo={todo}
                onToggleComplete={onToggleComplete}
                onTogglePin={onTogglePin}
                onEditTask={onEditTask}
                onDeleteTask={onDeleteTask}
                onToggleSubtask={onToggleSubtask}
              />
            ))}
          </ul>
        </div>
      )}

      {/* Footer Clear Completed Button */}
      {completedCount > 0 && (
        <div className="pt-4 flex items-center justify-between border-t border-slate-800/80">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <HiCheckBadge className="w-4 h-4 text-emerald-400" />
            {completedCount} task{completedCount > 1 ? 's' : ''} completed
          </span>
          <button
            onClick={onClearCompleted}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 transition-all"
          >
            <HiTrash className="w-3.5 h-3.5" />
            <span>Clear Completed</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default TodoList;
