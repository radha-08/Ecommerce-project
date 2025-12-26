
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem("signup"));
    if (!saved || saved.username !== username || saved.password !== password)
      return alert("Invalid credentials");
    const user = { username: saved.username, email: saved.email };
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
    navigate("/products");
  };

  return (
    <div className="container mt-4">
      <div className="card mx-auto" style={{maxWidth:540}}>
        <div className="card-body">
          <h4 className="card-title">Login</h4>
          <form onSubmit={submit}>
            <div className="mb-2">
              <input className="form-control" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
            </div>
            <div className="mb-3">
              <input className="form-control" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
            </div>
            <button className="btn btn-primary" type="submit">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}
