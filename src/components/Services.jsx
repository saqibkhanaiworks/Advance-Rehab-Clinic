import React from 'react';
import { Activity, Bone, Scissors, Zap, Shield, Heart } from 'lucide-react';

const Services = () => {
  const services = [
    { title: 'Low Back Pain', desc: 'Targeted spine and core rehab', icon: <Activity /> },
    { title: 'Knee Pain', desc: 'Joint mobility and strength', icon: <Bone /> },
    { title: 'Shoulder Pain', desc: 'Rotator cuff and frozen shoulder care', icon: <Shield /> },
    { title: 'Cervical / Neck Pain', desc: 'Posture correction and pain relief', icon: <Activity /> },
    { title: 'Sports Injury Rehab', desc: 'Return to sport safely', icon: <Zap /> },
    { title: 'Soft Tissue Injury', desc: 'Accelerated healing for sprains', icon: <Heart /> },
    { title: 'Post Operative Rehab', desc: 'Regain strength post-surgery', icon: <Scissors /> },
    { title: 'Sciatica & PIVD', desc: 'Nerve pain management', icon: <Zap /> },
    { title: 'Stroke / Paralysis', desc: 'Neuro-rehabilitation therapies', icon: <Activity /> },
  ];

  return (
    <section className="section bg-white" id="services">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '3rem' }}>
          <h2>Our Services</h2>
          <p>Comprehensive physiotherapy treatments for various conditions.</p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <div key={i} className="card service-card">
              <div className="service-icon">
                {s.icon}
              </div>
              <h3>{s.title}</h3>
              <p style={{ fontSize: '1rem' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
