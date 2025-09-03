import React from "react";

function TodoForm({ input, setInput, handleAdd, editId, inputRef }) {
  return (
    <div className="flex justify-center mt-6">
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a task..."
        className="border border-gray-300 rounded-l-lg px-3 py-2 w-2/3 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-r-lg transition"
      >
        {editId ? "Update" : "Add"}
      </button>
    </div>
  );
}

export default TodoForm;
