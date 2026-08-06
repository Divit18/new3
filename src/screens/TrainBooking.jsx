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
        <Card className="transport-search-card stagger-1 animate-fade-in-up">
          <div className="route-inputs">
            <div className="input-group">
              <label>From</label>
              <div className="transport-station">London (STP)</div>
            </div>
            
            <button className="swap-btn press">
              <Icon name="swap" size={20} color="var(--color-primary)" />
            </button>
            
            <div className="input-group right-align">
              <label>To</label>
              <div className="transport-station">Paris (GND)</div>
            </div>
          </div>

          <div className="divider" />

          <div className="search-field">
            <Icon name="calendar" size={20} color="var(--color-primary)" />
            <div className="field-content">
              <label>Departure Date</label>
              <div className="field-value">Tomorrow, 8:00 AM</div>
            </div>
          </div>
          
          <div className="divider" />

          <div className="search-field">
            <Icon name="users" size={20} color="var(--color-primary)" />
            <div className="field-content">
              <label>Passengers & Class</label>
              <div className="field-value">1 Adult, First Class</div>
            </div>
          </div>
          
          <div className="mt-6">
            <Button fullWidth size="lg" loading={searching} onClick={handleSearch}>
              Search Trains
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
              { from: 'London', to: 'Paris', time: '2h 16m', price: '£78' },
              { from: 'Tokyo', to: 'Kyoto', time: '2h 10m', price: '¥13,500' },
              { from: 'Milan', to: 'Rome', time: '2h 59m', price: '€45' },
            ].map((route, i) => (
              <Card key={i} className="route-card" interactive>
                <div className="route-card-main">
                  <div className="route-card-cities">
                    <span className="route-city">{route.from}</span>
                    <Icon name="arrow-right" size={16} color="var(--text-tertiary)" />
                    <span className="route-city">{route.to}</span>
                  </div>
                  <div className="route-card-meta">
                    <Icon name="train" size={14} color="var(--text-secondary)" />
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
