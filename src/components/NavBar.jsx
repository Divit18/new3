import { useApp } from '../context/AppContext';
import { Icon } from './Icons';
import './NavBar.css';

export default function NavBar() {
  const { currentPage, navigate } = useApp();
  
  if (currentPage === 'splash' || currentPage === 'flightDetails' || currentPage === 'hotelDetails' || currentPage === 'bookingFlow' || currentPage === 'digitalTicket') return null;

  const navItems = [
    { id: 'home', icon: 'home', label: 'Home' },
    { id: 'explore', icon: 'explore', label: 'Explore' },
    { id: 'trips', icon: 'trips', label: 'Trips' },
    { id: 'profile', icon: 'profile', label: 'Profile' },
  ];

  return (
    <nav className="bottom-nav glass-heavy">
      {navItems.map(item => {
        const isActive = currentPage === item.id || 
          (item.id === 'explore' && ['flightSearch', 'hotelSearch', 'trainBooking', 'busBooking'].includes(currentPage)) ||
          (item.id === 'trips' && currentPage === 'tripDashboard');
          
        return (
          <button
            key={item.id}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => navigate(item.id)}
          >
            <div className="nav-icon-container">
              <Icon 
                name={item.icon} 
                size={24} 
                color={isActive ? 'var(--color-primary)' : 'var(--icon-tertiary)'} 
                fill={isActive ? 'var(--color-primary)' : 'none'}
              />
              {isActive && <div className="nav-dot animate-scale-in" />}
            </div>
            <span className="nav-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
