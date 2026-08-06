import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Button from '../components/Button';
import { Icon } from '../components/Icons';
import { USER } from '../data/mockData';
import './DigitalTicket.css';

export default function DigitalTicket() {
  const { navigate, params } = useApp();
  const { item, type } = params || {}; // Use the booked item
  const [brightness, setBrightness] = useState(false);

  useEffect(() => {
    // Simulate max brightness for barcode scanning
    setBrightness(true);
    return () => setBrightness(false);
  }, []);

  const handleDone = () => {
    navigate('home');
  };

  // If no item is passed (direct navigation), show a generic state or redirect
  if (!item) {
    return (
      <div className="digital-ticket page centered">
        <p>No ticket found.</p>
        <Button onClick={handleDone}>Go Home</Button>
      </div>
    );
  }

  return (
    <div className={`digital-ticket page ${brightness ? 'max-brightness' : ''}`}>
      <TopBar 
        transparent 
        title="Boarding Pass" 
        onBack={handleDone}
        rightAction={
          <button className="icon-btn-transparent press">
            <Icon name="share" size={20} color="white" />
          </button>
        }
      />
      
      <div className="ticket-bg" />
      
      <main className="page-content ticket-content">
        
        <div className="boarding-pass animate-fade-in-up stagger-1">
          {/* Header */}
          <div className="bp-header">
            <div className="bp-airline">
              <span className="bp-logo">{type === 'flight' ? item.airline?.logo || '✈️' : '🏨'}</span>
              <span className="bp-airline-name">{type === 'flight' ? item.airline?.name || 'Airline' : 'Hotel Booking'}</span>
            </div>
            <div className="bp-class">{type === 'flight' ? 'Economy' : 'Confirmed'}</div>
          </div>

          {/* Route */}
          {type === 'flight' && (
            <div className="bp-route">
              <div className="bp-point">
                <div className="bp-code">{item.origin?.code || 'ORG'}</div>
                <div className="bp-city">{item.origin?.city || 'Origin'}</div>
              </div>
              <div className="bp-plane">
                <Icon name="plane" size={24} color="var(--text-tertiary)" />
              </div>
              <div className="bp-point right">
                <div className="bp-code">{item.destination?.code || 'DST'}</div>
                <div className="bp-city">{item.destination?.city || 'Destination'}</div>
              </div>
            </div>
          )}

          {/* Hotel variation */}
          {type === 'hotel' && (
            <div className="bp-route">
              <div className="bp-point">
                <div className="bp-city">{item.name}</div>
                <div className="text-sm text-secondary mt-1">{item.location}</div>
              </div>
            </div>
          )}

          <div className="bp-divider">
            <div className="bp-notch left" />
            <div className="bp-dash" />
            <div className="bp-notch right" />
          </div>

          {/* Details */}
          <div className="bp-details">
            <div className="bp-row">
              <div className="bp-col">
                <span className="bp-label">Passenger</span>
                <span className="bp-val">{USER.name}</span>
              </div>
              <div className="bp-col">
                <span className="bp-label">{type === 'flight' ? 'Date' : 'Check-in'}</span>
                <span className="bp-val">Aug 15, 2026</span>
              </div>
            </div>
            <div className="bp-row mt-4">
              <div className="bp-col">
                <span className="bp-label">{type === 'flight' ? 'Flight' : 'Room'}</span>
                <span className="bp-val">{type === 'flight' ? item.flightNumber || 'XY123' : 'Deluxe King'}</span>
              </div>
              <div className="bp-col">
                <span className="bp-label">{type === 'flight' ? 'Gate' : 'Guests'}</span>
                <span className="bp-val">{type === 'flight' ? 'A12' : '2 Adults'}</span>
              </div>
              <div className="bp-col">
                <span className="bp-label">{type === 'flight' ? 'Seat' : 'Nights'}</span>
                <span className="bp-val">{type === 'flight' ? '14B' : '7'}</span>
              </div>
            </div>
          </div>

          <div className="bp-divider">
            <div className="bp-notch left" />
            <div className="bp-dash" />
            <div className="bp-notch right" />
          </div>

          {/* Barcode */}
          <div className="bp-barcode">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/UPC-A-036000291452.svg/1200px-UPC-A-036000291452.svg.png" alt="Barcode" className="barcode-img" />
            <div className="bp-ticket-number">ETKT 098 1234567890</div>
          </div>
        </div>
        
        {/* Apple Wallet Button */}
        <div className="wallet-btn-container animate-fade-in-up stagger-2 mt-6">
          <button className="add-to-wallet press">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M18 4H6C4.9 4 4.01 4.9 4.01 6L4 18C4 19.1 4.9 20 6 20H18C19.1 20 20 19.1 20 18V6C20 4.9 19.1 4 18 4ZM18 18H6V12L12 15L18 12V18ZM18 9L12 12L6 9V6H18V9Z" />
            </svg>
            Add to Apple Wallet
          </button>
        </div>

      </main>
    </div>
  );
}
