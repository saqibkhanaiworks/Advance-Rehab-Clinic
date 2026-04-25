import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const LocationContact = () => {
  return (
    <section className="section bg-white" id="contact">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          
          <div>
            <h2 style={{ marginBottom: '2rem' }}>Visit Our Clinic</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ background: '#e3f2fd', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={24} color="#1E88E5" />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Location</h4>
                  <p style={{ margin: 0 }}>Kanihama (Branch Office)<br />Budgam, Jammu & Kashmir<br />193401, India</p>
                  <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-primary" style={{ display: 'inline-block', marginTop: '0.5rem', fontWeight: 600 }}>Get Directions &rarr;</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ background: '#e3f2fd', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={24} color="#1E88E5" />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Contact</h4>
                  <p style={{ margin: 0 }}>+91 9906595693</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ background: '#e3f2fd', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Clock size={24} color="#1E88E5" />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Working Hours</h4>
                  <p style={{ margin: 0 }}>Monday – Saturday: 10 AM – 7 PM<br />Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', height: '400px' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105658.0772278479!2d74.65488175!3d34.0205836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e18fb0ed9d9017%3A0xe54d60c2aa2d5ba2!2sBudgam%2C%20Jammu%20and%20Kashmir!5e0!3m2!1sen!2sin!4v1714080000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Map"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LocationContact;
