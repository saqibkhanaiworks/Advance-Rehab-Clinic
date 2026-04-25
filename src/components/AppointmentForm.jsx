import React, { useState } from 'react';
import { Calendar, User, Phone, ClipboardList, Clock } from 'lucide-react';

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    issue: 'Low Back Pain',
    time: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.name || !formData.phone) {
      alert("Please enter Name and Phone.");
      return;
    }

    const email = 'info@advancerehab.com'; // Placeholder
    const subject = `New Appointment Request - ${formData.name}`;
    const body = `Name: ${formData.name}%0APhone: ${formData.phone}%0AIssue: ${formData.issue}%0APreferred Time: ${formData.time}`;
    
    // Fallback to mailto
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section bg-light" id="book">
      <div className="container">
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem' }}>
          <div className="text-center" style={{ marginBottom: '2rem' }}>
            <h2>Book Your Consultation</h2>
            <p>Fill out the form below and we will get back to you shortly to confirm your appointment.</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: '1fr' }}>
            <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
              
              <div style={{ position: 'relative' }}>
                <User size={20} color="#1E88E5" style={{ position: 'absolute', left: '1rem', top: '1rem' }} />
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Full Name" 
                  value={formData.name} 
                  onChange={handleChange}
                  style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', border: '1px solid #ccc', outline: 'none', fontSize: '1rem' }}
                />
              </div>

              <div style={{ position: 'relative' }}>
                <Phone size={20} color="#1E88E5" style={{ position: 'absolute', left: '1rem', top: '1rem' }} />
                <input 
                  type="tel" 
                  name="phone" 
                  placeholder="Phone Number" 
                  value={formData.phone} 
                  onChange={handleChange}
                  style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', border: '1px solid #ccc', outline: 'none', fontSize: '1rem' }}
                />
              </div>

              <div style={{ position: 'relative' }}>
                <ClipboardList size={20} color="#1E88E5" style={{ position: 'absolute', left: '1rem', top: '1rem' }} />
                <select 
                  name="issue" 
                  value={formData.issue} 
                  onChange={handleChange}
                  style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', border: '1px solid #ccc', outline: 'none', fontSize: '1rem', appearance: 'none', background: 'white' }}
                >
                  <option value="Low Back Pain">Low Back Pain</option>
                  <option value="Knee Pain">Knee Pain</option>
                  <option value="Neck Pain">Cervical / Neck Pain</option>
                  <option value="Sports Injury">Sports Injury</option>
                  <option value="Post-Op">Post Operative Rehab</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div style={{ position: 'relative' }}>
                <Clock size={20} color="#1E88E5" style={{ position: 'absolute', left: '1rem', top: '1rem' }} />
                <input 
                  type="time" 
                  name="time" 
                  value={formData.time} 
                  onChange={handleChange}
                  style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', border: '1px solid #ccc', outline: 'none', fontSize: '1rem' }}
                />
              </div>

            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              👉 Book Consultation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;
