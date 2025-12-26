
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup({ setUser }) {
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm: "" });
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const { username, email, password, confirm } = form;
    if (!username || !email || !password || !confirm) return alert('All fields are required');
    if (!/^\S+@\S+\.\S+$/.test(email)) return alert('Invalid email');
    if (password.length < 6) return alert('Password must be at least 6 chars');
    if (password !== confirm) return alert('Passwords mismatch');

    // store only necessary user info
    const user = { username, email };
    localStorage.setItem("signup", JSON.stringify({ username, email, password }));
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
    navigate("/products");
  };

  return (
    <div className="container mt-4">
      <div className="card mx-auto" style={{maxWidth:540}}>
        <div className="card-body">
          <h4 className="card-title">Create account</h4>
          <form onSubmit={submit}>
            <div className="mb-2">
              <input className="form-control" placeholder="Username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} />
            </div>
            <div className="mb-2">
              <input className="form-control" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
            </div>
            <div className="mb-2">
              <input className="form-control" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
            </div>
            <div className="mb-3">
              <input className="form-control" type="password" placeholder="Confirm Password" value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} />
            </div>
            <button className="btn btn-primary" type="submit">Sign Up</button>
          </form>
        </div>
      </div>
    </div>
  );
}
