import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/Icons';
import MaskedHeading from '../components/MaskedHeading';
import './CityDetails.css';

export default function CityDetails() {
  const { selectedCity, navigate, goBack } = useApp();
  const screenRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Animate items in
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    const elements = document.querySelectorAll('.cd-reveal');
    elements.forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  if (!selectedCity) {
    return (
      <div className="city-details page">
        <div className="cd-error">
          <p>No city selected.</p>
          <button onClick={() => navigate('home')} className="btn-primary">Go Home</button>
        </div>
      </div>
    );
  }

  const { city, country, tagline, image, explore } = selectedCity;

  return (
    <div className="city-details page" ref={screenRef}>
      {/* Back Button */}
      <button className="cd-back-btn" onClick={goBack} aria-label="Go Back">
        <Icon name="arrowLeft" size={24} color="#fff" />
      </button>

      {/* Hero Section */}
      <section className="cd-hero">
        <div className="cd-hero-bg">
          <img src={image} alt={city} />
          <div className="cd-hero-gradient"></div>
        </div>
        <div className="cd-hero-content">
          <p className="cd-hero-country">{country}</p>
          <MaskedHeading
            text={city}
            mediaType="image"
            src={image}
            fillScale={1.1}
            parallax={15}
            reveal="rise"
            trigger="mount"
            className="cd-hero-title"
          />
          <p className="cd-hero-tagline cd-reveal">{tagline}</p>
        </div>
      </section>

      {/* Explore Section */}
      <section className="cd-explore">
        <div className="cd-section-header cd-reveal">
          <h2>What to explore in {city}</h2>
        </div>
        
        <div className="cd-explore-grid">
          {explore && explore.map((item, idx) => (
            <div key={idx} className="cd-explore-card cd-reveal" style={{ transitionDelay: `${idx * 100}ms` }}>
              <div className="cd-explore-img">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="cd-explore-type">{item.type}</span>
              </div>
              <div className="cd-explore-info">
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Spacer for sticky footer */}
      <div className="cd-spacer"></div>

      {/* Sticky Booking CTA */}
      <div className="cd-booking-bar">
        <div className="cd-booking-content">
          <div className="cd-booking-text">
            <h4>Ready to visit {city}?</h4>
            <p>Book flights and hotels now</p>
          </div>
          <button className="cd-book-btn" onClick={() => navigate('flightSearch')}>
            Book Tickets
          </button>
        </div>
      </div>
    </div>
  );
}
