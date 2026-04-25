import React from 'react';

// Using simple static presentation since we want to avoid complex observer setup for now.
// It will still look bold and medical grade.
const Stats = () => {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-item">
            <h2>500+</h2>
            <p>Consultations</p>
          </div>
          <div className="stat-item">
            <h2>200+</h2>
            <p>Happy Patients</p>
          </div>
          <div className="stat-item">
            <h2>90%</h2>
            <p>Recovery Rate</p>
          </div>
          <div className="stat-item">
            <h2>5+</h2>
            <p>Techniques</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
