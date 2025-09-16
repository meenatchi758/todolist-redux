// src/components/TodoForm.jsx
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/todosSlice";

export default function TodoForm() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    dispatch(addTodo(text));
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "1rem" }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task..."
        style={{ padding: "0.5rem", width: "250px" }}
      />
      <button type="submit" style={{ marginLeft: "10px", padding: "0.5rem 1rem" }}>
        Add
      </button>
    </form>
  );
}
