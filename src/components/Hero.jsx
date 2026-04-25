import React from 'react';
import { Calendar, PhoneCall, CheckCircle2, Activity } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-content fade-in">
          <h1>
            Pain-Free<br />
            Movement <span className="highlight">Starts Here</span>
          </h1>
          <p className="hero-subtitle">
            Expert Physiotherapy Care for Faster Recovery. We help you restore mobility, reduce pain, and improve your quality of life.
          </p>
          
          <div className="hero-cta">
            <a href="#book" className="btn btn-primary">
              <Calendar size={20} />
              Book Consultation
            </a>
            <a href="tel:+919906595693" className="btn btn-secondary">
              <PhoneCall size={20} />
              Call Now
            </a>
          </div>

          <div className="trust-badges">
            <div className="trust-badge">
              <CheckCircle2 size={20} />
              Certified Physiotherapist
            </div>
            <div className="trust-badge">
              <CheckCircle2 size={20} />
              Personalized Treatment
            </div>
            <div className="trust-badge">
              <CheckCircle2 size={20} />
              Modern Techniques
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper fade-in" style={{ animationDelay: '0.2s' }}>
          <img 
            src="/hero_image.png" 
            alt="Physiotherapy treatment session at Advance Rehab Clinic" 
            className="hero-image"
          />
          <div className="floating-card">
            <div style={{ background: '#E0F2F1', padding: '10px', borderRadius: '50%', color: '#26A69A' }}>
              <Activity size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: '#1C2833' }}>90%</div>
              <div style={{ fontSize: '0.875rem', color: '#5D6D7E' }}>Recovery Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
