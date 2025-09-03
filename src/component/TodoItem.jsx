import React from "react";

function TodoItem({ todo, handleToggle, handleEdit, handleDelete }) {
  return (
    <li
      className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-lg shadow-sm mb-2"
    >
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => handleToggle(todo.id)}
          className="w-4 h-4"
        />
        <span
          className={`${
            todo.completed ? "line-through text-gray-500" : "text-gray-800"
          }`}
        >
          {todo.text}
        </span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => handleEdit(todo.id)}
          className="text-blue-500 hover:text-blue-700"
        >
          ✏️
        </button>
        <button
          onClick={() => handleDelete(todo.id)}
          className="text-red-500 hover:text-red-700"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
