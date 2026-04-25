import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    { name: 'Aashif M.', text: 'My back pain improved in just 2 weeks! The personalized care is outstanding.' },
    { name: 'Sarah K.', text: 'Very professional and effective treatment. Highly recommend Dr. Sharukh.' },
    { name: 'Rahul D.', text: 'Highly recommended for sports injuries. I was back on the field faster than expected.' },
  ];

  return (
    <section className="section bg-white" id="testimonials">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <h2>Patient Success Stories</h2>
          <p>Don't just take our word for it.</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
          {reviews.map((rev, i) => (
            <div key={i} className="card" style={{ flex: '1 1 300px', maxWidth: '400px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 600 }}>
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>{rev.name}</h4>
                  <div style={{ display: 'flex', color: '#F5B041' }}>
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                </div>
              </div>
              <p style={{ fontStyle: 'italic', color: '#1C2833', fontSize: '1rem' }}>"{rev.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
