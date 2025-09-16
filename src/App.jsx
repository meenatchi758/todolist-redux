// src/App.jsx
import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="app" style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>Redux Todo List</h1>
      <TodoForm />
      <TodoList />
    </div>
  );
}
