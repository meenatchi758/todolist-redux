// src/components/TodoItem.jsx
import React from "react";
import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../redux/todosSlice";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <li
      style={{
        margin: "0.5rem 0",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "1rem",
      }}
    >
      <span
        onClick={() => dispatch(toggleTodo(todo.id))}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
          flex: 1,
          textAlign: "left",
        }}
      >
        {todo.text}
      </span>
      <button onClick={() => dispatch(deleteTodo(todo.id))} style={{ padding: "0.3rem 0.6rem" }}>
        ❌
      </button>
    </li>
  );
}
