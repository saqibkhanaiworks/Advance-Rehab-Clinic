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
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
        <a href="#" className="logo">
          <Activity size={32} color="#1E88E5" />
          Advance <span>Rehab</span>
        </a>

        <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#specialties" onClick={() => setMobileMenuOpen(false)}>Specialties</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
        </nav>

        <a href="#book" className="btn btn-primary" style={{ display: 'none', '@media(min-width: 768px)': { display: 'inline-flex' } }}>
          Book Now
        </a>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Basic Mobile Menu Styles - App.css Handles Base */}
      {mobileMenuOpen && (
        <div style={{ position: 'absolute', top: '80px', left: 0, right: 0, background: 'white', padding: '1rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#specialties" onClick={() => setMobileMenuOpen(false)}>Specialties</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
          <a href="#book" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)} style={{ textAlign: 'center' }}>Book Now</a>
        </div>
      )}
    </header>
  );
};

export default Header;
