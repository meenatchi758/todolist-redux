import React from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

export default function App() {
  return (
    <div className="app">
      <h1>Redux Todo List</h1>
      <TodoForm />
      <TodoList />
    </div>
  );
}
