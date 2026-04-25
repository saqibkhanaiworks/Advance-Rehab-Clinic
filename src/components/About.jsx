import React from 'react';
import { Target, HeartPulse, Activity } from 'lucide-react';

const About = () => {
  return (
    <section className="section bg-white" id="about">
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="text-primary">About Advance Rehab Clinic</h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '3rem' }}>
            Advance Rehab Clinic is a modern physiotherapy center focused on restoring mobility, 
            reducing pain, and improving quality of life using advanced rehabilitation techniques.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="card text-center">
            <div style={{ background: '#e3f2fd', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: '#1E88E5' }}>
              <HeartPulse size={40} />
            </div>
            <h3>Patient-First Approach</h3>
            <p>Your comfort and recovery goals dictate our customized care strategies.</p>
          </div>
          
          <div className="card text-center">
            <div style={{ background: '#e0f2f1', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: '#26A69A' }}>
              <Activity size={40} />
            </div>
            <h3>Evidence-Based</h3>
            <p>We use latest, proven scientific methods for effective rehabilitation.</p>
          </div>
          
          <div className="card text-center">
            <div style={{ background: '#f3e5f5', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: '#8E24AA' }}>
              <Target size={40} />
            </div>
            <h3>Personalized Plans</h3>
            <p>Every patient gets a tailored program built for their specific needs.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
