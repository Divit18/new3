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
        <Card className="transport-search-card stagger-1 animate-fade-in-up">
          <div className="route-inputs">
            <div className="input-group">
              <label>From</label>
              <div className="transport-station">New York</div>
            </div>
            
            <button className="swap-btn press">
              <Icon name="swap" size={20} color="var(--color-primary)" />
            </button>
            
            <div className="input-group right-align">
              <label>To</label>
              <div className="transport-station">Boston</div>
            </div>
          </div>

          <div className="divider" />

          <div className="search-field">
            <Icon name="calendar" size={20} color="var(--color-primary)" />
            <div className="field-content">
              <label>Departure Date</label>
              <div className="field-value">Today, 2:00 PM</div>
            </div>
          </div>
          
          <div className="divider" />

          <div className="search-field">
            <Icon name="users" size={20} color="var(--color-primary)" />
            <div className="field-content">
              <label>Passengers</label>
              <div className="field-value">1 Adult</div>
            </div>
          </div>
          
          <div className="mt-6">
            <Button fullWidth size="lg" loading={searching} onClick={handleSearch}>
              Search Buses
            </Button>
          </div>
        </Card>

        {/* Popular Routes */}
        <section className="section mt-8 stagger-2 animate-fade-in-up">
          <div className="section-header">
            <h3 className="section-title">Popular Routes</h3>
          </div>
          <div className="routes-list">
            {[
              { from: 'New York', to: 'Boston', time: '4h 15m', price: '$25' },
              { from: 'Los Angeles', to: 'Las Vegas', time: '5h 30m', price: '$35' },
              { from: 'Miami', to: 'Orlando', time: '4h 00m', price: '$20' },
            ].map((route, i) => (
              <Card key={i} className="route-card" interactive>
                <div className="route-card-main">
                  <div className="route-card-cities">
                    <span className="route-city">{route.from}</span>
                    <Icon name="arrow-right" size={16} color="var(--text-tertiary)" />
                    <span className="route-city">{route.to}</span>
                  </div>
                  <div className="route-card-meta">
                    <Icon name="bus" size={14} color="var(--text-secondary)" />
                    <span>{route.time}</span>
                  </div>
                </div>
                <div className="route-card-price">
                  from <span>{route.price}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
