import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Todo from "./pages/Todo";
import Home from "./pages/Home";
import NewTodo from "./pages/NewTodo";

const App = () => {
  return (
    <BrowserRouter>
      <nav style={{ padding: "10px", background: "#eee" }} className="bg-red-200">
        <Link to="/">Home</Link>
      </nav>

      <Routes>
        <Route path="/" element={<NewTodo />} />
        <Route path="/todo" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;