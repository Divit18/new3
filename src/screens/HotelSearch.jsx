import { useState } from 'react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import Button from '../components/Button';
import { Icon } from '../components/Icons';
import { HOTELS } from '../data/mockData';
import './HotelSearch.css';

export default function HotelSearch() {
  const { navigate } = useApp();
  const [destination, setDestination] = useState('Bali, Indonesia');
  const [dates, setDates] = useState('Aug 15 - Aug 22');
  const [guests, setGuests] = useState('2 Adults, 1 Room');
  
  const [searching, setSearching] = useState(false);

  const handleSearch = () => {
    navigate('hotelResults', { searchParams: { destination, dates, guests } });
  };

  return (
    <div className="hotel-search page">
      <div className="hotel-hero">
        <TopBar transparent title="Find a Stay" />
        <div className="hero-content animate-fade-in-up">
          <h1>Extraordinary homes & hotels</h1>
          <p>Book your next unforgettable stay.</p>
        </div>
      </div>
      
      <main className="page-content hotel-search-content">
        {/* Search Card */}
        <div className="enterprise-search-form mt-4">
          <div className="enterprise-search-grid">
            <div className="enterprise-input-group">
              <div className="enterprise-input active-input" tabIndex={0}>
                <label>Where to?</label>
                <div className="airport-display">
                  <Icon name="search" size={18} color="var(--color-primary)" />
                  <input 
                    type="text" 
                    value={destination} 
                    onChange={(e) => setDestination(e.target.value)} 
                    className="enterprise-text-input"
                    style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: 'var(--font-title-3)', fontWeight: '700', color: 'var(--text-primary)', width: '100%' }}
                  />
                </div>
              </div>
            </div>
            
            <div className="enterprise-input-group">
              <div className="enterprise-input" tabIndex={0}>
                <label>Dates</label>
                <div className="date-display">
                  <Icon name="calendar" size={18} color="var(--color-primary)" />
                  <span>{dates}</span>
                </div>
              </div>
            </div>
            
            <div className="enterprise-input-group">
              <div className="enterprise-input" tabIndex={0}>
                <label>Guests & Rooms</label>
                <div className="date-display">
                  <Icon name="users" size={18} color="var(--color-primary)" />
                  <span>{guests}</span>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            className="enterprise-btn-primary mt-6"
            onClick={handleSearch}
          >
            {searching ? 'Searching...' : 'Search Hotels'}
          </button>
        </div>

        {/* Popular Destinations (Enterprise Grid) */}
        <section className="section mt-8">
          <div className="section-header">
            <h3 className="section-title">Trending Destinations</h3>
          </div>
          <div className="enterprise-grid">
            {[
              { city: 'Bali', country: 'Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80' },
              { city: 'Paris', country: 'France', img: 'https://images.unsplash.com/photo-1502602881469-675842880c51?auto=format&fit=crop&w=400&q=80' },
              { city: 'Tokyo', country: 'Japan', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80' },
              { city: 'New York', country: 'USA', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e2815cb?auto=format&fit=crop&w=400&q=80' }
            ].map((dest, i) => (
              <div 
                key={i} 
                className="enterprise-card"
                onClick={() => setDestination(dest.city)}
              >
                <div className="enterprise-card-img">
                  <img src={dest.img} alt={dest.city} />
                  <div className="enterprise-badge">Popular</div>
                </div>
                <div className="enterprise-card-body">
                  <div className="enterprise-card-title">
                    <h3>{dest.city}</h3>
                  </div>
                  <div className="enterprise-reviews" style={{ marginBottom: 0 }}>
                    <span className="review-text" style={{ color: 'var(--text-tertiary)' }}>{dest.country}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Recommended Hotels */}
        <section className="section mt-8">
          <div className="section-header">
            <h3 className="section-title">Curated for you</h3>
          </div>
          <div className="enterprise-grid">
            {HOTELS.slice(0, 2).map((hotel, i) => (
              <div 
                key={i} 
                className="enterprise-card"
                onClick={() => navigate('hotelDetails', { hotelId: hotel.id })}
              >
                <div className="enterprise-card-img">
                  <img src={hotel.images[0]} alt={hotel.name} />
                  <div className="enterprise-badge urgency">Genius</div>
                </div>
                <div className="enterprise-card-body">
                  <div className="enterprise-card-title">
                    <h3>{hotel.name}</h3>
                  </div>
                  <div className="enterprise-reviews">
                    <span className="review-score">{hotel.rating}</span>
                    <span className="review-text">Exceptional</span>
                  </div>
                  <div className="enterprise-pricing">
                    <span className="price-final">{hotel.price.formatted}</span>
                    <span className="price-info">/ night</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
