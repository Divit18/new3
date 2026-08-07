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
        <section className="amenities-section stagger-3 animate-fade-in-up">
          <h3 className="section-title">Most popular facilities</h3>
          <div className="amenities-grid">
            {hotel.amenities.map((amenity, i) => (
              <div key={i} className="amenity-item">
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
                  />
                </div>
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Room Selection */}
        <section className="rooms-table-container mt-8 stagger-4 animate-fade-in-up">
          <table className="rooms-table">
            <thead>
              <tr>
                <th className="room-type-col">Room Type</th>
                <th className="room-features-col">Your Choices</th>
                <th className="room-price-col">Price & Booking</th>
              </tr>
            </thead>
            <tbody>
              {/* Room 1 */}
              <tr>
                <td className="room-type-col">
                  <div className="room-type-name">Deluxe King Room</div>
                  <div className="room-specs">1 extra-large double bed</div>
                  <div className="room-specs">40m² • City View • Air conditioning</div>
                </td>
                <td className="room-features-col">
                  <ul className="room-features-list">
                    <li><Icon name="check" size={14} /> Free breakfast</li>
                    <li><Icon name="check" size={14} /> Free cancellation before 14 May</li>
                    <li><Icon name="check" size={14} /> No prepayment needed - pay at the property</li>
                  </ul>
                </td>
                <td className="room-price-col">
                  <div className="room-price">{hotel.price.formatted}</div>
                  <div className="price-sub">Includes taxes and charges</div>
                  <div className="price-sub mt-1">7 nights, 2 adults</div>
                  <select className="border border-gray-300 rounded p-1 mt-2 text-sm w-full">
                    <option>1 room ({hotel.price.formatted})</option>
                    <option>2 rooms (₹{parseInt(hotel.price.amount) * 2})</option>
                  </select>
                  <button 
                    className="book-room-btn"
                    onClick={() => navigate('bookingFlow', { item: hotel, type: 'hotel' })}
                  >
                    I'll reserve
                  </button>
                </td>
              </tr>
              {/* Room 2 */}
              <tr>
                <td className="room-type-col">
                  <div className="room-type-name">Ocean View Suite</div>
                  <div className="room-specs">1 extra-large double bed & 1 sofa bed</div>
                  <div className="room-specs">65m² • Ocean View • Balcony</div>
                </td>
                <td className="room-features-col">
                  <ul className="room-features-list">
                    <li><Icon name="check" size={14} /> Breakfast included</li>
                    <li><Icon name="check" size={14} /> Non-refundable</li>
                  </ul>
                </td>
                <td className="room-price-col">
                  <div className="room-price">₹18,500</div>
                  <div className="price-sub">Includes taxes and charges</div>
                  <div className="price-sub mt-1">7 nights, 2 adults</div>
                  <select className="border border-gray-300 rounded p-1 mt-2 text-sm w-full">
                    <option>1 room (₹18,500)</option>
                    <option>2 rooms (₹37,000)</option>
                  </select>
                  <button 
                    className="book-room-btn"
                    onClick={() => navigate('bookingFlow', { item: hotel, type: 'hotel' })}
                  >
                    I'll reserve
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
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
