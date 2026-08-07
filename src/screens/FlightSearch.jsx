import { useState } from 'react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import Button from '../components/Button';
import { Icon } from '../components/Icons';
import { AIRPORTS } from '../data/mockData';
import './FlightSearch.css';

export default function FlightSearch() {
  const { navigate } = useApp();
  const [tripType, setTripType] = useState('round'); // oneWay, round, multi
  const [from, setFrom] = useState(AIRPORTS[0]);
  const [to, setTo] = useState(AIRPORTS[9]);
  const [dateFrom, setDateFrom] = useState('Aug 15, 2026');
  const [dateTo, setDateTo] = useState('Aug 22, 2026');
  const [passengers, setPassengers] = useState(1);
  const [cabin, setCabin] = useState('Economy');
  
  const [searching, setSearching] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'from', 'to', 'pax', 'date'

  const handleSelectAirport = (airport, type) => {
    if (type === 'from') setFrom(airport);
    else setTo(airport);
    setActiveDropdown(null);
  };

  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const handleSearch = () => {
    navigate('flightResults', { searchParams: { from, to, dateFrom, dateTo, passengers, cabin, tripType } });
  };

  return (
    <div className="flight-search page">
      <TopBar title="Search Flights" />
      
      <main className="page-content pt-4">
        {/* Trip Type Selector */}
        <div className="enterprise-tabs">
          <button 
            className={`enterprise-tab ${tripType === 'oneWay' ? 'active' : ''}`}
            onClick={() => setTripType('oneWay')}
          >
            One Way
          </button>
          <button 
            className={`enterprise-tab ${tripType === 'round' ? 'active' : ''}`}
            onClick={() => setTripType('round')}
          >
            Round Trip
          </button>
          <button 
            className={`enterprise-tab ${tripType === 'multi' ? 'active' : ''}`}
            onClick={() => setTripType('multi')}
          >
            Multi-City
          </button>
        </div>

        {/* Search Form */}
        <div className="enterprise-search-form mt-4">
          <div className="enterprise-search-grid">
            {/* Origin & Destination */}
            <div className="enterprise-input-group">
              <div 
                className={`enterprise-input ${activeDropdown === 'from' ? 'active-input' : ''}`}
                onClick={() => setActiveDropdown(activeDropdown === 'from' ? null : 'from')}
                tabIndex={0}
                role="button"
              >
                <label>From</label>
                <div className="airport-display">
                  <div className="airport-code">{from.code}</div>
                  <div className="airport-city">{from.city}</div>
                </div>
              </div>
              
              <button className="enterprise-swap-btn" onClick={handleSwap}>
                <Icon name="swap" size={20} color="var(--color-primary)" />
              </button>
              
              <div 
                className={`enterprise-input ${activeDropdown === 'to' ? 'active-input' : ''}`}
                onClick={() => setActiveDropdown(activeDropdown === 'to' ? null : 'to')}
                tabIndex={0}
                role="button"
              >
                <label>To</label>
                <div className="airport-display">
                  <div className="airport-code">{to.code}</div>
                  <div className="airport-city">{to.city}</div>
                </div>
              </div>

              {/* Simulated Dropdown */}
              {(activeDropdown === 'from' || activeDropdown === 'to') && (
                <div className="enterprise-dropdown">
                  <div className="dropdown-header">Select Airport</div>
                  {AIRPORTS.slice(0, 5).map(apt => (
                    <div 
                      key={apt.code} 
                      className="dropdown-item"
                      onClick={() => handleSelectAirport(apt, activeDropdown)}
                    >
                      <div className="apt-code">{apt.code}</div>
                      <div className="apt-city">{apt.city}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dates */}
            <div className="enterprise-input-group">
              <div 
                className={`enterprise-input ${activeDropdown === 'dateFrom' ? 'active-input' : ''}`}
                onClick={() => setActiveDropdown(activeDropdown === 'dateFrom' ? null : 'dateFrom')}
                tabIndex={0}
                role="button"
              >
                <label>Departure</label>
                <div className="date-display">
                  <Icon name="calendar" size={18} color="var(--color-primary)" />
                  <span>{dateFrom}</span>
                </div>
              </div>
              
              <div 
                className={`enterprise-input ${tripType === 'oneWay' ? 'disabled' : ''} ${activeDropdown === 'dateTo' ? 'active-input' : ''}`}
                onClick={() => tripType !== 'oneWay' && setActiveDropdown(activeDropdown === 'dateTo' ? null : 'dateTo')}
                tabIndex={tripType === 'oneWay' ? -1 : 0}
                role="button"
              >
                <label>Return</label>
                <div className="date-display">
                  <Icon name="calendar" size={18} color="var(--color-primary)" />
                  <span>{dateTo}</span>
                </div>
              </div>

              {/* Simulated Date Dropdown */}
              {(activeDropdown === 'dateFrom' || activeDropdown === 'dateTo') && (
                <div className="enterprise-dropdown">
                  <div className="dropdown-header">Select Date</div>
                  {['Aug 14, 2026', 'Aug 15, 2026', 'Aug 16, 2026', 'Aug 22, 2026', 'Aug 24, 2026'].map(d => (
                    <div 
                      key={d} 
                      className="dropdown-item"
                      onClick={() => {
                        if (activeDropdown === 'dateFrom') setDateFrom(d);
                        else setDateTo(d);
                        setActiveDropdown(null);
                      }}
                    >
                      <div className="apt-city">{d}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Passengers & Cabin */}
            <div className="enterprise-input-group">
              <div 
                className={`enterprise-input ${activeDropdown === 'pax' ? 'active-input' : ''}`}
                onClick={() => setActiveDropdown(activeDropdown === 'pax' ? null : 'pax')}
                tabIndex={0}
                role="button"
              >
                <label>Travelers</label>
                <div className="date-display">
                  <Icon name="users" size={18} color="var(--color-primary)" />
                  <span>{passengers} {passengers > 1 ? 'Adults' : 'Adult'}</span>
                </div>
              </div>
              
              <div 
                className={`enterprise-input ${activeDropdown === 'cabin' ? 'active-input' : ''}`}
                onClick={() => setActiveDropdown(activeDropdown === 'cabin' ? null : 'cabin')}
                tabIndex={0}
                role="button"
              >
                <label>Cabin Class</label>
                <div className="date-display">
                  <span>{cabin}</span>
                </div>
              </div>

              {/* Simulated Passenger Selector */}
              {activeDropdown === 'pax' && (
                <div className="enterprise-dropdown">
                  <div className="pax-control-row">
                    <span className="pax-label-text">Adults (12+ yrs)</span>
                    <div className="pax-controls">
                      <button 
                        className="pax-btn"
                        onClick={(e) => { e.stopPropagation(); setPassengers(Math.max(1, passengers - 1)); }}
                      >-</button>
                      <span className="pax-count">{passengers}</span>
                      <button 
                        className="pax-btn"
                        onClick={(e) => { e.stopPropagation(); setPassengers(Math.min(9, passengers + 1)); }}
                      >+</button>
                    </div>
                  </div>
                </div>
              )}

              {/* Simulated Cabin Selector */}
              {activeDropdown === 'cabin' && (
                <div className="enterprise-dropdown">
                  <div className="dropdown-header">Select Cabin Class</div>
                  {['Economy', 'Premium Economy', 'Business', 'First Class'].map(c => (
                    <div 
                      key={c} 
                      className="dropdown-item"
                      onClick={() => {
                        setCabin(c);
                        setActiveDropdown(null);
                      }}
                    >
                      <div className="apt-city" style={{ fontWeight: cabin === c ? '600' : '400', color: cabin === c ? 'var(--color-primary)' : 'var(--text-primary)' }}>{c}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
          </div>

          {/* Fare Calendar Mini View */}
          <section className="section mt-8">
            <div className="section-header">
              <h3 className="section-title">Cheapest Dates</h3>
            </div>
            <div className="fare-calendar hide-scrollbar">
              {[
                { date: 'Aug 14', price: '₹44k', type: 'high' },
                { date: 'Aug 15', price: '₹38k', type: 'good' },
                { date: 'Aug 16', price: '₹35k', type: 'best' },
                { date: 'Aug 17', price: '₹35k', type: 'best' },
                { date: 'Aug 18', price: '₹41k', type: 'good' },
                { date: 'Aug 19', price: '₹45k', type: 'high' },
              ].map((day, i) => (
                <div key={i} className={`fare-day ${day.date.includes('15') ? 'selected' : ''}`}>
                  <div className="fare-date">{day.date}</div>
                  <div className={`fare-price ${day.type}`}>{day.price}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Action Button */}
          <button 
            className="enterprise-btn-primary mt-6"
            onClick={handleSearch}
          >
            {searching ? 'Searching...' : 'Search Flights'}
          </button>
        </div>
      </main>
    </div>
  );
}
