import { useState } from 'react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import Button from '../components/Button';
import { Icon } from '../components/Icons';
import './TransportBooking.css'; // Shared CSS for Train and Bus

export default function TrainBooking() {
  const { navigate } = useApp();
  const [searching, setSearching] = useState(false);

  const handleSearch = () => {
    setSearching(true);
    setTimeout(() => {
      setSearching(false);
      // In a real app, this would navigate to train results
      alert('Train results would appear here');
    }, 1000);
  };

  return (
    <div className="transport-booking page">
      <div className="transport-hero train-hero">
        <TopBar transparent title="Trains" />
        <div className="hero-content animate-fade-in-up">
          <h1>High-Speed Rail</h1>
          <p>Comfortable and scenic journeys.</p>
        </div>
      </div>
      
      <main className="page-content transport-search-content">
        {/* Search Form */}
        <div className="enterprise-search-form mt-4">
          <div className="enterprise-search-grid">
            <div className="enterprise-input-group" style={{ position: 'relative' }}>
              <div className="enterprise-input" tabIndex={0}>
                <label>From</label>
                <div className="airport-display">
                  <div className="airport-code" style={{ fontSize: '24px' }}>London (STP)</div>
                </div>
              </div>
              
              <button className="enterprise-swap-btn">
                <Icon name="swap" size={16} color="var(--color-primary)" />
              </button>
              
              <div className="enterprise-input" tabIndex={0}>
                <label>To</label>
                <div className="airport-display">
                  <div className="airport-code" style={{ fontSize: '24px' }}>Paris (GND)</div>
                </div>
              </div>
            </div>

            <div className="enterprise-input-group">
              <div className="enterprise-input" tabIndex={0}>
                <label>Departure Date</label>
                <div className="date-display">
                  <Icon name="calendar" size={18} color="var(--color-primary)" />
                  <span>Tomorrow, 8:00 AM</span>
                </div>
              </div>
            </div>
            
            <div className="enterprise-input-group">
              <div className="enterprise-input" tabIndex={0}>
                <label>Passengers & Class</label>
                <div className="date-display">
                  <Icon name="users" size={18} color="var(--color-primary)" />
                  <span>1 Adult, First Class</span>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            className="enterprise-btn-primary mt-6"
            onClick={handleSearch}
          >
            {searching ? 'Searching...' : 'Search Trains'}
          </button>
        </div>

        {/* Popular Routes */}
        <section className="section mt-8">
          <div className="section-header">
            <h3 className="section-title">Popular Routes</h3>
          </div>
          <div className="routes-list">
            {[
              { from: 'London', to: 'Paris', time: '2h 16m', price: '£78' },
              { from: 'Tokyo', to: 'Kyoto', time: '2h 10m', price: '¥13,500' },
              { from: 'Milan', to: 'Rome', time: '2h 59m', price: '€45' },
            ].map((route, i) => (
              <div key={i} className="enterprise-card" style={{ flexDirection: 'row', padding: '16px', alignItems: 'center' }}>
                <div className="route-card-main" style={{ flex: 1 }}>
                  <div className="route-card-cities" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="route-city" style={{ fontWeight: 'bold', fontSize: '16px' }}>{route.from}</span>
                    <Icon name="arrow-right" size={14} color="var(--text-tertiary)" />
                    <span className="route-city" style={{ fontWeight: 'bold', fontSize: '16px' }}>{route.to}</span>
                  </div>
                  <div className="route-card-meta" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    <Icon name="train" size={14} color="var(--text-secondary)" />
                    <span>{route.time}</span>
                  </div>
                </div>
                <div className="route-card-price" style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>from</span>
                  <span style={{ display: 'block', fontWeight: 'bold', fontSize: '18px', color: 'var(--text-primary)' }}>{route.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
