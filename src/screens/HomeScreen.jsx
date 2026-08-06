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
      {/* Header */}
      <header className="home-header">
        <div className="home-header-content">
          <div className="home-greeting-row">
            <div>
              <p className="home-greeting-label">{getGreeting()}</p>
              <MaskedHeading
                text="Explore the World"
                mediaType="image"
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2070"
                className="home-greeting-name"
                fillScale={1.25}
                parallax={20}
                reveal="rise"
                trigger="view"
                textScale={0.15}
                align="left"
              />
            </div>
            <div className="home-header-actions">
              <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
                <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={22} />
              </button>
              <button className="icon-btn has-badge" aria-label="Notifications">
                <Icon name="bell" size={22} />
                <span className="badge-dot" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="home-main">
        {/* Floating Search Bar */}
        <section className="section search-section">
          <div className={`home-search ${searchFocused ? 'focused' : ''}`}>
            <Icon name="search" size={20} color="var(--text-tertiary)" />
            <input
              type="text"
              placeholder="Where to?"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              id="home-search-input"
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => setSearchQuery('')}>
                <Icon name="close" size={16} />
              </button>
            )}
            <button className="search-ai-btn">
              <Icon name="sparkles" size={16} />
            </button>
          </div>
        </section>
        {/* Quick Categories - Horizontal Scroll */}
        <section className="section" data-section="categories">
          <div className="categories-scroll hide-scrollbar">
            {QUICK_CATEGORIES.map((cat, i) => (
              <button
                key={cat.id}
                className={`category-pill ${isVisible('categories') ? 'animate-in' : ''}`}
                style={{ animationDelay: `${i * 40}ms` }}
                onClick={() => {
                  if (cat.id === 'flights') navigate('flightSearch');
                  else if (cat.id === 'hotels') navigate('hotelSearch');
                  else if (cat.id === 'trains') navigate('trainBooking');
                  else if (cat.id === 'buses') navigate('busBooking');
                  else if (cat.id === 'packages') navigate('aiPlanner');
                  else navigate('home');
                }}
                id={`category-${cat.id}`}
              >
                <Icon name={cat.icon} size={20} color="var(--text-primary)" />
                <span className="category-pill-label">{cat.label}</span>
              </button>
            ))}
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
                className={`upcoming-card card-lift ${isVisible('upcoming') ? 'animate-fade-in-up' : ''}`}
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

        {/* Trending Destinations */}
        <section className="section" data-section="trending">
          <div className="section-header">
            <h2 className="section-title">Trending Destinations</h2>
            <button className="section-action">See all</button>
          </div>
          <div className="trending-accordion-wrapper" style={{ height: '65vh', width: '100%', margin: '0 auto', maxWidth: '100vw' }}>
            <AccordionGallery
              items={TRENDING_DESTINATIONS.map(dest => ({
                image: dest.image,
                label: dest.city,
              }))}
              defaultIndex={2}
              expandRatio={0.52}
              trigger="hover"
              height="100%"
              onItemClick={(item, index) => {
                setSelectedCity(TRENDING_DESTINATIONS[index]);
                navigate('cityDetails');
              }}
            />
          </div>
        </section>

        {/* Price Alerts */}
        <section className="section" data-section="alerts">
          <div className="section-header">
            <h2 className="section-title">Price Alerts</h2>
            <button className="section-action">Manage</button>
          </div>
          <div className={`alerts-list ${isVisible('alerts') ? 'animate-fade-in-up' : ''}`}>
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

        {/* Weekend Escapes */}
        <section className="section" data-section="weekends">
          <div className="section-header">
            <h2 className="section-title">Weekend Escapes</h2>
            <button className="section-action">Explore</button>
          </div>
          <div className="weekend-grid">
            {WEEKEND_ESCAPES.map((escape, i) => (
              <div
                key={escape.id}
                className={`weekend-card card-lift ${isVisible('weekends') ? 'animate-in' : ''}`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <img src={escape.image} alt={escape.city} loading="lazy" />
                <div className="weekend-card-overlay">
                  <span className="weekend-tag">{escape.tag}</span>
                  <div className="weekend-card-info">
                    <h4>{escape.city}</h4>
                    <p>{escape.days} • {escape.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Travel Planner CTA */}
        <section className="section" data-section="ai-cta">
          <div className={`ai-cta-card ${isVisible('ai-cta') ? 'animate-scale-in' : ''}`} onClick={() => navigate('aiPlanner')}>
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
            <div className="ai-cta-glow" />
          </div>
        </section>

        {/* Popular Airlines */}
        <section className="section" data-section="airlines">
          <div className="section-header">
            <h2 className="section-title">Popular Airlines</h2>
          </div>
          <div className="airlines-scroll hide-scrollbar">
            {POPULAR_AIRLINES.map((airline, i) => (
              <div key={airline.code} className={`airline-chip ${isVisible('airlines') ? 'animate-in' : ''}`} style={{ animationDelay: `${i * 50}ms` }}>
                <span className="airline-logo">{airline.logo}</span>
                <span className="airline-name">{airline.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Travel Wallet */}
        <section className="section" data-section="wallet">
          <div className={`wallet-card ${isVisible('wallet') ? 'animate-fade-in-up' : ''}`}>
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
      </main>
    </div>
  );
}
