import React, { useState, useEffect } from 'react';
import { Activity, Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <a href="#" className="logo">
          <Activity size={32} color="#1E88E5" />
          Advance <span>Rehab</span>
        </a>

        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#specialties">Specialties</a>
          <a href="#testimonials">Reviews</a>
          <a href="#book" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>
            Book Now
          </a>
        </nav>

        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Sleek Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`}>
        <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
        <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
        <a href="#specialties" onClick={() => setMobileMenuOpen(false)}>Specialties</a>
        <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
        <a href="#book" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)} style={{ textAlign: 'center' }}>Book Appointment</a>
      </div>
    </header>
  );
};

export default Header;
