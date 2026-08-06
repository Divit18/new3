import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import Button from '../components/Button';
import { Icon } from '../components/Icons';
import { FLIGHTS } from '../data/mockData';
import './FlightDetails.css';

export default function FlightDetails() {
  const { navigate, params } = useApp();
  const flightId = params?.flightId || 'f1';
  const flight = FLIGHTS.find(f => f.id === flightId) || FLIGHTS[0];

  return (
    <div className="flight-details page pb-0">
      <TopBar transparent title="Flight Details" />
      
      <div className="details-header-bg" />
      
      <main className="page-content details-content">
        
        {/* Ticket Card */}
        <div className="ticket-card animate-scale-in">
          <div className="ticket-top">
            <div className="ticket-airline">
              <div className="airline-logo">
                <img src={flight.airline.logo} alt={flight.airline.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
              <div>
                <div className="airline-name">{flight.airline.name}</div>
                <div className="flight-number">{flight.flightNumber} • {flight.equipment}</div>
              </div>
            </div>
            <div className="ticket-class">Economy</div>
          </div>
          
          <div className="ticket-divider">
            <div className="notch left" />
            <div className="dash-line" />
            <div className="notch right" />
          </div>

          <div className="ticket-middle">
            <div className="ticket-route">
              <div className="route-point">
                <div className="route-time">{flight.departureTime}</div>
                <div className="route-city">{flight.origin.city}</div>
                <div className="route-date">Aug 15</div>
              </div>
              
              <div className="route-path">
                <Icon name="plane" size={24} color="var(--color-primary)" className="path-icon" />
                <div className="path-duration">{flight.duration}</div>
              </div>
              
              <div className="route-point right">
                <div className="route-time">{flight.arrivalTime}</div>
                <div className="route-city">{flight.destination.city}</div>
                <div className="route-date">Aug 15</div>
              </div>
            </div>
          </div>
          
          <div className="ticket-bottom">
            <div className="ticket-info-item">
              <span className="info-label">Terminal</span>
              <span className="info-val">T3</span>
            </div>
            <div className="ticket-info-item">
              <span className="info-label">Gate</span>
              <span className="info-val">A12</span>
            </div>
            <div className="ticket-info-item">
              <span className="info-label">Baggage</span>
              <span className="info-val">25kg</span>
            </div>
          </div>
        </div>

        {/* Upgrade / Add-ons */}
        <section className="section mt-6 stagger-1 animate-fade-in-up">
          <h3 className="section-title">Upgrade your flight</h3>
          <div className="upgrade-options">
            <Card className="upgrade-card selected" interactive>
              <div className="upgrade-header">
                <Icon name="luggage" size={24} color="var(--color-primary)" />
                <div className="radio checked" />
              </div>
              <h4>Standard</h4>
              <p>1x 25kg checked bag, 1x 7kg cabin bag.</p>
              <div className="upgrade-price">Included</div>
            </Card>
            
            <Card className="upgrade-card" interactive>
              <div className="upgrade-header">
                <Icon name="seat" size={24} color="var(--icon-primary)" />
                <div className="radio" />
              </div>
              <h4>Premium</h4>
              <p>Extra legroom, priority boarding, flexible cancel.</p>
              <div className="upgrade-price">+₹4,500</div>
            </Card>
          </div>
        </section>

        {/* Policies */}
        <section className="section mt-6 stagger-2 animate-fade-in-up">
          <Card>
            <ul className="policy-list">
              <li>
                <Icon name="check" size={18} color="var(--color-success)" />
                <span>Free cancellation within 24 hours</span>
              </li>
              <li>
                <Icon name="check" size={18} color="var(--color-success)" />
                <span>Standard seat selection included</span>
              </li>
              <li>
                <Icon name="close" size={18} color="var(--color-danger)" />
                <span>Non-refundable after 24h</span>
              </li>
            </ul>
          </Card>
        </section>
        
        {/* Bottom Booking Bar */}
        <div className="bottom-booking-bar glass-heavy stagger-3 animate-fade-in-up">
          <div className="booking-price-info">
            <span className="total-label">Total Price</span>
            <span className="total-price">{flight.price.formatted}</span>
          </div>
          <Button size="lg" onClick={() => navigate('bookingFlow', { item: flight, type: 'flight' })}>
            Book Flight
          </Button>
        </div>
        
      </main>
    </div>
  );
}
