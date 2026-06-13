import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/quiz", label: "Find My Stone" },
  { path: "/catalog", label: "Catalog" },
  { path: "/history", label: "History" },
];

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: "0 24px",
      height: 64,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: scrolled ? "rgba(6,4,14,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      transition: "all 0.3s ease",
    }}>
      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 32, height: 32,
          background: "linear-gradient(135deg, #9B5DE5, #C9A84C)",
          borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16,
        }}>💎</div>
        <span style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.2rem",
          fontWeight: 300,
          color: "var(--text-primary)",
          letterSpacing: "0.05em",
        }}>Ratnakar</span>
      </Link>

      {/* Desktop nav */}
      <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
        {navLinks.map(({ path, label }) => {
          const active = location.pathname === path;
          return (
            <Link key={path} to={path} style={{
              textDecoration: "none",
              padding: "6px 16px",
              borderRadius: 20,
              fontSize: "0.875rem",
              fontWeight: active ? 500 : 400,
              color: active ? "var(--gold)" : "var(--text-secondary)",
              background: active ? "rgba(201,168,76,0.1)" : "transparent",
              border: active ? "1px solid rgba(201,168,76,0.2)" : "1px solid transparent",
              transition: "all 0.2s ease",
            }}
              onMouseEnter={(e) => !active && (e.target.style.color = "var(--text-primary)")}
              onMouseLeave={(e) => !active && (e.target.style.color = "var(--text-secondary)")}
            >
              {label}
            </Link>
          );
        })}
        <Link to="/quiz" className="btn btn-primary" style={{ padding: "8px 20px", fontSize: "0.85rem", marginLeft: 8 }}>
          Get Reading ✦
        </Link>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: "none",
          background: "none", border: "none",
          color: "var(--text-primary)", cursor: "pointer",
          fontSize: 20, padding: 4,
        }}
        className="mobile-menu-btn"
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "absolute", top: 64, left: 0, right: 0,
          background: "rgba(6,4,14,0.97)",
          borderBottom: "1px solid var(--border)",
          padding: "16px 24px",
          display: "flex", flexDirection: "column", gap: 4,
        }}>
          {navLinks.map(({ path, label }) => (
            <Link key={path} to={path} style={{
              textDecoration: "none", padding: "12px 16px",
              color: location.pathname === path ? "var(--gold)" : "var(--text-secondary)",
              borderRadius: 8, fontSize: "0.95rem",
            }}>{label}</Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
