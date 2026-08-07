import { useState } from 'react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import Button from '../components/Button';
import { Icon } from '../components/Icons';
import './TransportBooking.css';

export default function BusBooking() {
  const { navigate } = useApp();
  const [searching, setSearching] = useState(false);

  const handleSearch = () => {
    setSearching(true);
    setTimeout(() => {
      setSearching(false);
      alert('Bus results would appear here');
    }, 1000);
  };

  return (
    <div className="transport-booking page">
      <div className="transport-hero bus-hero">
        <TopBar transparent title="Buses" />
        <div className="hero-content animate-fade-in-up">
          <h1>Intercity Coaches</h1>
          <p>Affordable travel everywhere.</p>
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
                  <div className="airport-code" style={{ fontSize: '24px' }}>New York</div>
                </div>
              </div>
              
              <button className="enterprise-swap-btn">
                <Icon name="swap" size={16} color="var(--color-primary)" />
              </button>
              
              <div className="enterprise-input" tabIndex={0}>
                <label>To</label>
                <div className="airport-display">
                  <div className="airport-code" style={{ fontSize: '24px' }}>Boston</div>
                </div>
              </div>
            </div>

            <div className="enterprise-input-group">
              <div className="enterprise-input" tabIndex={0}>
                <label>Departure Date</label>
                <div className="date-display">
                  <Icon name="calendar" size={18} color="var(--color-primary)" />
                  <span>Today, 2:00 PM</span>
                </div>
              </div>
            </div>
            
            <div className="enterprise-input-group">
              <div className="enterprise-input" tabIndex={0}>
                <label>Passengers</label>
                <div className="date-display">
                  <Icon name="users" size={18} color="var(--color-primary)" />
                  <span>1 Adult</span>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            className="enterprise-btn-primary mt-6"
            onClick={handleSearch}
          >
            {searching ? 'Searching...' : 'Search Buses'}
          </button>
        </div>

        {/* Popular Routes */}
        <section className="section mt-8">
          <div className="section-header">
            <h3 className="section-title">Popular Routes</h3>
          </div>
          <div className="routes-list">
            {[
              { from: 'New York', to: 'Boston', time: '4h 15m', price: '$25' },
              { from: 'Los Angeles', to: 'Las Vegas', time: '5h 30m', price: '$35' },
              { from: 'Miami', to: 'Orlando', time: '4h 00m', price: '$20' },
            ].map((route, i) => (
              <div key={i} className="enterprise-card" style={{ flexDirection: 'row', padding: '16px', alignItems: 'center' }}>
                <div className="route-card-main" style={{ flex: 1 }}>
                  <div className="route-card-cities" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="route-city" style={{ fontWeight: 'bold', fontSize: '16px' }}>{route.from}</span>
                    <Icon name="arrow-right" size={14} color="var(--text-tertiary)" />
                    <span className="route-city" style={{ fontWeight: 'bold', fontSize: '16px' }}>{route.to}</span>
                  </div>
                  <div className="route-card-meta" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    <Icon name="bus" size={14} color="var(--text-secondary)" />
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
