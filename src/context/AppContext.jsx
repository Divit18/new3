import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentPage, setCurrentPage] = useState('splash');
  const [previousPage, setPreviousPage] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('voyageai-theme') || 'light');
  const [searchHistory, setSearchHistory] = useState([]);
  const [bookingState, setBookingState] = useState({
    type: null, // 'flight', 'hotel', 'train', 'bus'
    selected: null,
    travelers: [],
    extras: {},
    payment: null,
  });
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('voyageai-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          name: firebaseUser.displayName || 'User',
          email: firebaseUser.email,
          avatar: firebaseUser.photoURL || 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
          uid: firebaseUser.uid,
          memberSince: 'Just now'
        });
      } else {
        // If we really logged out from firebase, or haven't logged in
        // For fallback, we might leave it null until logged in.
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const navigate = useCallback((page, data) => {
    let targetPage = page;
    
    // Auth guard for profile
    if (page === 'profile' && !user) {
      targetPage = 'auth';
    }

    setPreviousPage(currentPage);
    setCurrentPage(targetPage);
    
    if (data?.flight) setSelectedFlight(data.flight);
    if (data?.hotel) setSelectedHotel(data.hotel);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage, user]);

  const goBack = useCallback(() => {
    if (previousPage) {
      setCurrentPage(previousPage);
      setPreviousPage(null);
    }
  }, [previousPage]);

  const toggleTheme = useCallback(() => {
    setTheme(t => t === 'light' ? 'dark' : 'light');
  }, []);

  const addNotification = useCallback((message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3500);
  }, []);

  const value = {
    currentPage, navigate, goBack, previousPage,
    theme, toggleTheme,
    searchHistory, setSearchHistory,
    user, setUser,
    bookingState, setBookingState,
    selectedFlight, setSelectedFlight,
    selectedHotel, setSelectedHotel,
    selectedSeat, setSelectedSeat,
    selectedCity, setSelectedCity,
    notifications, addNotification,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
