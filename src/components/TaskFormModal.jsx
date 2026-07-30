import React, { useState, useEffect, useRef } from 'react';
import { 
  HiXMark, 
  HiPlus, 
  HiTrash, 
  HiCalendar, 
  HiTag, 
  HiExclamationCircle,
  HiCheckCircle,
  HiOutlineCheckCircle
} from 'react-icons/hi2';
import { CATEGORIES } from '../constants/categories';

function TaskFormModal({ 
  isOpen, 
  onClose, 
  onSaveTask, 
  initialData = null 
}) {
  const [text, setText] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('work');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [subtasks, setSubtasks] = useState([]);
  const [newSubtaskInput, setNewSubtaskInput] = useState('');

  const titleInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setText(initialData.text || '');
        setDescription(initialData.description || '');
        setCategory(initialData.category || 'work');
        setPriority(initialData.priority || 'medium');
        setDueDate(initialData.dueDate || '');
        setSubtasks(initialData.subtasks ? [...initialData.subtasks] : []);
      } else {
        setText('');
        setDescription('');
        setCategory('work');
        setPriority('medium');
        setDueDate('');
        setSubtasks([]);
      }
      setTimeout(() => titleInputRef.current?.focus(), 100);
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleAddSubtask = () => {
    if (!newSubtaskInput.trim()) return;
    setSubtasks([
      ...subtasks,
      { id: Date.now(), text: newSubtaskInput.trim(), completed: false }
    ]);
    setNewSubtaskInput('');
  };

  const handleRemoveSubtask = (subId) => {
    setSubtasks(subtasks.filter(s => s.id !== subId));
  };

  const handleToggleSubtask = (subId) => {
    setSubtasks(subtasks.map(s => s.id === subId ? { ...s, completed: !s.completed } : s));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const taskPayload = {
      id: initialData ? initialData.id : Date.now(),
      text: text.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate,
      subtasks,
      completed: initialData ? initialData.completed : false,
      pinned: initialData ? initialData.pinned : false,
      createdAt: initialData ? initialData.createdAt : new Date().toISOString(),
    };

    onSaveTask(taskPayload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div 
        className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80">
          <h3 className="text-lg font-bold font-heading text-white">
            {initialData ? 'Edit Task Details' : 'Create New Task'}
          </h3>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <HiXMark className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Task Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Task Title <span className="text-rose-500">*</span>
            </label>
            <input
              ref={titleInputRef}
              type="text"
              required
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What needs to be accomplished?"
              className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700/80 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-white placeholder-slate-500 text-sm font-medium transition-all outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Description & Notes
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add relevant context, links, or instructions..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-white placeholder-slate-500 text-sm transition-all outline-none resize-none"
            />
          </div>

          {/* Category & Priority Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Category Select */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <HiTag className="w-4 h-4 text-indigo-400" /> Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-slate-200 text-sm focus:border-indigo-500 outline-none cursor-pointer"
              >
                {CATEGORIES.filter(c => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority Select */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <HiExclamationCircle className="w-4 h-4 text-amber-400" /> Priority Level
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-800/80 rounded-xl border border-slate-700/80">
                <button
                  type="button"
                  onClick={() => setPriority('low')}
                  className={`py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    priority === 'low'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Low
                </button>
                <button
                  type="button"
                  onClick={() => setPriority('medium')}
                  className={`py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    priority === 'medium'
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Medium
                </button>
                <button
                  type="button"
                  onClick={() => setPriority('high')}
                  className={`py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    priority === 'high'
                      ? 'bg-rose-500 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  High
                </button>
              </div>
            </div>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <HiCalendar className="w-4 h-4 text-purple-400" /> Due Date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-white text-sm focus:border-indigo-500 outline-none"
            />
          </div>

          {/* Subtasks Section */}
          <div className="space-y-3 pt-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Subtasks Checklist ({subtasks.filter(s => s.completed).length}/{subtasks.length})
            </label>
            
            {/* Input to add subtask */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newSubtaskInput}
                onChange={(e) => setNewSubtaskInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSubtask();
                  }
                }}
                placeholder="Add subtask step..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-800/50 border border-slate-700/60 text-slate-200 text-xs focus:border-indigo-500 outline-none"
              />
              <button
                type="button"
                onClick={handleAddSubtask}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-400 font-medium text-xs flex items-center gap-1 border border-slate-700"
              >
                <HiPlus className="w-4 h-4" /> Add
              </button>
            </div>

            {/* List of subtasks */}
            {subtasks.length > 0 && (
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {subtasks.map((st) => (
                  <div key={st.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-800/40 border border-slate-700/40 text-xs">
                    <button
                      type="button"
                      onClick={() => handleToggleSubtask(st.id)}
                      className="flex items-center gap-2 flex-1 text-left"
                    >
                      {st.completed ? (
                        <HiCheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      ) : (
                        <HiOutlineCheckCircle className="w-4 h-4 text-slate-500 flex-shrink-0" />
                      )}
                      <span className={st.completed ? 'line-through text-slate-500' : 'text-slate-300'}>
                        {st.text}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveSubtask(st.id)}
                      className="text-slate-500 hover:text-rose-400 p-1"
                    >
                      <HiTrash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-medium text-sm shadow-lg shadow-indigo-500/25 transition-all"
            >
              {initialData ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskFormModal;
