import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import { Icon } from '../components/Icons';
import { HOTELS } from '../data/mockData';
import Skeleton from '../components/Skeleton';
import './HotelResults.css';

export default function HotelResults() {
  const { navigate, params } = useApp();
  const searchParams = params?.searchParams || {};
  const destination = searchParams.destination || 'Bali, Indonesia';
  const [loading, setLoading] = useState(true);

  const displayHotels = HOTELS.filter(h => 
    h.location.toLowerCase().includes(destination.split(',')[0].toLowerCase())
  );
  
  // If no match, show all (for demo purposes we don't want to break the app if they search a random string, wait no, let's actually show the empty state for realism!)
  const actualHotels = displayHotels.length > 0 ? displayHotels : [];

  useEffect(() => {
    // Simulate network delay for industry-grade skeleton UX
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hotel-results page">
      <TopBar 
        title={destination} 
        rightAction={
          <button className="icon-btn press">
            <Icon name="filter" size={20} />
          </button>
        }
      />
      
      <div className="results-summary">
        <div className="summary-date">
          <Icon name="calendar" size={16} />
          <span>{searchParams.dates || 'Aug 15 - Aug 22'}</span>
        </div>
        <div className="summary-divider" />
        <div className="summary-pax">
          <Icon name="users" size={16} />
          <span>{searchParams.guests || '2 Adults'}</span>
        </div>
      </div>

      <main className="page-content py-4">
        <div className="hotel-list">
          {loading ? (
            // Skeleton State
            Array.from({ length: 3 }).map((_, idx) => (
              <Card key={idx} className="hotel-result-card p-0 animate-fade-in">
                <div className="hotel-card-img-wrap" style={{ position: 'relative', height: '220px' }}>
                  <Skeleton width="100%" height="100%" type="rect" style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }} />
                </div>
                <div className="hotel-card-body p-4">
                  <div className="hotel-card-header mb-2 flex justify-between">
                    <Skeleton width="60%" height={24} />
                    <Skeleton width="25%" height={24} />
                  </div>
                  <Skeleton width="40%" height={16} className="mb-3" />
                  <div className="flex gap-2 mb-3">
                    <Skeleton width={60} height={24} type="rect" />
                    <Skeleton width={80} height={24} type="rect" />
                  </div>
                  <Skeleton width="30%" height={16} />
                </div>
              </Card>
            ))
          ) : (
            actualHotels.length === 0 ? (
              <div className="empty-state centered animate-fade-in p-8 text-center mt-12 flex flex-col align-center">
                <div className="empty-state-icon-wrapper mb-4">
                  <Icon name="home" size={32} color="var(--color-primary)" />
                </div>
                <h3 className="mb-2">No hotels found</h3>
                <p className="text-secondary mb-6 text-center" style={{ maxWidth: '250px' }}>Try adjusting your search destination or dates.</p>
                <button className="btn btn-outline press" onClick={() => navigate('hotelSearch')}>
                  Change Search
                </button>
              </div>
            ) : (
            actualHotels.map((hotel, index) => (
              <Card 
                key={hotel.id} 
                className={`hotel-result-card p-0 stagger-${(index % 5) + 1} animate-fade-in-up`}
                interactive
                onClick={() => navigate('hotelDetails', { hotelId: hotel.id })}
              >
                <div className="hotel-card-img-wrap">
                  <img src={hotel.images[0]} alt={hotel.name} />
                  <button className="heart-btn press" onClick={(e) => { e.stopPropagation(); }}>
                    <Icon name="heart" size={20} color="white" />
                  </button>
                  <div className="hotel-rating-badge">
                    <Icon name="star" size={14} color="#F59E0B" fill="#F59E0B" />
                    <span>{hotel.rating}</span>
                    <span className="reviews">({hotel.reviews})</span>
                  </div>
                </div>
                
                <div className="hotel-card-body">
                  <div className="hotel-card-header">
                    <h3>{hotel.name}</h3>
                    <div className="hotel-price">
                      <span className="price-val">{hotel.price.formatted}</span>
                      <span className="price-period">/ night</span>
                    </div>
                  </div>
                  
                  <p className="hotel-location">{hotel.location}</p>
                  
                  {hotel.amenities && (
                    <div className="hotel-amenities mt-2">
                      {hotel.amenities.slice(0, 3).map((amenity, i) => (
                        <span key={i} className="amenity-tag">{amenity}</span>
                      ))}
                      {hotel.amenities.length > 3 && (
                        <span className="amenity-tag">+{hotel.amenities.length - 3}</span>
                      )}
                    </div>
                  )}
                  
                  <div className="hotel-total-price mt-3">
                    Total {hotel.price.formatted} for 7 nights
                  </div>
                </div>
              </Card>
            ))
            )
          )}
        </div>
      </main>
    </div>
  );
}
