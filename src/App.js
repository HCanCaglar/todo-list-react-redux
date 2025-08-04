import "./App.less";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from "./components/bodies/MainPage";
import TodoDetail from "./components/bodies/TodoDetail";
export default function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" exact element={<MainPage />} />
        <Route path="/:todoId" exact element={<TodoDetail />} />
      </Routes>
    </div>
  );
}
