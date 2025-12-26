import React, { useState, useEffect } from "react";

export default function ProductForm({ initial = {}, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
    image: "",
    ...initial
  });
  const [errors, setErrors] = useState({});

  useEffect(()=>{
    setForm(f=>({ ...f, ...initial }));
  },[initial]);

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.title) errs.title = 'Title required';
    if (!form.price) errs.price = 'Price required';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSave({ ...form, price: Number(form.price) });
  };

  return (
    <form className="p-3" onSubmit={submit}>
      <div className="mb-2">
        <input aria-label="title" className={`form-control ${errors.title? 'is-invalid':''}`} placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
        {errors.title && <div className="invalid-feedback">{errors.title}</div>}
      </div>
      <div className="mb-2">
        <input aria-label="price" className={`form-control ${errors.price? 'is-invalid':''}`} placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} />
        {errors.price && <div className="invalid-feedback">{errors.price}</div>}
      </div>
      <div className="mb-2">
        <input className="form-control" placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} />
      </div>
      <div className="mb-2">
        <input className="form-control" placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} />
      </div>
      <div className="mb-2">
        <textarea className="form-control" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
      </div>
      <div>
        <button className="btn btn-success me-2" type="submit">Save</button>
        <button className="btn btn-secondary" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
