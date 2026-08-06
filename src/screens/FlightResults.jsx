import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import { Icon } from '../components/Icons';
import { FLIGHTS } from '../data/mockData';
import Skeleton from '../components/Skeleton';
import './FlightResults.css';

export default function FlightResults() {
  const { navigate, params } = useApp();
  const searchParams = params?.searchParams || {};
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate network delay for industry-grade skeleton UX
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  
  // Simulated filter based on from/to if they exist
  const flights = FLIGHTS.filter(f => 
    (!searchParams.from || f.origin.code === searchParams.from.code) &&
    (!searchParams.to || f.destination.code === searchParams.to.code)
  );
  
  const displayFlights = flights;

  return (
    <div className="flight-results page">
      <TopBar 
        title={searchParams.from && searchParams.to ? `${searchParams.from.code} to ${searchParams.to.code}` : 'Flight Results'} 
        rightAction={
          <button className="icon-btn press">
            <Icon name="filter" size={20} />
          </button>
        }
      />
      
      {/* Date & Traveler Summary */}
      <div className="results-summary">
        <div className="summary-date">
          <Icon name="calendar" size={16} />
          <span>Aug 15 - Aug 22</span>
        </div>
        <div className="summary-divider" />
        <div className="summary-pax">
          <Icon name="users" size={16} />
          <span>{searchParams.passengers || 1} Adult</span>
        </div>
      </div>

      <main className="page-content">
        <div className="flights-list">
          {loading ? (
            // Skeleton State
            Array.from({ length: 4 }).map((_, idx) => (
              <Card key={idx} className="flight-result-card animate-fade-in">
                <div className="flight-card-header mb-4">
                  <div className="airline-info flex align-center gap-3">
                    <Skeleton type="avatar" width={32} height={32} />
                    <Skeleton width={100} height={16} />
                  </div>
                  <Skeleton width={80} height={20} />
                </div>
                <div className="flight-times">
                  <div className="time-block">
                    <Skeleton width={60} height={20} className="mb-1" />
                    <Skeleton width={40} height={14} />
                  </div>
                  <div className="flight-duration-block" style={{ flex: 1, padding: '0 20px' }}>
                    <Skeleton width="100%" height={2} />
                  </div>
                  <div className="time-block text-right">
                    <Skeleton width={60} height={20} className="mb-1 ml-auto" />
                    <Skeleton width={40} height={14} className="ml-auto" />
                  </div>
                </div>
              </Card>
            ))
          ) : (
            displayFlights.length === 0 ? (
              <div className="empty-state centered animate-fade-in p-8 text-center mt-12 flex flex-col align-center">
                <div className="empty-state-icon-wrapper mb-4">
                  <Icon name="search" size={32} color="var(--color-primary)" />
                </div>
                <h3 className="mb-2">No flights found</h3>
                <p className="text-secondary mb-6 text-center" style={{ maxWidth: '250px' }}>Try adjusting your search filters or dates.</p>
                <button className="btn btn-outline press" onClick={() => navigate('flightSearch')}>
                  Change Search
                </button>
              </div>
            ) : (
            // Actual Data State
            displayFlights.map((flight, index) => (
              <Card 
                key={flight.id} 
                className={`flight-result-card stagger-${(index % 5) + 1} animate-fade-in-up`}
                interactive
                onClick={() => navigate('flightDetails', { flightId: flight.id })}
              >
                <div className="flight-card-header">
                  <div className="airline-info">
                    <div className="airline-logo-mini">
                      <img src={flight.airline.logo} alt={flight.airline.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <span className="airline-name-mini">{flight.airline.name}</span>
                  </div>
                  <div className="flight-price">{flight.price.formatted}</div>
                </div>

                <div className="flight-times">
                  <div className="time-block">
                    <div className="time-val">{flight.departureTime}</div>
                    <div className="airport-val">{flight.origin.code}</div>
                  </div>
                  
                  <div className="flight-duration-block">
                    <div className="duration-val">{flight.duration}</div>
                    <div className="duration-line">
                      <div className="dot" />
                      <div className="line" />
                      <div className="dot" />
                      <Icon name="plane" size={16} color="var(--color-primary)" className="plane-icon" />
                    </div>
                    <div className="stops-val">
                      {flight.stops === 0 ? 'Direct' : `${flight.stops} Stop${flight.stops > 1 ? 's' : ''}`}
                    </div>
                  </div>

                  <div className="time-block text-right">
                    <div className="time-val">{flight.arrivalTime}</div>
                    <div className="airport-val">{flight.destination.code}</div>
                  </div>
                </div>

                {flight.features && (
                  <div className="flight-features">
                    {flight.features.map((feature, i) => (
                      <span key={i} className="feature-tag">{feature}</span>
                    ))}
                  </div>
                )}
              </Card>
            ))
            )
          )}
        </div>
      </main>
    </div>
  );
}
