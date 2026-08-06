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
        <Card className="hotel-search-card stagger-1 animate-fade-in-up">
          <div className="search-field">
            <Icon name="search" size={20} color="var(--color-primary)" />
            <div className="field-content">
              <label>Where to?</label>
              <input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} />
            </div>
          </div>
          
          <div className="divider" />
          
          <div className="search-field">
            <Icon name="calendar" size={20} color="var(--color-primary)" />
            <div className="field-content">
              <label>Dates</label>
              <div className="field-value">{dates}</div>
            </div>
          </div>
          
          <div className="divider" />
          
          <div className="search-field">
            <Icon name="users" size={20} color="var(--color-primary)" />
            <div className="field-content">
              <label>Guests & Rooms</label>
              <div className="field-value">{guests}</div>
            </div>
          </div>
          
          <div className="mt-4">
            <Button fullWidth size="lg" loading={searching} onClick={handleSearch}>
              Search Hotels
            </Button>
          </div>
        </Card>

        {/* Popular Destinations */}
        <section className="section mt-8 stagger-2 animate-fade-in-up">
          <div className="section-header">
            <h3 className="section-title">Trending Destinations</h3>
          </div>
          <div className="destinations-scroll">
            {[
              { city: 'Bali', country: 'Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80' },
              { city: 'Paris', country: 'France', img: 'https://images.unsplash.com/photo-1502602881469-675842880c51?auto=format&fit=crop&w=400&q=80' },
              { city: 'Tokyo', country: 'Japan', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80' },
              { city: 'New York', country: 'USA', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e2815cb?auto=format&fit=crop&w=400&q=80' }
            ].map((dest, i) => (
              <div 
                key={i} 
                className="dest-card card-lift" 
                onClick={() => setDestination(dest.city)}
                tabIndex={0}
                role="button"
                aria-label={`Select ${dest.city} as destination`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setDestination(dest.city);
                  }
                }}
              >
                <img src={dest.img} alt={dest.city} />
                <div className="dest-overlay">
                  <h4>{dest.city}</h4>
                  <p>{dest.country}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Recommended Hotels */}
        <section className="section mt-8 stagger-3 animate-fade-in-up">
          <div className="section-header">
            <h3 className="section-title">Curated for you</h3>
          </div>
          <div className="curated-hotels-list">
            {HOTELS.slice(0, 2).map((hotel, i) => (
              <Card key={i} className="curated-hotel-card" interactive onClick={() => navigate('hotelDetails', { hotelId: hotel.id })}>
                <div className="curated-img">
                  <img src={hotel.images[0]} alt={hotel.name} />
                  <div className="curated-rating">
                    <Icon name="star" size={12} color="#F59E0B" fill="#F59E0B" />
                    <span>{hotel.rating}</span>
                  </div>
                </div>
                <div className="curated-info">
                  <h4>{hotel.name}</h4>
                  <p className="curated-location">{hotel.location}</p>
                  <p className="curated-price">{hotel.price.formatted} <span>/ night</span></p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
