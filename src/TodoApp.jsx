import React, { useState, useRef, useEffect } from "react";
import TodoForm from "./component/Todoform";
import TodoItem from "./component/TodoItem";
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

  // Auto focus input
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

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-6">
        ✅ React Todo List
      </h2>

      <TodoForm
        input={input}
        setInput={setInput}
        handleAdd={handleAdd}
        editId={editId}
        inputRef={inputRef}
      />

      <ul className="mt-6">
        {todos.length === 0 ? (
          <p className="text-gray-500 text-center">No tasks yet. Add one! 🚀</p>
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
    </div>
  );
}

export default TodoApp;
