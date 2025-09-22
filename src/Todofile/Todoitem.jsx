import React, { useState } from "react";
import { MdOutlineDoneOutline, MdOutlineDeleteOutline } from "react-icons/md";
import { BsPencilSquare } from "react-icons/bs";

const Todoitem = ({ todo, deleteTodo, updateTodo, doneTodo }) => {
  const [editing, setEditing] = useState(false);
  const [inputValue, setInputValue] = useState(todo.title);

  return (
    <div
      style={{
        backgroundColor: todo.status === "done" ? "lightgreen" : "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 8px",
        border: "1px solid #ddd",
        borderRadius: "4px",
        minHeight: "45px",
      }}
    >
      {!editing ? (
        <span style={{ fontSize: "18px" }}>{todo.title}</span>
      ) : (
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{
            flex: 1,
            fontSize: "16px",
            marginRight: "8px",
            border: "1px solid #ccc",
            borderRadius: "3px",
            padding: "3px",
          }}
        />
      )}

      {editing ? (
        <button
          onClick={() => {
            updateTodo(todo.id, inputValue);
            setEditing(false);
          }}
          style={{
            fontSize: "14px",
            padding: "3px 8px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "3px",
          }}
        >
          Save
        </button>
      ) : (
        <div style={{ display: "flex" }}>
          <button onClick={() => doneTodo(todo.id)} style={{ width: "40px" }}>
            <MdOutlineDoneOutline size={20} color="green" />
          </button>
          <button onClick={() => setEditing(true)} style={{ width: "40px" }}>
            <BsPencilSquare size={18} />
          </button>
          <button onClick={() => deleteTodo(todo.id)} style={{ width: "40px" }}>
            <MdOutlineDeleteOutline size={20} color="red" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Todoitem;
