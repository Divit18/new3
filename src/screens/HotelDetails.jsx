import { useState } from 'react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import Button from '../components/Button';
import { Icon } from '../components/Icons';
import { HOTELS } from '../data/mockData';
import './HotelDetails.css';

export default function HotelDetails() {
  const { navigate, params } = useApp();
  const hotelId = params?.hotelId || 'h1';
  const hotel = HOTELS.find(h => h.id === hotelId) || HOTELS[0];
  
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="hotel-details page pb-0">
      
      {/* Hero Image Gallery */}
      <div className="hotel-hero-gallery">
        <TopBar transparent rightAction={
          <div className="hotel-hero-actions">
            <button className="icon-btn-transparent press">
              <Icon name="share" size={20} color="white" />
            </button>
            <button className="icon-btn-transparent press">
              <Icon name="heart" size={20} color="white" />
            </button>
          </div>
        } />
        
        <div className="gallery-main">
          <img src={hotel.images[activeImage]} alt={hotel.name} className="animate-fade-in" key={activeImage} />
        </div>
        
        <div className="gallery-thumbs">
          {hotel.images.map((img, i) => (
            <button 
              key={i} 
              className={`thumb-btn ${i === activeImage ? 'active' : ''}`}
              onClick={() => setActiveImage(i)}
            >
              <img src={img} alt="" />
            </button>
          ))}
        </div>
      </div>
      
      <main className="page-content hotel-details-content">
        
        {/* Header Info */}
        <div className="hotel-header stagger-1 animate-fade-in-up">
          <div className="hotel-title-row">
            <h1>{hotel.name}</h1>
            <div className="hotel-rating-large">
              <Icon name="star" size={16} color="#F59E0B" fill="#F59E0B" />
              <span className="rating-val">{hotel.rating}</span>
            </div>
          </div>
          
          <div className="hotel-location-row">
            <Icon name="pin" size={16} color="var(--text-tertiary)" />
            <span>{hotel.location}</span>
            <span className="map-link">View on map</span>
          </div>
        </div>
        
        <div className="divider my-6 stagger-1 animate-fade-in-up" />
        
        {/* About */}
        <section className="section stagger-2 animate-fade-in-up">
          <h3 className="section-title">About this property</h3>
          <p className="hotel-description">{hotel.description}</p>
        </section>
        
        {/* Amenities */}
        <section className="section mt-8 stagger-3 animate-fade-in-up">
          <h3 className="section-title">Amenities</h3>
          <div className="amenities-grid">
            {hotel.amenities.map((amenity, i) => (
              <div key={i} className="amenity-item">
                {/* Simplified icons mapping based on name for mock purpose */}
                <div className="amenity-icon-wrap">
                  <Icon 
                    name={
                      amenity.toLowerCase().includes('pool') ? 'pool' :
                      amenity.toLowerCase().includes('wifi') ? 'wifi' :
                      amenity.toLowerCase().includes('spa') ? 'spa' :
                      amenity.toLowerCase().includes('gym') || amenity.toLowerCase().includes('fitness') ? 'gym' :
                      amenity.toLowerCase().includes('restaurant') || amenity.toLowerCase().includes('dining') ? 'dining' : 'check'
                    } 
                    size={20} 
                    color="var(--color-primary)" 
                  />
                </div>
                <span>{amenity}</span>
              </div>
            ))}
          </div>
          <button className="view-all-btn mt-4">View all amenities</button>
        </section>

        {/* Room Selection */}
        <section className="section mt-8 stagger-4 animate-fade-in-up">
          <h3 className="section-title">Select a room</h3>
          
          <Card className="room-card selected" interactive>
            <div className="room-img">
              <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=400&q=80" alt="Room" />
            </div>
            <div className="room-info">
              <div className="room-header">
                <h4>Deluxe King Room</h4>
                <div className="radio checked" />
              </div>
              <p className="room-specs">1 King Bed • 40m² • City View</p>
              <ul className="room-features">
                <li><Icon name="check" size={14} color="var(--color-success)"/> Free breakfast</li>
                <li><Icon name="check" size={14} color="var(--color-success)"/> Free cancellation</li>
              </ul>
              <div className="room-price-row mt-2">
                <span className="room-price">{hotel.price.formatted} <span>/ night</span></span>
              </div>
            </div>
          </Card>
          
          <Card className="room-card mt-3" interactive>
            <div className="room-img">
              <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80" alt="Room" />
            </div>
            <div className="room-info">
              <div className="room-header">
                <h4>Ocean View Suite</h4>
                <div className="radio" />
              </div>
              <p className="room-specs">1 King Bed • 65m² • Ocean View</p>
              <ul className="room-features">
                <li><Icon name="check" size={14} color="var(--color-success)"/> Free breakfast & dinner</li>
                <li><Icon name="check" size={14} color="var(--color-success)"/> Balcony</li>
              </ul>
              <div className="room-price-row mt-2">
                <span className="room-price">₹18,500 <span>/ night</span></span>
              </div>
            </div>
          </Card>
        </section>
        
        {/* Bottom Booking Bar */}
        <div className="bottom-booking-bar glass-heavy stagger-5 animate-fade-in-up">
          <div className="booking-price-info">
            <span className="total-label">Total for 7 nights</span>
            <span className="total-price">₹87,500</span>
          </div>
          <Button size="lg" onClick={() => navigate('bookingFlow', { item: hotel, type: 'hotel' })}>
            Book Hotel
          </Button>
        </div>
        
      </main>
    </div>
  );
}
