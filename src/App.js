
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Products from "./components/Products";
import RequireAuth from "./components/RequireAuth";
import ProductDetails from "./components/ProductDetails";

export default function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup setUser={setUser} />} />
        <Route path="/products" element={<RequireAuth user={user}><Products /></RequireAuth>} />
        <Route path="/products/:id" element={<RequireAuth user={user}><ProductDetails /></RequireAuth>} />
      </Routes>
    </BrowserRouter>
  );
}
