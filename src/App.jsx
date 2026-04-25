import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import DoctorProfile from './components/DoctorProfile';
import Services from './components/Services';
import Specialties from './components/Specialties';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import AppointmentForm from './components/AppointmentForm';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <About />
        <Stats /> {/* Added near the upper section to build early trust */}
        <DoctorProfile />
        <Services />
        <Specialties />
        <Testimonials />
        
        {/* Final CTA Strip combined with book section */}
        <section className="final-cta">
          <div className="container">
            <h2>Start Your Recovery Today</h2>
            <div className="cta-buttons">
              <a href="#book" className="btn btn-primary">Book Appointment</a>
              <a href="tel:+919906595693" className="btn btn-secondary">Call Now</a>
            </div>
          </div>
        </section>

        <AppointmentForm />
        <LocationContact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
