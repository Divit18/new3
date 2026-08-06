import { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import NavBar from './components/NavBar';
import StaggeredMenu from './components/StaggeredMenu';
import { ToastProvider } from './context/ToastContext';

// Import Screens
import SplashScreen from './screens/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import CityDetails from './screens/CityDetails';
import Auth from './screens/Auth';
import FlightSearch from './screens/FlightSearch';
import FlightResults from './screens/FlightResults';
import FlightDetails from './screens/FlightDetails';
import HotelSearch from './screens/HotelSearch';
import HotelResults from './screens/HotelResults';
import HotelDetails from './screens/HotelDetails';
import TrainBooking from './screens/TrainBooking';
import BusBooking from './screens/BusBooking';
import BookingFlow from './screens/BookingFlow';
import DigitalTicket from './screens/DigitalTicket';
import TripDashboard from './screens/TripDashboard';
import Profile from './screens/Profile';
import AITravelPlanner from './screens/AITravelPlanner';

// App content wrapper that consumes context
function AppContent() {
  const { currentPage, navigate, theme } = useApp();

  // Apply theme class to body
  useEffect(() => {
    document.body.className = theme === 'dark' ? 'dark-theme' : '';
  }, [theme]);

  // Render the current screen
  const renderScreen = () => {
    switch (currentPage) {
      case 'splash': return <SplashScreen />;
      case 'home': return <HomeScreen />;
      case 'cityDetails': return <CityDetails />;
      case 'auth': return <Auth />;
      case 'flightSearch': return <FlightSearch />;
      case 'flightResults': return <FlightResults />;
      case 'flightDetails': return <FlightDetails />;
      case 'hotelSearch': return <HotelSearch />;
      case 'hotelResults': return <HotelResults />;
      case 'hotelDetails': return <HotelDetails />;
      case 'trainBooking': return <TrainBooking />;
      case 'busBooking': return <BusBooking />;
      case 'bookingFlow': return <BookingFlow />;
      case 'digitalTicket': return <DigitalTicket />;
      case 'explore': return <FlightSearch />;
      case 'trips':
      case 'tripDashboard': return <TripDashboard />;
      case 'profile': return <Profile />;
      case 'aiPlanner': return <AITravelPlanner />;
      default: return <HomeScreen />;
    }
  };

  const menuItems = [
    { id: 'home', label: 'Home', ariaLabel: 'Go to home page' },
    { id: 'explore', label: 'Explore', ariaLabel: 'Discover destinations' },
    { id: 'trips', label: 'Trips', ariaLabel: 'Manage your trips' },
    { id: 'aiPlanner', label: 'AI Planner', ariaLabel: 'Plan with AI' },
    { id: 'profile', label: 'Profile', ariaLabel: 'View profile' }
  ];

  const socialItems = [
    { label: 'Instagram', link: '#' },
    { label: 'Twitter', link: '#' },
    { label: 'TikTok', link: '#' }
  ];

  // Don't show NavBar or StaggeredMenu on the auth screen
  const isAuthScreen = currentPage === 'auth';

  return (
    <div className="app-container">
      {!isAuthScreen && (
        <StaggeredMenu
          position="right"
          items={menuItems}
          socialItems={socialItems}
          displaySocials={true}
          displayItemNumbering={true}
          menuButtonColor="var(--text-primary)"
          openMenuButtonColor="#000"
          changeMenuColorOnOpen={true}
          colors={['var(--bg-glass-heavy)', 'var(--bg-secondary)']}
          accentColor="var(--color-primary)"
          isFixed={true}
          onItemClick={(id) => navigate(id)}
        />
      )}
      {renderScreen()}
      {!isAuthScreen && <NavBar />}
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ToastProvider>
  );
}
