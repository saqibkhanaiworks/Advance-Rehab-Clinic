import React from 'react';
import { Activity, Globe, Hash, Link } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ background: '#111827', color: 'white', paddingTop: '4rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          
          <div>
            <a href="#" className="logo" style={{ color: 'white', marginBottom: '1rem', display: 'inline-flex' }}>
              <Activity size={32} color="#64B5F6" />
              Advance <span style={{ color: '#64B5F6' }}>Rehab</span>
            </a>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', marginBottom: '1.5rem' }}>
              Movement is Medicine.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ color: 'white', opacity: 0.7 }}><Globe size={24} /></a>
              <a href="#" style={{ color: 'white', opacity: 0.7 }}><Hash size={24} /></a>
              <a href="#" style={{ color: 'white', opacity: 0.7 }}><Link size={24} /></a>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#about" style={{ color: 'rgba(255,255,255,0.7)' }}>About Us</a></li>
              <li><a href="#services" style={{ color: 'rgba(255,255,255,0.7)' }}>Services</a></li>
              <li><a href="#doctor" style={{ color: 'rgba(255,255,255,0.7)' }}>Our Doctor</a></li>
              <li><a href="#testimonials" style={{ color: 'rgba(255,255,255,0.7)' }}>Success Stories</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Contact Updates</h4>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', marginBottom: '0.5rem' }}>Kanihama, Budgam</p>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', marginBottom: '0.5rem' }}>+91 9906595693</p>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}>info@advancerehab.com</p>
          </div>

        </div>

        <div style={{ textAlign: 'center', padding: '2rem 0', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>
          &copy; {new Date().getFullYear()} Advance Rehab Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
