import { Link, useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  const brand = "#17a2b8"; // single brand color for the whole page

  function hexToRgb(hex) {
    const s = hex.replace("#", "");
    const n = parseInt(s.length === 3 ? s.split("").map(c => c + c).join("") : s, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return `${r},${g},${b}`;
  }

  const brandRGB = hexToRgb(brand);

  return (
    <div
      className="bg-light min-vh-100 landing-theme"
      style={{ "--brand": brand }}
      role="region"
      aria-labelledby="landing-heading"
    >
      {/* Theme overrides to make all colors match --brand and refine borders/backgrounds */}
      <style>{`
        :root { --brand: ${brand}; --brand-rgb: ${brandRGB}; --card-border: rgba(var(--brand-rgb), 0.12); --bg-soft: rgba(var(--brand-rgb), 0.04); --glass: rgba(0,0,0,0.45); }

        .landing-theme { --brand: ${brand}; --brand-rgb: ${brandRGB}; }

        /* Color mapping */
        .landing-theme .text-info,
        .landing-theme .text-success,
        .landing-theme .text-warning { color: var(--brand) !important; }

        .landing-theme .bg-info,
        .landing-theme .bg-success,
        .landing-theme .bg-warning,
        .landing-theme .btn-info,
        .landing-theme .btn-success,
        .landing-theme .btn-warning {
          background-color: var(--brand) !important;
          border-color: var(--brand) !important;
          color: #fff !important;
        }

        /* Soft backgrounds and subtle borders for cards */
        .landing-theme .card,
        .landing-theme .feature-card,
        .landing-theme .testimonial-card {
          background: linear-gradient(180deg, rgba(var(--brand-rgb), 0.02), #fff);
          border: 1px solid var(--card-border);
        }

        .landing-theme .feature-card { border-top: 4px solid var(--brand) !important; }

        /* Make feature icons pop with a subtle gradient */
        .landing-theme .feature-icon {
          background: linear-gradient(135deg, rgba(var(--brand-rgb),0.95), rgba(0,0,0,0.06));
          box-shadow: 0 6px 18px rgba(var(--brand-rgb), 0.12);
          color: #fff;
        }

        /* CTA banner: gradient with subtle texture */
        .landing-theme .cta-banner {
          background: linear-gradient(90deg, var(--brand), rgba(8,105,122,0.95));
          border: 1px solid rgba(0,0,0,0.06);
        }

        /* Hero overlay improvements for readability */
        .landing-theme .hero-caption {
          text-shadow: 1px 1px 6px rgba(0,0,0,0.6);
        }
        .landing-theme .carousel-img { filter: saturate(0.95) contrast(0.98); }

        /* Search and quick-cat: softer background on hover */
        .landing-theme .hero-search { background: rgba(255,255,255,0.95); border: 1px solid rgba(0,0,0,0.06); }
        .landing-theme .quick-cat:hover { background: rgba(var(--brand-rgb),0.08); border-color: rgba(var(--brand-rgb),0.12); color: var(--brand); }

        /* Slightly raised hover effect */
        .landing-theme .hover-lift { transition: transform .18s ease, box-shadow .18s ease; }
        .landing-theme .hover-lift:hover { transform: translateY(-6px); box-shadow: 0 18px 40px rgba(0,0,0,0.08); }

        /* Reduce intensity for star icons (testimonial) */
        .landing-theme .text-warning { color: rgba(255,193,7,0.95) !important; }
      `}</style>

      {/* Hero Carousel */}
      <div id="heroCarousel" className="carousel slide hero-carousel" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80" className="d-block w-100 carousel-img" alt="Shopping bags" />
            <div className="carousel-caption d-md-block hero-caption">
              <h1 className="display-4 fw-bold text-white mb-3" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.5)'}}>Fresh Finds & Trending Picks</h1>
              <p className="lead text-white mb-4" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.5)'}}>Explore curated products from top categories.</p>
              <Link to="/products" className="btn btn-light btn-lg fw-semibold"><i className="bi bi-cart-fill me-2"></i>Shop Now</Link>
            </div>
          </div>
          <div className="carousel-item">
            <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1400&q=80" className="d-block w-100 carousel-img" alt="Electronics" />
            <div className="carousel-caption d-md-block hero-caption">
              <h1 className="display-4 fw-bold text-white mb-3" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.5)'}}>Electronics & Accessories</h1>
              <p className="lead text-white mb-4" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.5)'}}>High quality models and great deals.</p>
              <Link to="/products" className="btn btn-light btn-lg fw-semibold"><i className="bi bi-tv me-2"></i>Browse Electronics</Link>
            </div>
          </div>
          <div className="carousel-item">
            <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1400&q=80" className="d-block w-100 carousel-img" alt="Jewelry" />
            <div className="carousel-caption d-md-block hero-caption">
              <h1 className="display-4 fw-bold text-white mb-3" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.5)'}}>Jewelry & Fashion</h1>
              <p className="lead text-white mb-4" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.5)'}}>Find pieces to express yourself.</p>
              <Link to="/products" className="btn btn-light btn-lg fw-semibold"><i className="bi bi-gem me-2"></i>See Collections</Link>
            </div>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <div className="container mt-5">
        {/* Welcome Section */}
        <div className="p-5 bg-white rounded-4 shadow-lg border-0 mb-5 animate-fade-in">
          <h2 id="landing-heading" className="mb-3 display-5 fw-bold">Welcome to ProductHub</h2>
          <p className="mb-4 text-muted fs-5 lh-lg">Browse products from Fake Store API, add or edit your own, filter by category, and export your list with a click.</p>

          <form className="d-flex mb-4 gap-2" onSubmit={(e)=>{e.preventDefault(); const q = e.target.search.value.trim(); navigate('/products', { state: { q } }); }} role="search" aria-label="Landing search">
            <input name="search" aria-label="Search products" className="form-control form-control-lg hero-search border-2" placeholder="Search products, e.g. 'watch'" />
            <button type="submit" className="btn btn-info btn-lg fw-semibold" aria-label="Search"><i className="bi bi-search me-1"></i>Search</button>
          </form>

          <div className="d-flex flex-wrap gap-3 align-items-center">
            <span className="text-muted fw-semibold">Quick categories:</span>
            <button className="btn btn-info btn-sm fw-semibold quick-cat" aria-label="Filter Electronics" onClick={()=>{ navigate('/products', { state: { category: 'electronics' } }); }}>⚡ Electronics</button>
            <button className="btn btn-info btn-sm fw-semibold quick-cat" aria-label="Filter Jewelry" onClick={()=>{ navigate('/products', { state: { category: 'jewelery' } }); }}>💎 Jewelry</button>
            <button className="btn btn-info btn-sm fw-semibold quick-cat" aria-label="Filter Men's clothing" onClick={()=>{ navigate('/products', { state: { category: "men's clothing" } }); }}>👕 Men's clothing</button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="row mt-5 g-4 mb-5">
          <div className="col-md-4">
            <div className="card p-4 feature-card bg-white border-0 shadow-md h-100 hover-lift" style={{borderTop: '4px solid var(--brand)'}}>
              <div className="d-flex flex-column align-items-center text-center">
                <div className="feature-icon rounded-circle p-4 mb-3">
                  <i className="bi bi-rocket-takeoff fs-3 text-white"></i>
                </div>
                <h5 className="fw-bold mb-2">Fast Setup</h5>
                <p className="text-muted">Quickly get products from API and manage them locally.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 feature-card bg-white border-0 shadow-md h-100 hover-lift" style={{borderTop: '4px solid var(--brand)'}}>
              <div className="d-flex flex-column align-items-center text-center">
                <div className="feature-icon rounded-circle p-4 mb-3">
                  <i className="bi bi-shield-lock fs-3 text-white"></i>
                </div>
                <h5 className="fw-bold mb-2">Secure</h5>
                <p className="text-muted">Local signup/login and safe session handling.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 feature-card bg-white border-0 shadow-md h-100 hover-lift" style={{borderTop: '4px solid var(--brand)'}}>
              <div className="d-flex flex-column align-items-center text-center">
                <div className="feature-icon rounded-circle p-4 mb-3">
                  <i className="bi bi-file-earmark-arrow-down fs-3 text-white"></i>
                </div>
                <h5 className="fw-bold mb-2">Exportable</h5>
                <p className="text-muted">Export product lists to CSV with a click.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="row mt-5 g-4 mb-5">
          <div className="col-md-6">
            <div className="card p-4 testimonial-card bg-white border-0 shadow-md hover-lift">
              <div className="mb-3">
                <i className="bi bi-star-fill text-warning me-1"></i>
                <i className="bi bi-star-fill text-warning me-1"></i>
                <i className="bi bi-star-fill text-warning me-1"></i>
                <i className="bi bi-star-fill text-warning me-1"></i>
                <i className="bi bi-star-fill text-warning"></i>
              </div>
              <p className="mb-2 text-dark fw-semibold">"Great tool for prototyping product lists — love the export feature and quick add."</p>
              <small className="fw-semibold">— Alex P., Product Manager</small>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card p-4 testimonial-card bg-white border-0 shadow-md hover-lift">
              <div className="mb-3">
                <i className="bi bi-star-fill text-warning me-1"></i>
                <i className="bi bi-star-fill text-warning me-1"></i>
                <i className="bi bi-star-fill text-warning me-1"></i>
                <i className="bi bi-star-fill text-warning me-1"></i>
                <i className="bi bi-star-fill text-warning"></i>
              </div>
              <p className="mb-2 text-dark fw-semibold">"Simple, clean, and fast. The UI is pleasing and animations add a nice touch."</p>
              <small className="fw-semibold">— Maya S., Designer</small>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-5 cta-banner d-flex align-items-center justify-content-between text-white p-5 rounded-4 shadow-lg mb-5">
          <div>
            <h3 className="mb-2 text-white fw-bold">Ready to manage your catalog?</h3>
            <p className="mb-0 text-white-50">Sign up and start adding products — it's quick and free.</p>
          </div>
          <div>
            <Link to="/signup" className="btn btn-light btn-lg fw-semibold"><i className="bi bi-person-plus me-2"></i>Get Started</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
