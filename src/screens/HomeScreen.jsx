import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/Icons';
import {
  USER, QUICK_CATEGORIES, TRENDING_DESTINATIONS, WEEKEND_ESCAPES,
  POPULAR_AIRLINES, UPCOMING_TRIPS, PRICE_ALERTS, getGreeting, formatPrice
} from '../data/mockData';
import MaskedHeading from '../components/MaskedHeading';
import AccordionGallery from '../components/AccordionGallery';
import './HomeScreen.css';

export default function HomeScreen() {
  const { navigate, theme, toggleTheme, setSelectedCity } = useApp();
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const trendingRef = useRef(null);
  const [visibleSections, setVisibleSections] = useState(new Set());

  // Intersection Observer for scroll reveals
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...prev, entry.target.dataset.section]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('[data-section]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isVisible = (id) => visibleSections.has(id);

  return (
    <div className="home page">
      {/* Enterprise Hero Section */}
      <section className="enterprise-hero">
        <div className="hero-background">
          <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2070" alt="Hero background" />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <h1 className="hero-title">Find your next stay</h1>
          <p className="hero-subtitle">Search low prices on hotels, homes and much more...</p>
        </div>

        {/* Massive Booking Engine Widget */}
        <div className="booking-widget-container">
          <div className="booking-widget-tabs">
            <button className="widget-tab active"><Icon name="hotel" size={20} /> Stays</button>
            <button className="widget-tab" onClick={() => navigate('flightSearch')}><Icon name="flight" size={20} /> Flights</button>
            <button className="widget-tab" onClick={() => navigate('trainBooking')}><Icon name="train" size={20} /> Trains</button>
            <button className="widget-tab" onClick={() => navigate('busBooking')}><Icon name="directionsBus" size={20} /> Buses</button>
            <button className="widget-tab"><Icon name="car" size={20} /> Car Rentals</button>
          </div>
          
          <div className="booking-widget-form">
            <div className="form-input-group flex-2">
              <Icon name="search" size={24} color="var(--text-tertiary)" />
              <input type="text" placeholder="Where are you going?" />
            </div>
            
            <div className="form-divider" />
            
            <div className="form-input-group flex-1">
              <Icon name="calendar" size={24} color="var(--text-tertiary)" />
              <div className="form-text-display">Check-in — Check-out</div>
            </div>
            
            <div className="form-divider" />
            
            <div className="form-input-group flex-1">
              <Icon name="users" size={24} color="var(--text-tertiary)" />
              <div className="form-text-display">2 adults • 0 children • 1 room</div>
            </div>
            
            <button className="widget-search-btn" onClick={() => navigate('hotelSearch')}>
              Search
            </button>
          </div>
          
          <div className="booking-widget-footer">
            <label className="checkbox-label">
              <input type="checkbox" />
              <span>I'm traveling for work</span>
            </label>
          </div>
        </div>
      </section>

        {/* Upcoming Trip */}
        {UPCOMING_TRIPS.length > 0 && (
          <section className="section" data-section="upcoming">
            <div className="section-header">
              <h2 className="section-title">Upcoming Journey</h2>
              <button className="section-action">View all</button>
            </div>
            {UPCOMING_TRIPS.map(trip => (
              <div
                key={trip.id}
                className={`upcoming-card`}
                onClick={() => navigate('tripDashboard')}
              >
                <img src={trip.image} alt={trip.destination} className="upcoming-card-img" />
                <div className="upcoming-card-overlay">
                  <div className="upcoming-card-badge">{trip.daysLeft} days to go</div>
                  <div className="upcoming-card-info">
                    <h3>{trip.destination}</h3>
                    <p>{trip.date}</p>
                  </div>
                  <div className="upcoming-card-status">
                    <span className="status-dot" /> {trip.status}
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Trending Destinations (Booking Grid Style) */}
        <section className="section" data-section="trending">
          <div className="section-header">
            <h2 className="section-title">Trending Destinations</h2>
            <p className="section-subtitle">Most popular choices for travelers from your country</p>
          </div>
          <div className="enterprise-grid">
            {TRENDING_DESTINATIONS.slice(0, 4).map((dest, i) => (
              <div 
                key={i} 
                className={`enterprise-card`}
                onClick={() => {
                  setSelectedCity(dest);
                  navigate('cityDetails');
                }}
              >
                <div className="enterprise-card-img">
                  <img src={dest.image} alt={dest.city} />
                  <div className="enterprise-badge">Genius</div>
                </div>
                <div className="enterprise-card-body">
                  <div className="enterprise-card-title">
                    <h3>{dest.city}</h3>
                    <img src={`https://flagcdn.com/24x18/${dest.countryCode || 'us'}.png`} alt="flag" className="country-flag" />
                  </div>
                  <div className="enterprise-reviews">
                    <span className="review-score">{(9.0 + (i * 0.2)).toFixed(1)}</span>
                    <span className="review-text">{['Superb', 'Fabulous', 'Exceptional', 'Wonderful'][i % 4]}</span>
                    <span className="review-count">({1240 + i * 320} reviews)</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        {/* Price Alerts */}
        <section className="section" data-section="alerts">
          <div className="section-header">
            <h2 className="section-title">Price Alerts</h2>
            <button className="section-action">Manage</button>
          </div>
          <div className={`alerts-list`}>
            {PRICE_ALERTS.map((alert, i) => (
              <div key={i} className="alert-card">
                <div className="alert-route">
                  <Icon name="flight" size={16} color="var(--color-primary)" />
                  <span>{alert.route}</span>
                </div>
                <div className="alert-price">{alert.currentPrice}</div>
                <div className={`alert-change ${alert.trend}`}>
                  <Icon name={alert.trend === 'down' ? 'trendDown' : 'trendUp'} size={14} />
                  <span>{Math.abs(alert.change)}%</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Weekend Escapes (Deals) */}
        <section className="section" data-section="weekends">
          <div className="section-header">
            <h2 className="section-title">Weekend Deals</h2>
            <p className="section-subtitle">Save 15% or more when you book and stay before Oct 1</p>
          </div>
          <div className="enterprise-grid">
            {WEEKEND_ESCAPES.map((escape, i) => (
              <div
                key={escape.id}
                className={`enterprise-card`}
              >
                <div className="enterprise-card-img">
                  <img src={escape.image} alt={escape.city} loading="lazy" />
                  <div className="enterprise-badge urgency">Limited Supply</div>
                </div>
                <div className="enterprise-card-body">
                  <h3>{escape.city}</h3>
                  <div className="enterprise-reviews">
                    <span className="review-score">{(8.8 + (i * 0.3)).toFixed(1)}</span>
                    <span className="review-text">Fabulous</span>
                  </div>
                  
                  <div className="enterprise-pricing">
                    <span className="price-strikethrough">₹{(parseInt(escape.price.replace(/\D/g,'')) * 1.25).toLocaleString('en-IN')}</span>
                    <span className="price-final">{escape.price}</span>
                    <span className="price-info">Includes taxes and fees</span>
                  </div>
                  
                  <button className="enterprise-book-btn">See availability</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Travel Planner CTA */}
        <section className="section" data-section="ai-cta">
          <div className={`ai-cta-card`} onClick={() => navigate('aiPlanner')}>
            <div className="ai-cta-content">
              <div className="ai-cta-icon">
                <Icon name="sparkles" size={28} color="#fff" />
              </div>
              <MaskedHeading
                text="AI Travel Planner"
                tag="h3"
                mediaType="image"
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
                fillScale={1.3}
                parallax={34}
                reveal="wipe"
                trigger="view"
                textScale={0.08}
              />
              <p>Tell us your dream trip and our AI will plan everything — flights, hotels, activities & more.</p>
              <button className="ai-cta-btn">Plan My Trip →</button>
            </div>
          </div>
        </section>

        {/* Popular Airlines */}
        <section className="section" data-section="airlines">
          <div className="section-header">
            <h2 className="section-title">Popular Airlines</h2>
          </div>
          <div className="airlines-scroll hide-scrollbar">
            {POPULAR_AIRLINES.map((airline, i) => (
              <div key={airline.code} className={`airline-chip`}>
                <span className="airline-logo">{airline.logo}</span>
                <span className="airline-name">{airline.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Travel Wallet */}
        <section className="section" data-section="wallet">
          <div className={`wallet-card`}>
            <div className="wallet-header">
              <Icon name="wallet" size={22} color="var(--color-primary)" />
              <span>Travel Wallet</span>
            </div>
            <div className="wallet-body">
              <div className="wallet-stat">
                <span className="wallet-stat-value">{USER.points.toLocaleString()}</span>
                <span className="wallet-stat-label">Reward Points</span>
              </div>
              <div className="wallet-divider" />
              <div className="wallet-stat">
                <span className="wallet-stat-value">{USER.tier}</span>
                <span className="wallet-stat-label">Membership</span>
              </div>
              <div className="wallet-divider" />
              <div className="wallet-stat">
                <span className="wallet-stat-value">{USER.trips}</span>
                <span className="wallet-stat-label">Trips</span>
              </div>
            </div>
          </div>
        </section>
    </div>
  );
}
