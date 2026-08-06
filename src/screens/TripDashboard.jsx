import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import { Icon } from '../components/Icons';
import { USER } from '../data/mockData';
import './TripDashboard.css';

export default function TripDashboard() {
  const { navigate } = useApp();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [showManageModal, setShowManageModal] = useState(false);

  const handleCancel = () => {
    setShowManageModal(false);
    addToast('Booking canceled successfully.', 'success');
  };

  return (
    <div className="trip-dashboard page">
      <TopBar title="My Trips" transparent />
      
      <div className="dashboard-hero" />
      
      <main className="page-content dashboard-content">
        
        {/* Toggle / Tabs */}
        <div className="trip-tabs glass-heavy animate-fade-in-up">
          <button 
            className={`trip-tab ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >Upcoming</button>
          <button 
            className={`trip-tab ${activeTab === 'past' ? 'active' : ''}`}
            onClick={() => setActiveTab('past')}
          >Past</button>
          <button 
            className={`trip-tab ${activeTab === 'canceled' ? 'active' : ''}`}
            onClick={() => setActiveTab('canceled')}
          >Canceled</button>
        </div>

        {activeTab === 'upcoming' && (
          <div className="tab-content animate-fade-in">
            <h3 className="section-title mt-6 mb-4 stagger-1">Next Adventure</h3>
        
        {/* Main Upcoming Trip */}
        <Card 
          className="active-trip-card stagger-1 animate-fade-in-up p-0" 
          interactive
          onClick={() => navigate('digitalTicket', { item: { origin: { code: 'LHR', city: 'London' }, destination: { code: 'JFK', city: 'New York' }, flightNumber: 'VS 003' }, type: 'flight' })}
        >
          <div className="active-trip-img">
            <img src="https://images.unsplash.com/photo-1496442226666-8d4d0e2815cb?auto=format&fit=crop&w=800&q=80" alt="New York" />
            <div className="trip-status-badge">
              <div className="status-dot-green" />
              Departs in 3 days
            </div>
          </div>
          
          <div className="active-trip-body">
            <div className="trip-dates text-secondary text-sm mb-1">Aug 15 - Aug 22</div>
            <h2 className="trip-title">New York City</h2>
            
            <div className="trip-itinerary mt-4">
              <div className="itinerary-item">
                <div className="iti-icon flight">
                  <Icon name="plane" size={16} color="white" />
                </div>
                <div className="iti-info">
                  <span className="iti-label">Flight VS 003</span>
                  <span className="iti-val">10:30 AM • LHR to JFK</span>
                </div>
              </div>
              
              <div className="itinerary-connector" />
              
              <div className="itinerary-item">
                <div className="iti-icon hotel">
                  <Icon name="home" size={16} color="white" />
                </div>
                <div className="iti-info">
                  <span className="iti-label">The Plaza Hotel</span>
                  <span className="iti-val">Check-in • 3:00 PM</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="trip-card-footer">
            <button className="trip-action-btn press" onClick={(e) => { e.stopPropagation(); navigate('digitalTicket', { item: { origin: { code: 'LHR', city: 'London' }, destination: { code: 'JFK', city: 'New York' }, flightNumber: 'VS 003' }, type: 'flight' }); }}>
              View Ticket
            </button>
            <button className="trip-action-btn press" onClick={(e) => { e.stopPropagation(); setShowManageModal(true); }}>
              Manage
            </button>
          </div>
        </Card>
          </div>
        )}

        {/* Future Trips List */}
        {activeTab === 'upcoming' && (
          <div className="future-trips-section animate-fade-in stagger-2">
            <h3 className="section-title mt-8 mb-4">Later This Year</h3>
            <div className="future-trips-list">
              <Card className="future-trip-card" interactive>
                <img src="https://images.unsplash.com/photo-1542314831-c6a4d14faaf2?auto=format&fit=crop&w=200&q=80" alt="Bali" className="future-trip-thumb" />
                <div className="future-trip-info">
                  <h4>Bali, Indonesia</h4>
                  <p>Nov 10 - Nov 24</p>
                  <span className="future-trip-meta">Flight + Hotel</span>
                </div>
              </Card>
              
              <Card className="future-trip-card mt-3" interactive>
                <div className="future-trip-placeholder">
                  <Icon name="calendar" size={24} color="var(--text-tertiary)" />
                </div>
                <div className="future-trip-info">
                  <h4>Paris, France</h4>
                  <p>Dec 24 - Jan 2</p>
                  <span className="future-trip-meta">Hotel only</span>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Empty States for other tabs */}
        {activeTab === 'past' && (
          <div className="empty-state centered animate-fade-in p-8 text-center mt-12 flex flex-col align-center">
            <div className="empty-state-icon-wrapper mb-4">
              <Icon name="home" size={32} color="var(--color-primary)" />
            </div>
            <h3 className="mb-2">No past trips</h3>
            <p className="text-secondary mb-6 text-center" style={{ maxWidth: '250px' }}>Your completed adventures will appear here.</p>
            <button className="btn btn-outline press" onClick={() => navigate('home')}>
              Explore Destinations
            </button>
          </div>
        )}

        {activeTab === 'canceled' && (
          <div className="empty-state centered animate-fade-in p-8 text-center mt-12 flex flex-col align-center">
            <div className="empty-state-icon-wrapper mb-4" style={{ background: 'var(--bg-tertiary)' }}>
              <Icon name="close" size={32} color="var(--text-secondary)" />
            </div>
            <h3 className="mb-2">No canceled bookings</h3>
            <p className="text-secondary mb-6 text-center" style={{ maxWidth: '250px' }}>You have a perfect travel record so far.</p>
          </div>
        )}

        {/* Manage Modal / Bottom Sheet */}
        {showManageModal && (
          <div className="modal-backdrop animate-fade-in" onClick={() => setShowManageModal(false)}>
            <div className="bottom-sheet animate-slide-up" onClick={e => e.stopPropagation()}>
              <div className="sheet-handle" />
              <h3 className="sheet-title">Manage Trip</h3>
              <p className="sheet-subtitle">New York City • Aug 15 - 22</p>
              
              <div className="sheet-actions mt-6">
                <button className="sheet-btn press">
                  <Icon name="calendar" size={20} color="var(--text-primary)" />
                  Change Dates
                </button>
                <button className="sheet-btn press">
                  <Icon name="seat" size={20} color="var(--text-primary)" />
                  Upgrade Seats
                </button>
                <button className="sheet-btn press danger-text" onClick={handleCancel}>
                  <Icon name="close" size={20} color="var(--color-danger)" />
                  Cancel Booking
                </button>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
