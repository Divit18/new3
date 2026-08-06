import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import TopBar from '../components/TopBar';
import Card from '../components/Card';
import Button from '../components/Button';
import { Icon } from '../components/Icons';
import { USER } from '../data/mockData';
import './BookingFlow.css';

export default function BookingFlow() {
  const { navigate, params } = useApp();
  const { item, type } = params || {}; // item is either a flight or a hotel
  
  const [step, setStep] = useState(1); // 1: Review, 2: Payment, 3: Processing
  const [processingState, setProcessingState] = useState(0); // 0-3 for animation stages

  // Use a fallback item if we refresh on this page directly
  const bookingItem = item || {
    id: 'b1',
    price: { formatted: '₹4,500' },
    name: 'Booking Summary'
  };

  useEffect(() => {
    if (step === 3) {
      // Simulate multi-stage payment processing
      const stages = [
        { state: 1, time: 800 },
        { state: 2, time: 2000 },
        { state: 3, time: 3000 },
      ];
      
      stages.forEach(({ state, time }) => {
        setTimeout(() => setProcessingState(state), time);
      });
      
      setTimeout(() => {
        navigate('digitalTicket', { item: bookingItem, type });
      }, 4000);
    }
  }, [step, navigate, bookingItem, type]);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  if (step === 3) {
    return (
      <div className="booking-flow page centered bg-dark">
        <div className="processing-container">
          <div className={`processing-ring ${processingState >= 2 ? 'success' : ''}`}>
            {processingState >= 2 ? (
              <Icon name="check" size={48} color="white" />
            ) : (
              <div className="spinner" />
            )}
          </div>
          <h2 className="processing-text mt-4 animate-fade-in">
            {processingState === 0 && 'Securing your booking...'}
            {processingState === 1 && 'Processing payment...'}
            {processingState >= 2 && 'Payment successful!'}
          </h2>
          <p className="processing-subtext mt-2 animate-fade-in">
            {processingState >= 2 ? 'Generating your digital ticket' : 'Please do not close this screen'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-flow page">
      <TopBar title={step === 1 ? 'Review Booking' : 'Payment'} />
      
      <main className="page-content py-4">
        
        {/* Progress Bar */}
        <div className="booking-progress">
          <div className="progress-track">
            <div className={`progress-fill step-${step}`} />
          </div>
          <div className="progress-labels">
            <span className={step >= 1 ? 'active' : ''}>Review</span>
            <span className={step >= 2 ? 'active' : ''}>Payment</span>
          </div>
        </div>

        {step === 1 && (
          <div className="step-content animate-fade-in">
            <Card className="summary-card">
              <h3>Summary</h3>
              <div className="summary-item mt-4">
                <span>{type === 'flight' ? 'Flight to ' + (bookingItem.destination?.city || 'Destination') : bookingItem.name}</span>
                <span className="font-medium text-primary">{bookingItem.price?.formatted}</span>
              </div>
              <div className="summary-item text-secondary mt-2">
                <span>Taxes & Fees</span>
                <span>Included</span>
              </div>
              <div className="divider my-4" />
              <div className="summary-total">
                <span>Total</span>
                <span>{bookingItem.price?.formatted}</span>
              </div>
            </Card>

            <h3 className="section-title mt-8 mb-4">Traveler Details</h3>
            <Card className="traveler-card" interactive>
              <div className="traveler-header">
                <div className="traveler-info">
                  <img src={USER.avatar} alt="Avatar" className="traveler-avatar" />
                  <div>
                    <h4>{USER.name}</h4>
                    <p className="text-secondary text-sm">{USER.email}</p>
                  </div>
                </div>
                <Icon name="check" size={24} color="var(--color-primary)" />
              </div>
            </Card>
          </div>
        )}

        {step === 2 && (
          <div className="step-content animate-fade-in-right">
            <h3 className="section-title mb-4">Payment Method</h3>
            
            <Card className="payment-card selected mb-3" interactive>
              <div className="payment-header">
                <div className="payment-method-info">
                  <div className="card-icon apple-pay">Pay</div>
                  <h4>Apple Pay</h4>
                </div>
                <div className="radio checked" />
              </div>
            </Card>

            <Card className="payment-card mb-3" interactive>
              <div className="payment-header">
                <div className="payment-method-info">
                  <div className="card-icon visa">VISA</div>
                  <h4>•••• 4242</h4>
                </div>
                <div className="radio" />
              </div>
            </Card>
            
            <button className="add-card-btn mt-2">
              <Icon name="plus" size={16} />
              Add new card
            </button>
          </div>
        )}

        {/* Bottom Bar */}
        <div className="bottom-booking-bar glass-heavy animate-fade-in-up">
          <div className="booking-price-info">
            <span className="total-label">Total to pay</span>
            <span className="total-price">{bookingItem.price?.formatted}</span>
          </div>
          <Button size="lg" onClick={handleNext}>
            {step === 1 ? 'Continue' : 'Pay Now'}
          </Button>
        </div>
      </main>
    </div>
  );
}
