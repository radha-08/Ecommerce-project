import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "./ToastManager";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const { show } = useToast();

  const logout = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    localStorage.removeItem("user");
    setUser(null);
    show('Logged out successfully', 'success');
    navigate("/", { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg shadow-sm border-bottom border-light" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="container">
        {/* Brand Logo */}
   <Link className="navbar-brand d-flex align-items-center fw-bold text-white" to="/">
  {/* White background container for the logo */}
  <div 
    className="me-3 d-flex align-items-center justify-content-center rounded-circle shadow-lg"
    style={{
      width: '56px',
      height: '56px',
      background: '#050505ff', 
      color:'white',
      padding: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
    }}
  >
    <img 
      src="./Logo.png" 
      alt="AppleRocket" 
      className="img-fluid rounded-circle"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain'
      }}
    />
  </div>

  {/* Optional: If you want a larger standalone logo without the small icon */}
  {/* Uncomment below and comment out the above block if preferred */}
  {/*
  <img 
    src="/apple-rocket-logo.png" 
    alt="AppleRocket" 
    width="140" 
    className="img-fluid" 
    style={{ 
      maxHeight: '50px',
      background: '#ffffff',
      padding: '8px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }} 
  />
  */}
</Link>

        {/* Toggler for Mobile */}
        <button 
          className="navbar-toggler border-0 text-white" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link 
                className="nav-link text-white px-4 py-2 rounded-pill transition-all" 
                to="/"
                style={{ 
                  fontWeight: '500',
                  opacity: '0.9',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.opacity = '1'}
                onMouseLeave={(e) => e.target.style.opacity = '0.9'}
              >
                <i className="bi bi-house-door-fill me-2"></i>Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className="nav-link text-white px-4 py-2 rounded-pill transition-all" 
                to="/products"
                style={{ 
                  fontWeight: '500',
                  opacity: '0.9',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.opacity = '1';
                  e.target.style.background = 'rgba(255,255,255,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.opacity = '0.9';
                  e.target.style.background = 'transparent';
                }}
              >
                <i className="bi bi-box-seam me-2"></i>Products
              </Link>
            </li>
          </ul>

          {/* User Section */}
          <ul className="navbar-nav ms-auto align-items-center">
            {user ? (
              <li className="nav-item dropdown">
                <button 
                  className="btn btn-transparent text-white d-flex align-items-center dropdown-toggle fw-medium px-3 py-2 rounded-pill shadow-sm"
                  type="button"
                  id="userDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.25)'}
                  onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.15)'}
                >
                  <i className="bi bi-person-circle fs-4 me-2"></i>
                  <span className="d-none d-md-inline">{user.username}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 mt-2" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                  <li>
                    <div className="dropdown-header text-muted small px-3 py-2">
                      Signed in as
                    </div>
                  </li>
                  <li>
                    <div className="px-3 py-2 fw-semibold">{user.username}</div>
                  </li>
                  <li>
                    <div className="dropdown-item text-muted small px-3">{user.email}</div>
                  </li>
                  <li><hr className="dropdown-divider my-2" /></li>
                  <li>
                    <button 
                      type="button" 
                      className="dropdown-item text-danger fw-medium px-3 py-2"
                      onClick={logout}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i>Logout
                    </button>
                  </li>
                </ul>
              </li>
            ) : (
              <>
                <li className="nav-item me-2">
                  <Link 
                    className="nav-link btn btn-outline-light rounded-pill px-4 py-2 fw-medium shadow-sm"
                    to="/login"
                    style={{ borderWidth: '2px' }}
                  >
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    <span className="d-none d-sm-inline">Login</span>
                    <span className="d-sm-none">Login</span>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className="nav-link btn btn-light text-primary rounded-pill px-4 py-2 fw-medium shadow-sm"
                    to="/signup"
                  >
                    <i className="bi bi-person-plus me-2"></i>
                    <span className="d-none d-sm-inline">Sign Up</span>
                    <span className="d-sm-none">Sign Up</span>
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}