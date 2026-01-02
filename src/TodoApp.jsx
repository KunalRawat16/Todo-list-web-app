import React, { useState, useRef, useEffect } from "react";
import TodoForm from "./component/TodoForm";
import TodoItem from "./component/TodoItem";
import { FaTasks } from "react-icons/fa"; // For the header icon
import "./App.css";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("todos")) || [];     
      setTodos(saved);
    } catch (err) {
      console.error("Error loading todos", err);
      setTodos([]);
    }
  }, []);

  useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Auto-focus input
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (input.trim() === "") return;

    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: input } : todo
        )
      );
      setEditId(null);
    } else {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    }

    setInput("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEdit = (id) => {
    const todo = todos.find((t) => t.id === id);
    setInput(todo.text);
    setEditId(id);
    inputRef.current.focus();
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleClearAll = () => {
    setTodos([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="max-w-lg w-full mx-auto mt-10 p-6 bg-white rounded-2xl shadow-2xl transform transition-all duration-300 hover:scale-105">
        {/* Header */}
        <div className="text-center mb-6">
          <FaTasks className="text-4xl text-blue-500 mx-auto mb-2" />
          <h1 className="text-3xl font-bold text-gray-800">TaskMaster</h1>
          <p className="text-gray-600 text-sm">Stay organized, get things done! 🚀</p>
        </div>

        <TodoForm
          input={input}
          setInput={setInput}
          handleAdd={handleAdd}
          editId={editId}
          inputRef={inputRef}
        />

        {/* Todo List */}
        <ul className="mt-6 space-y-3">
          {todos.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No tasks yet. Add one to get started! 🎯</p>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                handleToggle={handleToggle}
                handleEdit={handleEdit}
                handleDelete={handleDelete}
              />
            ))
          )}
        </ul>

        {/* Clear All Button */}
        {todos.length > 0 && (
          <div className="mt-6 text-center">
            <button
              onClick={handleClearAll}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              Clear All Tasks
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoApp;