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
        <div className="trip-type-selector glass animate-fade-in-up">
          <button 
            className={`type-btn ${tripType === 'oneWay' ? 'active' : ''}`}
            onClick={() => setTripType('oneWay')}
          >
            One Way
          </button>
          <button 
            className={`type-btn ${tripType === 'round' ? 'active' : ''}`}
            onClick={() => setTripType('round')}
          >
            Round Trip
          </button>
          <button 
            className={`type-btn ${tripType === 'multi' ? 'active' : ''}`}
            onClick={() => setTripType('multi')}
          >
            Multi-City
          </button>
        </div>

        {/* Search Form */}
        <div className="search-form-container mt-6">
          <Card className="search-card stagger-1 animate-fade-in-up">
            
            {/* Origin & Destination */}
            <div className="route-inputs">
              <div 
                className={`input-group ${activeDropdown === 'from' ? 'active-input' : ''}`}
                onClick={() => setActiveDropdown(activeDropdown === 'from' ? null : 'from')}
                tabIndex={0}
                role="button"
                aria-expanded={activeDropdown === 'from'}
                aria-label="Select origin airport"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveDropdown(activeDropdown === 'from' ? null : 'from');
                  }
                }}
              >
                <label>From</label>
                <div className="airport-display">
                  <div className="airport-code">{from.code}</div>
                  <div className="airport-city">{from.city}</div>
                </div>
              </div>
              
              <button 
                className="swap-btn press" 
                onClick={handleSwap}
                aria-label="Swap origin and destination"
              >
                <Icon name="swap" size={20} color="var(--color-primary)" />
              </button>
              
              <div 
                className={`input-group right-align ${activeDropdown === 'to' ? 'active-input' : ''}`}
                onClick={() => setActiveDropdown(activeDropdown === 'to' ? null : 'to')}
                tabIndex={0}
                role="button"
                aria-expanded={activeDropdown === 'to'}
                aria-label="Select destination airport"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveDropdown(activeDropdown === 'to' ? null : 'to');
                  }
                }}
              >
                <label>To</label>
                <div className="airport-display">
                  <div className="airport-code">{to.code}</div>
                  <div className="airport-city">{to.city}</div>
                </div>
              </div>

              {/* Simulated Dropdown */}
              {(activeDropdown === 'from' || activeDropdown === 'to') && (
                <div className="simulated-dropdown animate-fade-in-up" role="listbox">
                  <div className="dropdown-header">Select Airport</div>
                  {AIRPORTS.slice(0, 5).map(apt => (
                    <div 
                      key={apt.code} 
                      className="dropdown-item press"
                      tabIndex={0}
                      role="option"
                      aria-selected={activeDropdown === 'from' ? from.code === apt.code : to.code === apt.code}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectAirport(apt, activeDropdown);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          handleSelectAirport(apt, activeDropdown);
                        }
                      }}
                    >
                      <div className="apt-code">{apt.code}</div>
                      <div className="apt-city">{apt.city}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="divider" />

            {/* Dates */}
            <div className="date-inputs">
              <div 
                className={`input-group ${activeDropdown === 'dateFrom' ? 'active-input' : ''}`}
                onClick={() => setActiveDropdown(activeDropdown === 'dateFrom' ? null : 'dateFrom')}
                tabIndex={0}
                role="button"
                aria-expanded={activeDropdown === 'dateFrom'}
                aria-label="Select departure date"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveDropdown(activeDropdown === 'dateFrom' ? null : 'dateFrom');
                  }
                }}
              >
                <label>Departure</label>
                <div className="date-display">
                  <Icon name="calendar" size={18} color={activeDropdown === 'dateFrom' ? 'var(--color-primary)' : 'var(--text-tertiary)'} />
                  <span>{dateFrom}</span>
                </div>
              </div>
              
              <div 
                className={`input-group right-align ${tripType === 'oneWay' ? 'disabled' : ''} ${activeDropdown === 'dateTo' ? 'active-input' : ''}`}
                onClick={() => tripType !== 'oneWay' && setActiveDropdown(activeDropdown === 'dateTo' ? null : 'dateTo')}
                tabIndex={tripType === 'oneWay' ? -1 : 0}
                role="button"
                aria-expanded={activeDropdown === 'dateTo'}
                aria-label="Select return date"
                aria-disabled={tripType === 'oneWay'}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (tripType !== 'oneWay') {
                      setActiveDropdown(activeDropdown === 'dateTo' ? null : 'dateTo');
                    }
                  }
                }}
              >
                <label>Return</label>
                <div className="date-display">
                  <Icon name="calendar" size={18} color={activeDropdown === 'dateTo' ? 'var(--color-primary)' : 'var(--text-tertiary)'} />
                  <span>{dateTo}</span>
                </div>
              </div>

              {/* Simulated Date Dropdown */}
              {(activeDropdown === 'dateFrom' || activeDropdown === 'dateTo') && (
                <div className="simulated-dropdown animate-fade-in-up" role="listbox">
                  <div className="dropdown-header">Select Date</div>
                  {['Aug 14, 2026', 'Aug 15, 2026', 'Aug 16, 2026', 'Aug 22, 2026', 'Aug 24, 2026'].map(d => (
                    <div 
                      key={d} 
                      className="dropdown-item press"
                      tabIndex={0}
                      role="option"
                      aria-selected={activeDropdown === 'dateFrom' ? dateFrom === d : dateTo === d}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (activeDropdown === 'dateFrom') setDateFrom(d);
                        else setDateTo(d);
                        setActiveDropdown(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          if (activeDropdown === 'dateFrom') setDateFrom(d);
                          else setDateTo(d);
                          setActiveDropdown(null);
                        }
                      }}
                    >
                      <div className="apt-city">{d}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="divider" />

            {/* Passengers & Cabin */}
            <div className="pax-inputs">
              <div 
                className={`input-group ${activeDropdown === 'pax' ? 'active-input' : ''}`}
                onClick={() => setActiveDropdown(activeDropdown === 'pax' ? null : 'pax')}
                tabIndex={0}
                role="button"
                aria-expanded={activeDropdown === 'pax'}
                aria-label={`Select travelers, currently ${passengers}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveDropdown(activeDropdown === 'pax' ? null : 'pax');
                  }
                }}
              >
                <label>Travelers</label>
                <div className="date-display">
                  <Icon name="users" size={18} color={activeDropdown === 'pax' ? 'var(--color-primary)' : 'var(--text-tertiary)'} />
                  <span>{passengers} {passengers > 1 ? 'Adults' : 'Adult'}</span>
                </div>
              </div>
              
              <div 
                className={`input-group right-align ${activeDropdown === 'cabin' ? 'active-input' : ''}`}
                onClick={() => setActiveDropdown(activeDropdown === 'cabin' ? null : 'cabin')}
                tabIndex={0}
                role="button"
                aria-expanded={activeDropdown === 'cabin'}
                aria-label={`Select cabin class, currently ${cabin}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveDropdown(activeDropdown === 'cabin' ? null : 'cabin');
                  }
                }}
              >
                <label>Cabin Class</label>
                <div className="date-display">
                  <span style={{ color: activeDropdown === 'cabin' ? 'var(--color-primary)' : 'inherit' }}>{cabin}</span>
                </div>
              </div>

              {/* Simulated Passenger Selector */}
              {activeDropdown === 'pax' && (
                <div className="simulated-dropdown animate-fade-in-up">
                  <div className="pax-control-row">
                    <span className="pax-label-text">Adults (12+ yrs)</span>
                    <div className="pax-controls">
                      <button 
                        className="pax-btn press"
                        onClick={(e) => { e.stopPropagation(); setPassengers(Math.max(1, passengers - 1)); }}
                        aria-label="Decrease adults"
                      >-</button>
                      <span className="pax-count" aria-live="polite">{passengers}</span>
                      <button 
                        className="pax-btn press"
                        onClick={(e) => { e.stopPropagation(); setPassengers(Math.min(9, passengers + 1)); }}
                        aria-label="Increase adults"
                      >+</button>
                    </div>
                  </div>
                </div>
              )}

              {/* Simulated Cabin Selector */}
              {activeDropdown === 'cabin' && (
                <div className="simulated-dropdown animate-fade-in-up" role="listbox">
                  <div className="dropdown-header">Select Cabin Class</div>
                  {['Economy', 'Premium Economy', 'Business', 'First Class'].map(c => (
                    <div 
                      key={c} 
                      className="dropdown-item press"
                      tabIndex={0}
                      role="option"
                      aria-selected={cabin === c}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCabin(c);
                        setActiveDropdown(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          setCabin(c);
                          setActiveDropdown(null);
                        }
                      }}
                    >
                      <div className="apt-city" style={{ fontWeight: cabin === c ? '600' : '400', color: cabin === c ? 'var(--color-primary)' : 'var(--text-primary)' }}>{c}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
          </Card>

          {/* Fare Calendar Mini View */}
          <section className="section mt-8 stagger-2 animate-fade-in-up">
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
                <div key={i} className={`fare-day card-lift ${day.date.includes('15') ? 'selected' : ''}`}>
                  <div className="fare-date">{day.date}</div>
                  <div className={`fare-price ${day.type}`}>{day.price}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Action Button */}
          <div className="bottom-action-container stagger-3 animate-fade-in-up">
            <Button 
              fullWidth 
              size="lg" 
              loading={searching}
              onClick={handleSearch}
            >
              Search Flights
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
