import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Compass, Moon, Menu, X, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AuthModal from "./AuthModal";
import "./Navbar.css";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Voyage Recommender", path: "/recommender" },
    { name: "Forgotten History", path: "/history" },
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled glass-panel" : ""}`}>
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo">
          <Moon className="logo-icon" size={28} />
          <span className="logo-text gradient-text">Culturo</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-menu-desktop">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
            >
              {link.name}
            </Link>
          ))}
          
          {user ? (
            <div className="user-profile-nav">
              <span className="user-name-tag"><User size={16}/> {user.name}</span>
              <button className="btn btn-secondary nav-btn sign-out-btn" onClick={logout}>Sign Out</button>
            </div>
          ) : (
            <button className="btn btn-secondary nav-btn" onClick={() => setIsAuthModalOpen(true)}>
              Sign In
            </button>
          )}

          <Link to="/recommender" className="btn btn-primary nav-btn">
            <Compass size={18} />
            Plan Voyage
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`navbar-menu-mobile glass-panel ${isMobileMenuOpen ? "open" : ""}`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`nav-link-mobile ${location.pathname === link.path ? "active" : ""}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        <Link
          to="/recommender"
          className="btn btn-primary"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Compass size={18} />
          Plan Voyage
        </Link>
        
        {user ? (
          <button className="btn btn-secondary mt-3" onClick={() => { logout(); setIsMobileMenuOpen(false); }}>
            Sign Out ({user.name})
          </button>
        ) : (
          <button className="btn btn-secondary mt-3" onClick={() => { setIsAuthModalOpen(true); setIsMobileMenuOpen(false); }}>
            Sign In
          </button>
        )}
      </div>

      {/* Render Auth Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </nav>
  );
};

export default Navbar;
