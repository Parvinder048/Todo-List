import React, { useState, useEffect } from "react";
import Todoitem from "./Todoitem";

const defaultTodos = [
  { id: 1, title: "this is first Todo", status: "pending" },
  { id: 2, title: "this is second Todo", status: "pending" },
  { id: 3, title: "this is third Todo", status: "pending" },
  { id: 4, title: "this is fourth Todo", status: "pending" },
];

const Todolist = () => {
  const [inputValue, setInputValue] = useState("");
  const [todoData, setTodoData] = useState(() => {
    const stored = localStorage.getItem("todos");
    return stored ? JSON.parse(stored) : defaultTodos;
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoData));
  }, [todoData]);

  const addTodo = () => {
    if (!inputValue.trim()) return;
    const nextId = todoData.length > 0 ? todoData[todoData.length - 1].id + 1 : 1;
    setTodoData([...todoData, { id: nextId, title: inputValue.trim(), status: "pending" }]);
    setInputValue("");
  };

  const deleteTodo = (id) => setTodoData(todoData.filter((t) => t.id !== id));
  const updateTodo = (id, newTitle) =>
    setTodoData(todoData.map((t) => (t.id === id ? { ...t, title: newTitle } : t)));
  const doneTodo = (id) =>
    setTodoData(todoData.map((t) => (t.id === id ? { ...t, status: "done" } : t)));

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#e6f4ff", // <-- page background
        padding: "40px 20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new todo..."
            style={{
              flex: 1,
              fontSize: "18px",
              padding: "6px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <button
            onClick={addTodo}
            style={{
              fontSize: "18px",
              padding: "0 14px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </div>

        {todoData.map((todo) => (
          <Todoitem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            updateTodo={updateTodo}
            doneTodo={doneTodo}
          />
        ))}
      </div>
    </div>
  );
};

export default Todolist;
