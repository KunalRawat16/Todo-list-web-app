import React from "react";
import { FaPlus } from "react-icons/fa"; // For the add button icon

function TodoForm({ input, setInput, handleAdd, editId, inputRef }) {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-2 mt-6">
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Add a new task..."
        className="border border-gray-300 rounded-lg sm:rounded-l-lg sm:rounded-r-none px-4 py-3 w-full sm:w-2/3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
        aria-label="Task input"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg sm:rounded-r-lg sm:rounded-l-none transition-all duration-200 transform hover:scale-105 flex items-center gap-2"
        aria-label={editId ? "Update task" : "Add task"}
      >
        <FaPlus />
        {editId ? "Update" : "Add"}
      </button>
    </div>
  );
}

export default TodoForm;