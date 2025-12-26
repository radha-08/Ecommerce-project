import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const LOCAL_KEY = 'products';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const products = JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
  const product = products.find(p => String(p.id) === String(id));

  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <div className="alert alert-warning d-inline-block px-5 py-4 shadow-sm">
          <h4>Product Not Found</h4>
          <p className="mb-0">The product you're looking for doesn't exist or has been removed.</p>
          <button className="btn btn-primary mt-3" onClick={() => navigate('/products')}>
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const deleteProduct = () => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    const list = products.filter(x => x.id !== product.id);
    localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
    navigate('/products');
  };

  const onImgError = (e) => {
    e.target.src = 'https://via.placeholder.com/400x500?text=No+Image';
  };

  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0 overflow-hidden" style={{ borderRadius: '16px' }}>
        <div className="row g-0">
          {/* Product Image */}
          <div className="col-lg-5 bg-light d-flex align-items-center justify-content-center p-4">
            <img
              src={product.image}
              onError={onImgError}
              className="img-fluid"
              alt={product.title}
              style={{
                maxHeight: '500px',
                objectFit: 'contain',
                borderRadius: '12px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            />
          </div>

          {/* Product Details */}
          <div className="col-lg-7">
            <div className="card-body p-5">
              <div className="d-flex justify-content-between align-items-start mb-4">
                <div>
                  <span className="badge bg-secondary fs-6 px-3 py-2">{product.category}</span>
                </div>
                <h2 className="display-6 fw-bold text-primary">${product.price}</h2>
              </div>

              <h1 className="h3 fw-bold mb-4 text-dark">{product.title}</h1>

              <p className="lead text-muted lh-lg mb-5" style={{ fontSize: '1.1rem' }}>
                {product.description}
              </p>

              <div className="d-flex flex-wrap gap-3">
                <button
                  className="btn btn-danger btn-lg px-5 py-3 shadow-sm hover-shadow-lg"
                  onClick={deleteProduct}
                  style={{ transition: 'all 0.3s ease' }}
                >
                  <i className="bi bi-trash me-2"></i>Delete Product
                </button>
                <button
                  className="btn btn-outline-secondary btn-lg px-5 py-3"
                  onClick={() => navigate('/products')}
                >
                  <i className="bi bi-arrow-left me-2"></i>Back to Products
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optional: Add subtle footer note */}
      <div className="text-center mt-5 text-muted small">
        Product ID: {product.id}
      </div>
    </div>
  );
}