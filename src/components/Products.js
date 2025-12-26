import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import ProductForm from "./ProductForm";
import ConfirmModal from "./ConfirmModal";
import { useToast } from "./ToastManager";

const LOCAL_KEY = "products";
const PAGE_SIZE = 8;

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [categories, setCategories] = useState([]);
  const [filterCat, setFilterCat] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const { show } = useToast();

  const [loading, setLoading] = useState(false);

  const location = useLocation();

  useEffect(()=>{
    const local = JSON.parse(localStorage.getItem(LOCAL_KEY));
    if (local && local.length) {
      setProducts(local);
    } else {
      fetchFromAPI();
    }
    fetchCategories();

    // accept initial search/category from navigation state (Landing quick actions)
    if (location && location.state) {
      if (location.state.q) { setSearch(location.state.q); setTimeout(()=>{ const el = document.querySelector('input[placeholder="Search by title"]'); if (el) el.focus(); }, 250); }
      if (location.state.category) setFilterCat(location.state.category);
      // clear state so it doesn't persist on further navigation
      try { window.history.replaceState({}, document.title); } catch(_){ }
    }
  },[]);

  useEffect(()=>{
    // simulate small entrance animation
    const el = document.querySelector('.container');
    if (el) el.classList.add('fade-in');
  },[]);

  useEffect(()=> setPage(1), [search, filterCat, sortBy]);

  const fetchFromAPI = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://fakestoreapi.com/products');
      const data = await res.json();
      const normalized = data.map(p=>({ ...p }));
      setProducts(normalized);
      localStorage.setItem(LOCAL_KEY, JSON.stringify(normalized));
      show('Products loaded from API','success');
    } catch (e) {
      show('Failed to fetch products from API','danger');
    } finally{ setLoading(false); }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch('https://fakestoreapi.com/products/categories');
      const data = await res.json();
      setCategories(data);
    } catch(e) {
      // ignore
    }
  };

  const saveToLocal = (list, msg) =>{
    setProducts(list);
    localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
    if (msg) show(msg,'success');
  };

  const addProduct = (p) => {
    const id = products.length ? Math.max(...products.map(x=>x.id||0))+1 : 1;
    const np = { id, ...p };
    const list = [np, ...products];
    saveToLocal(list,'Product added');
    setShowForm(false);
  };

  const updateProduct = (p) => {
    const list = products.map(x=> x.id === p.id ? p : x);
    saveToLocal(list,'Product updated');
    setEditing(null);
    setShowForm(false);
    navigate(`/products/${p.id}`);
  };

  const [toDelete, setToDelete] = useState(null);
  const deleteProduct = (p) => {
    setToDelete(p);
  };
  const confirmDelete = () => {
    if (!toDelete) return;
    const list = products.filter(x=> x.id !== toDelete.id);
    saveToLocal(list,'Product deleted');
    setToDelete(null);
  };
  const cancelDelete = () => setToDelete(null);

  const listFiltered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) &&
    (filterCat ? p.category === filterCat : true)
  );

  const listSorted = sortBy === 'price-asc' ? listFiltered.slice().sort((a,b)=>a.price-b.price)
    : sortBy === 'price-desc' ? listFiltered.slice().sort((a,b)=>b.price-a.price)
    : listFiltered;

  const total = listSorted.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const paged = listSorted.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const exportCSV = () => {
    const header = ['id','title','price','category','description','image'];
    const rows = products.map(p=>[p.id,p.title,p.price,p.category,p.description,p.image]);
    const csv = [header, ...rows].map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'products.csv';
    a.click();
    URL.revokeObjectURL(url);
    show('CSV exported','success');
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Products <span className="badge badge-theme ms-2">{total}</span></h3>
        <div>
          <button className="btn btn-outline-light btn-sm me-2" onClick={fetchFromAPI}><i className="bi bi-arrow-clockwise me-1"></i>Refresh</button>
          <button className="btn btn-primary btn-sm me-2" onClick={()=>{setEditing(null); setShowForm(true);}}><i className="bi bi-plus-lg me-1"></i>Add Product</button>
          <button className="btn btn-outline-secondary btn-sm" onClick={exportCSV}><i className="bi bi-file-earmark-arrow-down me-1"></i>Export</button>
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <input className="form-control" placeholder="Search by title" value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <div className="col-md-3 mb-2">
          <select className="form-control" value={filterCat} onChange={e=>setFilterCat(e.target.value)}>
            <option value="">All categories</option>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-md-3 mb-2">
          <select className="form-control" value={sortBy} onChange={e=>setSortBy(e.target.value)}>
            <option value="">Sort</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
          </select>
        </div>
      </div>

      {showForm && (
        <div className="card mb-3 shadow-sm slide-in">
          <div className="card-body">
            <ProductForm initial={editing||{}} onSave={(p)=> editing ? updateProduct(p) : addProduct(p)} onCancel={()=>{setShowForm(false); setEditing(null);}} />
          </div>
        </div>
      )}

      {loading && (
        <div className="spinner-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {/* Responsive grid for mobile and table for desktop */}
      <div className="mobile-only row g-3">
        {paged.map((p, idx)=> (
          <div key={p.id} className="col-12 col-sm-6 product-item" style={{animationDelay: `${idx*80}ms`}}>
            <div className="card product-card">
              <div className="row g-0">
                <div className="col-4">
                  <img src={p.image} alt={p.title} className="product-thumb rounded-start" loading="lazy" onError={(e)=>e.target.src='https://via.placeholder.com/300x300?text=No+Image'} />
                </div>
                <div className="col-8">
                  <div className="card-body py-2">
                    <h6 className="card-title mb-1">{p.title}</h6>
                    <p className="mb-1 small">${p.price} • {p.category}</p>
                    <div>
                      <Link className="btn btn-sm btn-outline-secondary me-1" to={`/products/${p.id}`}>View</Link>
                      <button className="btn btn-sm btn-primary me-1" onClick={()=>{setEditing(p); setShowForm(true);}}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={()=>deleteProduct(p)}>Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="desktop-only table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Title</th>
              <th>Price</th>
              <th>Category</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paged.map((p, idx)=> (
              <tr key={p.id} className="product-item" style={{animationDelay:`${idx*40}ms`}}>
                <td>
                  <div className="d-flex align-items-center">
                    <img 
                      src={p.image} 
                      alt={p.title} 
                      style={{ width: '50px', height: '50px', objectFit: 'contain', marginRight: '12px' }}
                      loading="lazy"
                      onError={(e)=>e.target.src='https://via.placeholder.com/300x300?text=No+Image'}
                    />
                    <Link to={`/products/${p.id}`}>{p.title}</Link>
                  </div>
                </td>
                <td>${p.price}</td>
                <td>{p.category}</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2" onClick={()=>{setEditing(p); setShowForm(true);}}>Edit</button>
                  <button className="btn btn-sm btn-danger me-2" onClick={()=>deleteProduct(p)}>Delete</button>
                  <Link className="btn btn-sm btn-outline-secondary" to={`/products/${p.id}`}>View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <div>Showing {Math.min((page-1)*PAGE_SIZE+1, total)} - {Math.min(page*PAGE_SIZE, total)} of {total}</div>
        <div>
          <button className="btn btn-sm btn-outline-secondary me-2" disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Prev</button>
          <button className="btn btn-sm btn-outline-secondary" disabled={page>=pages} onClick={()=>setPage(p=>p+1)}>Next</button>
        </div>
      </div>

      {total === 0 && <div className="alert alert-info">No products found.</div>}

      <ConfirmModal show={!!toDelete} title="Delete product" message={`Delete product: ${toDelete?.title}?`} onConfirm={confirmDelete} onCancel={cancelDelete} />
    </div>
  );
}