import React from "react";
import { FaEdit, FaTrash, FaCheckCircle } from "react-icons/fa"; // Icons for actions

function TodoItem({ todo, handleToggle, handleEdit, handleDelete }) {
  return (
    <li className="flex justify-between items-center bg-gray-50 hover:bg-gray-100 px-4 py-3 rounded-lg shadow-sm transition-all duration-200 transform hover:scale-102">
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => handleToggle(todo.id)}
          className="w-5 h-5 text-green-500 focus:ring-green-400"
          aria-label={`Mark ${todo.text} as ${todo.completed ? "incomplete" : "complete"}`}
        />
        <span
          className={`text-lg ${
            todo.completed
              ? "line-through text-gray-500 flex items-center gap-2"
              : "text-gray-800"
          } transition-all duration-200`}
        >
          {todo.completed && <FaCheckCircle className="text-green-500" />}
          {todo.text}
        </span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => handleEdit(todo.id)}
          className="text-blue-500 hover:text-blue-700 p-2 rounded-full hover:bg-blue-100 transition-all duration-200"
          aria-label="Edit task"
        >
          <FaEdit />
        </button>
        <button
          onClick={() => handleDelete(todo.id)}
          className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 transition-all duration-200"
          aria-label="Delete task"
        >
          <FaTrash />
        </button>
      </div>
    </li>
  );
}

export default TodoItem;