import React, { useState } from 'react';
import { 
  HiCheck, 
  HiStar, 
  HiOutlineStar, 
  HiPencilSquare, 
  HiTrash, 
  HiCalendar, 
  HiChevronDown, 
  HiChevronUp,
  HiCheckCircle,
  HiOutlineCheckCircle
} from 'react-icons/hi2';
import { CATEGORIES, PRIORITIES } from '../constants/categories';

function TaskItem({ 
  todo, 
  onToggleComplete, 
  onTogglePin, 
  onEditTask, 
  onDeleteTask,
  onToggleSubtask 
}) {
  const [isSubtasksExpanded, setIsSubtasksExpanded] = useState(false);

  const categoryObj = CATEGORIES.find(c => c.id === todo.category) || CATEGORIES[1];
  const priorityObj = PRIORITIES[todo.priority] || PRIORITIES.medium;

  const totalSubtasks = todo.subtasks?.length || 0;
  const completedSubtasks = todo.subtasks?.filter(s => s.completed).length || 0;

  const isOverdue = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date(new Date().setHours(0,0,0,0));
  const isToday = todo.dueDate === new Date().toISOString().split('T')[0];

  return (
    <li className={`
      glass-panel rounded-2xl p-4 sm:p-5 transition-all duration-300 group
      border ${todo.pinned ? 'border-purple-500/40 bg-purple-500/5' : 'border-slate-800/60 bg-slate-900/40'}
      ${todo.completed ? 'opacity-70 bg-slate-900/20' : 'hover:border-slate-700/80 hover:shadow-xl'}
    `}>
      <div className="flex items-start justify-between gap-3 sm:gap-4">
        {/* Checkbox Trigger */}
        <button
          onClick={() => onToggleComplete(todo.id)}
          className={`
            mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200
            ${todo.completed 
              ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30' 
              : 'border-2 border-slate-600 group-hover:border-indigo-400 hover:scale-110'
            }
          `}
          aria-label={todo.completed ? "Mark as active" : "Mark as completed"}
        >
          {todo.completed && <HiCheck className="w-4 h-4 stroke-[3]" />}
        </button>

        {/* Task Details Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            {/* Title */}
            <h4 className={`text-base sm:text-lg font-semibold tracking-tight transition-all ${
              todo.completed ? 'line-through text-slate-500 font-normal' : 'text-slate-100'
            }`}>
              {todo.text}
            </h4>

            {/* Category Tag */}
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700`}>
              {categoryObj.label}
            </span>

            {/* Priority Badge */}
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${priorityObj.badgeBg}`}>
              {priorityObj.label.split(' ')[0]}
            </span>
          </div>

          {/* Optional Description */}
          {todo.description && (
            <p className={`text-xs sm:text-sm mt-1 line-clamp-2 ${todo.completed ? 'text-slate-600' : 'text-slate-400'}`}>
              {todo.description}
            </p>
          )}

          {/* Metadata Row: Due Date & Subtask indicator */}
          <div className="flex items-center gap-4 mt-3 text-xs text-slate-400 flex-wrap">
            {todo.dueDate && (
              <span className={`flex items-center gap-1 font-medium ${
                isOverdue ? 'text-rose-400 font-bold' : isToday ? 'text-amber-400 font-semibold' : 'text-slate-400'
              }`}>
                <HiCalendar className="w-4 h-4" />
                {isOverdue ? `Overdue: ${todo.dueDate}` : isToday ? 'Due Today' : todo.dueDate}
              </span>
            )}

            {totalSubtasks > 0 && (
              <button
                onClick={() => setIsSubtasksExpanded(!isSubtasksExpanded)}
                className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-800/80 hover:bg-slate-800 text-indigo-400 font-medium transition-colors"
              >
                <span>{completedSubtasks}/{totalSubtasks} subtasks</span>
                {isSubtasksExpanded ? <HiChevronUp className="w-3.5 h-3.5" /> : <HiChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          {/* Subtasks Accordion Checklist */}
          {totalSubtasks > 0 && isSubtasksExpanded && (
            <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2">
              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden mb-2">
                <div 
                  className="bg-indigo-500 h-full transition-all duration-300"
                  style={{ width: `${(completedSubtasks / totalSubtasks) * 100}%` }}
                />
              </div>

              {todo.subtasks.map((st) => (
                <div 
                  key={st.id}
                  onClick={() => onToggleSubtask(todo.id, st.id)}
                  className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer hover:text-white group/st"
                >
                  {st.completed ? (
                    <HiCheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <HiOutlineCheckCircle className="w-4 h-4 text-slate-500 group-hover/st:text-indigo-400 flex-shrink-0" />
                  )}
                  <span className={st.completed ? 'line-through text-slate-500' : ''}>
                    {st.text}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Action Icons: Pin, Edit, Delete */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => onTogglePin(todo.id)}
            className={`p-1.5 rounded-lg transition-all ${
              todo.pinned 
                ? 'text-amber-400 bg-amber-400/10' 
                : 'text-slate-500 hover:text-amber-400 hover:bg-slate-800'
            }`}
            title={todo.pinned ? "Unpin task" : "Pin task to top"}
          >
            {todo.pinned ? <HiStar className="w-4 h-4" /> : <HiOutlineStar className="w-4 h-4" />}
          </button>

          <button
            onClick={() => onEditTask(todo)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-slate-800 transition-all"
            title="Edit Task"
          >
            <HiPencilSquare className="w-4 h-4" />
          </button>

          <button
            onClick={() => onDeleteTask(todo.id)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-all"
            title="Delete Task"
          >
            <HiTrash className="w-4 h-4" />
          </button>
        </div>
      </div>
    </li>
  );
}

export default TaskItem;
