import React from 'react';
import { Sparkles } from 'lucide-react';

const Specialties = () => {
  const specialties = [
    'Manual Therapy',
    'Cupping Therapy',
    'Dry Needling',
    'IASTM',
    'Functional Training'
  ];

  return (
    <section className="section bg-light" id="specialties">
      <div className="container text-center">
        <h2>Specialized Techniques</h2>
        <p>Combining modern science with proven manual techniques.</p>

        <div className="specialties-grid">
          {specialties.map((spec, i) => (
            <div key={i} className="specialty-item">
              <Sparkles size={18} color="#26A69A" />
              {spec}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialties;
