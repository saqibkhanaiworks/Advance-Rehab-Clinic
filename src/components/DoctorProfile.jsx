import React from 'react';
import { Award, UserCheck, Heart } from 'lucide-react';

const DoctorProfile = () => {
  return (
    <section className="section bg-light" id="doctor">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '4rem', alignItems: 'center' }}>
          
          <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
            <div style={{ background: '#1E88E5', width: '100%', aspectRatio: '1/1', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingTop: '2rem' }}>
              {/* Fallback to simple icon since we don't have a doctor image */}
              <UserCheck size={200} color="rgba(255,255,255,0.8)"  />
            </div>
          </div>

          <div>
            <h2 style={{ marginBottom: '0.5rem', color: '#1C2833' }}>Dr. Sharukh Hamid <span style={{ fontSize: '1.25rem', color: '#5D6D7E', fontWeight: 500 }}>(PT)</span></h2>
            <h3 style={{ color: '#1E88E5', marginBottom: '1.5rem', fontSize: '1.25rem' }}>BPT, MPT (Orthopedics)</h3>
            
            <p style={{ marginBottom: '2rem' }}>
              Dr. Sharukh Hamid is an experienced physiotherapist specializing in orthopedic rehabilitation. 
              With a deep focus on functional recovery and long-term healing, he ensures that every patient receives the best evidence-based care available.
            </p>

            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 500 }}>
                <div style={{ background: '#e3f2fd', padding: '10px', borderRadius: '50%' }}><Award color="#1E88E5" size={24} /></div>
                Specialized in Orthopedic Rehab
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 500 }}>
                <div style={{ background: '#e0f2f1', padding: '10px', borderRadius: '50%' }}><Heart color="#26A69A" size={24} /></div>
                Friendly and patient-focused care
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorProfile;
