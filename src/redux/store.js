// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./todosSlice";  // ✅ no ../features nonsense

const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

export default store;
