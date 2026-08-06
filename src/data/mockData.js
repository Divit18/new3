/* VoyageAI Mock Data — All simulated data for the prototype */

export const USER = {
  name: 'Divit',
  email: 'divit@voyageai.com',
  avatar: null,
  tier: 'Gold',
  points: 24580,
  trips: 18,
  countries: 12,
  miles: 48200,
  currency: 'INR',
  savedTravelers: [
    { name: 'Divit Sharma', passport: 'L42****89', relation: 'Self' },
    { name: 'Priya Sharma', passport: 'M28****34', relation: 'Spouse' },
  ],
};

export const QUICK_CATEGORIES = [
  { id: 'flights', icon: 'flight', label: 'Flights', color: '#0B57D0', bg: 'rgba(11,87,208,0.08)' },
  { id: 'hotels', icon: 'hotel', label: 'Hotels', color: '#1DB954', bg: 'rgba(29,185,84,0.08)' },
  { id: 'trains', icon: 'train', label: 'Trains', color: '#FF6B35', bg: 'rgba(255,107,53,0.08)' },
  { id: 'buses', icon: 'bus', label: 'Buses', color: '#8B5CF6', bg: 'rgba(139,92,246,0.08)' },
  { id: 'packages', icon: 'package', label: 'Packages', color: '#EC4899', bg: 'rgba(236,72,153,0.08)' },
  { id: 'transfers', icon: 'transfer', label: 'Transfers', color: '#14B8A6', bg: 'rgba(20,184,166,0.08)' },
  { id: 'visa', icon: 'visa', label: 'Visa', color: '#F59E0B', bg: 'rgba(245,158,11,0.08)' },
  { id: 'insurance', icon: 'insurance', label: 'Insurance', color: '#6366F1', bg: 'rgba(99,102,241,0.08)' },
];

export const TRENDING_DESTINATIONS = [
  { id: 1, city: 'Tokyo', country: 'Japan', tagline: 'Where tradition meets tomorrow', price: '₹42,999', rating: 4.9, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', explore: [
    { title: 'Senso-ji Temple', type: 'Culture', image: 'https://images.unsplash.com/photo-1532236204992-f5e85c024202?w=400&q=80' },
    { title: 'Shibuya Crossing', type: 'Iconic', image: 'https://images.unsplash.com/photo-1542051812871-757500850028?w=400&q=80' },
    { title: 'Tsukiji Market', type: 'Food', image: 'https://images.unsplash.com/photo-1563514995400-eeef63406f36?w=400&q=80' }
  ] },
  { id: 2, city: 'Paris', country: 'France', tagline: 'The city of light & love', price: '₹55,499', rating: 4.8, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', explore: [
    { title: 'Eiffel Tower', type: 'Landmark', image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400&q=80' },
    { title: 'Louvre Museum', type: 'Art', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&q=80' },
    { title: 'Montmartre', type: 'Neighborhood', image: 'https://images.unsplash.com/photo-1550340499-a6c60fc8287c?w=400&q=80' }
  ] },
  { id: 3, city: 'Bali', country: 'Indonesia', tagline: 'Island of the gods', price: '₹28,999', rating: 4.7, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', explore: [
    { title: 'Ubud Rice Terraces', type: 'Nature', image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400&q=80' },
    { title: 'Uluwatu Temple', type: 'Culture', image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&q=80' },
    { title: 'Seminyak Beaches', type: 'Relaxation', image: 'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?w=400&q=80' }
  ] },
  { id: 4, city: 'Dubai', country: 'UAE', tagline: 'City of gold & grandeur', price: '₹35,999', rating: 4.8, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', explore: [
    { title: 'Burj Khalifa', type: 'Architecture', image: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=400&q=80' },
    { title: 'Desert Safari', type: 'Adventure', image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=400&q=80' },
    { title: 'Dubai Mall', type: 'Shopping', image: 'https://images.unsplash.com/photo-1526462963148-93664d6fa40b?w=400&q=80' }
  ] },
  { id: 5, city: 'Maldives', country: 'Maldives', tagline: 'Paradise on Earth', price: '₹68,999', rating: 4.9, image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80', gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', explore: [
    { title: 'Overwater Bungalows', type: 'Stay', image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&q=80' },
    { title: 'Coral Reefs', type: 'Snorkeling', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80' },
    { title: 'Bioluminescent Beach', type: 'Nightlife', image: 'https://images.unsplash.com/photo-1520116468816-95b69f847357?w=400&q=80' }
  ] },
  { id: 6, city: 'Santorini', country: 'Greece', tagline: 'Sunsets & blue domes', price: '₹62,499', rating: 4.8, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', explore: [
    { title: 'Oia Sunsets', type: 'Views', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5f1?w=400&q=80' },
    { title: 'Blue Domed Churches', type: 'Architecture', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=400&q=80' },
    { title: 'Red Beach', type: 'Nature', image: 'https://images.unsplash.com/photo-1563223771-5fe4038fbfc9?w=400&q=80' }
  ] },
];

export const WEEKEND_ESCAPES = [
  { id: 1, city: 'Goa', days: '2N/3D', price: '₹8,999', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80', tag: 'Beaches' },
  { id: 2, city: 'Manali', days: '2N/3D', price: '₹6,499', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&q=80', tag: 'Mountains' },
  { id: 3, city: 'Udaipur', days: '2N/3D', price: '₹7,999', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&q=80', tag: 'Heritage' },
  { id: 4, city: 'Pondicherry', days: '2N/3D', price: '₹5,999', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&q=80', tag: 'Coastal' },
];

export const POPULAR_AIRLINES = [
  { code: 'AI', name: 'Air India', logo: 'https://images.kiwi.com/airlines/64/AI.png' },
  { code: '6E', name: 'IndiGo', logo: 'https://images.kiwi.com/airlines/64/6E.png' },
  { code: 'SG', name: 'SpiceJet', logo: 'https://images.kiwi.com/airlines/64/SG.png' },
  { code: 'UK', name: 'Vistara', logo: 'https://images.kiwi.com/airlines/64/UK.png' },
  { code: 'EK', name: 'Emirates', logo: 'https://images.kiwi.com/airlines/64/EK.png' },
  { code: 'SQ', name: 'Singapore Airlines', logo: 'https://images.kiwi.com/airlines/64/SQ.png' },
  { code: 'QR', name: 'Qatar Airways', logo: 'https://images.kiwi.com/airlines/64/QR.png' },
  { code: 'BA', name: 'British Airways', logo: 'https://images.kiwi.com/airlines/64/BA.png' },
];

export const AIRPORTS = [
  { code: 'DEL', city: 'New Delhi', name: 'Indira Gandhi International', country: 'India' },
  { code: 'BOM', city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj', country: 'India' },
  { code: 'BLR', city: 'Bengaluru', name: 'Kempegowda International', country: 'India' },
  { code: 'MAA', city: 'Chennai', name: 'Chennai International', country: 'India' },
  { code: 'CCU', city: 'Kolkata', name: 'Netaji Subhas Chandra Bose', country: 'India' },
  { code: 'HYD', city: 'Hyderabad', name: 'Rajiv Gandhi International', country: 'India' },
  { code: 'DXB', city: 'Dubai', name: 'Dubai International', country: 'UAE' },
  { code: 'SIN', city: 'Singapore', name: 'Changi Airport', country: 'Singapore' },
  { code: 'LHR', city: 'London', name: 'Heathrow Airport', country: 'UK' },
  { code: 'NRT', city: 'Tokyo', name: 'Narita International', country: 'Japan' },
  { code: 'CDG', city: 'Paris', name: 'Charles de Gaulle', country: 'France' },
  { code: 'JFK', city: 'New York', name: 'John F. Kennedy International', country: 'USA' },
  { code: 'BKK', city: 'Bangkok', name: 'Suvarnabhumi Airport', country: 'Thailand' },
  { code: 'DOH', city: 'Doha', name: 'Hamad International', country: 'Qatar' },
];

export const FLIGHTS = [
  {
    id: 'FL001', airline: { name: 'Air India', logo: 'https://images.kiwi.com/airlines/64/AI.png' }, airlineCode: 'AI', flightNo: 'AI-302',
    origin: { code: 'DEL', city: 'New Delhi' }, destination: { code: 'NRT', city: 'Tokyo' },
    departureTime: '06:15', arrivalTime: '18:45', duration: '8h 00m', stops: 0,
    price: { formatted: '₹42,999' }, originalPrice: 52999, cabin: 'Economy', seatsLeft: 4,
    equipment: 'Boeing 787-9 Dreamliner', wifi: true, entertainment: true,
    meal: 'Included', baggage: '23 kg', co2: '285 kg',
    refundable: true, rating: 4.5,
  },
  {
    id: 'FL002', airline: { name: 'Emirates', logo: 'https://images.kiwi.com/airlines/64/EK.png' }, airlineCode: 'EK', flightNo: 'EK-511',
    origin: { code: 'DEL', city: 'New Delhi' }, destination: { code: 'NRT', city: 'Tokyo' },
    departureTime: '02:30', arrivalTime: '19:50', duration: '11h 50m', stops: 1,
    stopCity: 'Dubai', price: { formatted: '₹38,499' }, originalPrice: 45999, cabin: 'Economy',
    seatsLeft: 12, equipment: 'Airbus A380', wifi: true, entertainment: true,
    meal: 'Included', baggage: '30 kg', co2: '340 kg',
    refundable: true, rating: 4.8,
  },
  {
    id: 'FL003', airline: { name: 'Singapore Airlines', logo: 'https://images.kiwi.com/airlines/64/SQ.png' }, airlineCode: 'SQ', flightNo: 'SQ-403',
    origin: { code: 'DEL', city: 'New Delhi' }, destination: { code: 'NRT', city: 'Tokyo' },
    departureTime: '10:20', arrivalTime: '22:40', duration: '9h 50m', stops: 1,
    stopCity: 'Singapore', price: { formatted: '₹45,999' }, originalPrice: 54999, cabin: 'Economy',
    seatsLeft: 8, equipment: 'Boeing 777-300ER', wifi: true, entertainment: true,
    meal: 'Included', baggage: '25 kg', co2: '310 kg',
    refundable: true, rating: 4.9,
  },
  {
    id: 'FL004', airline: { name: 'IndiGo', logo: 'https://images.kiwi.com/airlines/64/6E.png' }, airlineCode: '6E', flightNo: '6E-1842',
    origin: { code: 'DEL', city: 'New Delhi' }, destination: { code: 'NRT', city: 'Tokyo' },
    departureTime: '23:50', arrivalTime: '12:30', duration: '9h 10m', stops: 0,
    price: { formatted: '₹35,999' }, originalPrice: 42999, cabin: 'Economy', seatsLeft: 2,
    equipment: 'Airbus A321neo XLR', wifi: false, entertainment: false,
    meal: 'Paid', baggage: '15 kg', co2: '265 kg',
    refundable: false, rating: 4.1,
  },
  {
    id: 'FL005', airline: { name: 'Qatar Airways', logo: 'https://images.kiwi.com/airlines/64/QR.png' }, airlineCode: 'QR', flightNo: 'QR-571',
    origin: { code: 'DEL', city: 'New Delhi' }, destination: { code: 'NRT', city: 'Tokyo' },
    departureTime: '04:10', arrivalTime: '21:30', duration: '13h 50m', stops: 1,
    stopCity: 'Doha', price: { formatted: '₹41,999' }, originalPrice: 48999, cabin: 'Economy',
    seatsLeft: 15, equipment: 'Boeing 777-9', wifi: true, entertainment: true,
    meal: 'Included', baggage: '30 kg', co2: '355 kg',
    refundable: true, rating: 4.7,
  },
  {
    id: 'FL006', airline: { name: 'Vistara', logo: 'https://images.kiwi.com/airlines/64/UK.png' }, airlineCode: 'UK', flightNo: 'UK-104',
    origin: { code: 'DEL', city: 'New Delhi' }, destination: { code: 'NRT', city: 'Tokyo' },
    departureTime: '08:00', arrivalTime: '20:15', duration: '8h 45m', stops: 0,
    price: { formatted: '₹48,999' }, originalPrice: 56999, cabin: 'Premium Economy', seatsLeft: 6,
    equipment: 'Boeing 787-9', wifi: true, entertainment: true,
    meal: 'Included', baggage: '25 kg', co2: '290 kg',
    refundable: true, rating: 4.6,
  },
];

export const HOTELS = [
  {
    id: 'HT001', name: 'The Ritz-Carlton, Tokyo', type: 'Luxury Hotel',
    city: 'Tokyo', district: 'Roppongi', rating: 4.9, reviews: 2847,
    price: 28999, originalPrice: 35999, perNight: true,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
    ],
    amenities: ['pool', 'spa', 'gym', 'wifi', 'restaurant', 'bar', 'parking', 'concierge'],
    tags: ['Luxury', 'City View', 'Spa'],
    description: 'Perched above the Roppongi skyline, The Ritz-Carlton Tokyo offers unparalleled luxury with panoramic views of Mount Fuji and Tokyo Tower.',
    rooms: [
      { type: 'Deluxe Room', size: '52 m²', bed: 'King', price: 28999, view: 'City View' },
      { type: 'Club Suite', size: '80 m²', bed: 'King', price: 45999, view: 'Mt. Fuji View' },
      { type: 'Presidential Suite', size: '220 m²', bed: 'King', price: 125999, view: 'Panoramic' },
    ],
  },
  {
    id: 'HT002', name: 'Park Hyatt Tokyo', type: 'Luxury Hotel',
    city: 'Tokyo', district: 'Shinjuku', rating: 4.8, reviews: 3421,
    price: 24999, originalPrice: 30999, perNight: true,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80',
    ],
    amenities: ['pool', 'spa', 'gym', 'wifi', 'restaurant', 'bar'],
    tags: ['Iconic', 'Sky Pool', 'Fine Dining'],
    description: 'Made famous by Lost in Translation, the Park Hyatt occupies the top floors of the Shinjuku Park Tower with breathtaking city panoramas.',
    rooms: [
      { type: 'Park Room', size: '55 m²', bed: 'King', price: 24999, view: 'Park View' },
      { type: 'Park Suite', size: '100 m²', bed: 'King', price: 52999, view: 'City View' },
    ],
  },
  {
    id: 'HT003', name: 'Aman Tokyo', type: 'Luxury Hotel',
    city: 'Tokyo', district: 'Otemachi', rating: 4.9, reviews: 1256,
    price: 55999, originalPrice: 65999, perNight: true,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80',
    ],
    amenities: ['spa', 'gym', 'wifi', 'restaurant', 'concierge', 'onsen'],
    tags: ['Ultra Luxury', 'Japanese Minimalism', 'Onsen'],
    description: 'Aman Tokyo brings its signature serenity to the heart of the city, blending traditional Japanese design with contemporary luxury.',
    rooms: [
      { type: 'Deluxe Room', size: '71 m²', bed: 'King', price: 55999, view: 'Imperial Palace' },
      { type: 'Aman Suite', size: '155 m²', bed: 'King', price: 98999, view: 'Panoramic' },
    ],
  },
  {
    id: 'HT004', name: 'HOSHINOYA Tokyo', type: 'Ryokan',
    city: 'Tokyo', district: 'Otemachi', rating: 4.7, reviews: 856,
    price: 42999, originalPrice: 48999, perNight: true,
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&q=80',
    ],
    amenities: ['onsen', 'spa', 'wifi', 'restaurant', 'tea_ceremony'],
    tags: ['Traditional', 'Onsen', 'Ryokan'],
    description: 'An urban ryokan experience with traditional tatami rooms, private onsen, and tea ceremony services in the heart of Tokyo.',
    rooms: [
      { type: 'Kiku Room', size: '48 m²', bed: 'Futon', price: 42999, view: 'Garden' },
    ],
  },
  {
    id: 'HT005', name: 'Shinjuku Granbell Hotel', type: 'Boutique Hotel',
    city: 'Tokyo', district: 'Shinjuku', rating: 4.4, reviews: 4521,
    price: 8999, originalPrice: 11999, perNight: true,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80',
    ],
    amenities: ['wifi', 'restaurant', 'bar', 'laundry'],
    tags: ['Budget Friendly', 'Great Location', 'Modern'],
    description: 'A stylish boutique hotel in the heart of Kabukicho, perfect for travelers who want to be at the center of Tokyo\'s vibrant nightlife.',
    rooms: [
      { type: 'Standard Double', size: '18 m²', bed: 'Double', price: 8999, view: 'City' },
      { type: 'Superior Twin', size: '24 m²', bed: 'Twin', price: 12999, view: 'City' },
    ],
  },
];

export const TRAIN_ROUTES = [
  { id: 'TR001', from: 'New Delhi', to: 'Mumbai', train: 'Rajdhani Express', number: '12952', departure: '16:55', arrival: '08:35', duration: '15h 40m', date: '2026-08-15', classes: ['1A', '2A', '3A'], price: { '1A': 4455, '2A': 2655, '3A': 1835 }, available: { '1A': 12, '2A': 45, '3A': 120 }, status: 'Available', pantry: true, rating: 4.5 },
  { id: 'TR002', from: 'New Delhi', to: 'Varanasi', train: 'Shiv Ganga Express', number: '12559', departure: '19:00', arrival: '06:45', duration: '11h 45m', date: '2026-08-15', classes: ['2A', '3A', 'SL'], price: { '2A': 1605, '3A': 1135, 'SL': 485 }, available: { '2A': 32, '3A': 85, 'SL': 200 }, status: 'Available', pantry: true, rating: 4.2 },
  { id: 'TR003', from: 'New Delhi', to: 'Jaipur', train: 'Shatabdi Express', number: '12016', departure: '06:05', arrival: '10:30', duration: '4h 25m', date: '2026-08-15', classes: ['CC', 'EC'], price: { 'CC': 785, 'EC': 1505 }, available: { 'CC': 65, 'EC': 20 }, status: 'Available', pantry: true, rating: 4.6 },
];

export const BUS_ROUTES = [
  { id: 'BU001', from: 'Delhi', to: 'Jaipur', operator: 'Royal Cruiser', type: 'AC Sleeper', departure: '22:00', arrival: '04:30', duration: '6h 30m', price: 899, rating: 4.3, seats: 24, amenities: ['ac', 'blanket', 'charging', 'water'], busType: 'Volvo Multi-Axle' },
  { id: 'BU002', from: 'Delhi', to: 'Manali', operator: 'HRTC Deluxe', type: 'AC Semi-Sleeper', departure: '17:00', arrival: '06:00', duration: '13h', price: 1299, rating: 4.1, seats: 36, amenities: ['ac', 'blanket', 'charging'], busType: 'Volvo B11R' },
  { id: 'BU003', from: 'Delhi', to: 'Agra', operator: 'Luxuria Express', type: 'Luxury Coach', departure: '06:00', arrival: '09:30', duration: '3h 30m', price: 599, rating: 4.5, seats: 40, amenities: ['ac', 'wifi', 'entertainment', 'snacks'], busType: 'Mercedes Luxury' },
];

export const UPCOMING_TRIPS = [
  {
    id: 'UT001', type: 'flight', destination: 'Tokyo, Japan',
    date: 'Aug 15 – Aug 22, 2026', status: 'Confirmed',
    daysLeft: 9, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80',
    booking: { flight: 'AI-302', hotel: 'The Ritz-Carlton', totalCost: '₹1,85,998' },
  },
];

export const PRICE_ALERTS = [
  { route: 'DEL → BKK', currentPrice: '₹14,999', change: -18, trend: 'down' },
  { route: 'BOM → SIN', currentPrice: '₹11,499', change: -12, trend: 'down' },
  { route: 'DEL → DXB', currentPrice: '₹18,999', change: 5, trend: 'up' },
];

export const AI_PLANNER_MESSAGES = [
  { role: 'assistant', content: "Hello! I'm your AI travel planner. Tell me where you'd like to go, your budget, and how many days you have — I'll craft the perfect itinerary! ✨" },
];

export const AI_SAMPLE_ITINERARY = {
  destination: 'Tokyo, Japan',
  days: 7,
  budget: '₹1,50,000',
  dailyPlan: [
    { day: 1, title: 'Arrival & Shinjuku', activities: ['Arrive at Narita Airport', 'Check-in at hotel', 'Explore Shinjuku', 'Robot Restaurant'], hotel: 'Park Hyatt Tokyo', cost: '₹32,000' },
    { day: 2, title: 'Traditional Tokyo', activities: ['Senso-ji Temple', 'Asakusa district', 'Tea ceremony', 'Sumida River cruise'], hotel: 'Park Hyatt Tokyo', cost: '₹8,500' },
    { day: 3, title: 'Pop Culture', activities: ['Akihabara', 'Harajuku fashion', 'Meiji Shrine', 'Shibuya Crossing'], hotel: 'Park Hyatt Tokyo', cost: '₹6,000' },
    { day: 4, title: 'Day Trip to Mt. Fuji', activities: ['Bullet train to Kawaguchiko', 'Lake cruise', 'Hot spring onsen', 'Return evening'], hotel: 'Park Hyatt Tokyo', cost: '₹12,000' },
    { day: 5, title: 'Tsukiji & Ginza', activities: ['Tsukiji Outer Market', 'Sushi breakfast', 'Ginza shopping', 'TeamLab Borderless'], hotel: 'Park Hyatt Tokyo', cost: '₹15,000' },
    { day: 6, title: 'Odaiba & Roppongi', activities: ['Odaiba seaside', 'Unicorn Gundam', 'Mori Art Museum', 'Tokyo Tower night'], hotel: 'Park Hyatt Tokyo', cost: '₹9,000' },
    { day: 7, title: 'Departure', activities: ['Morning shopping', 'Pack souvenirs', 'Airport transfer', 'Departure'], hotel: null, cost: '₹4,500' },
  ],
  budgetBreakdown: { flights: 43000, hotel: 55000, food: 21000, activities: 18000, transport: 8000, shopping: 5000 },
  packingList: ['Passport & visa', 'Travel adapter (Type A/B)', 'Comfortable walking shoes', 'Light rain jacket', 'Sunscreen', 'Portable WiFi/SIM card', 'Cash (Yen)', 'IC Card (Suica/Pasmo)'],
};

export const SEAT_MAP = {
  rows: 30,
  columns: ['A', 'B', 'C', '', 'D', 'E', 'F'],
  occupied: ['1A','1B','1C','1D','1E','1F','2A','2C','2D','3B','3E','4A','4F','5C','5D','6A','6B','7E','7F','8A','8C','9D','10B','10E','11A','11F','12C','12D','15A','15B','15C','15D','15E','15F','20A','20F','25C','25D'],
  exit: [1, 15],
  premium: [1, 2, 3, 4, 5],
};

export const AMENITY_ICONS = {
  pool: '🏊', spa: '💆', gym: '🏋️', wifi: '📶', restaurant: '🍽️',
  bar: '🍸', parking: '🅿️', concierge: '🛎️', onsen: '♨️',
  tea_ceremony: '🍵', laundry: '👔', ac: '❄️', blanket: '🛏️',
  charging: '🔌', water: '💧', entertainment: '📺', snacks: '🍿',
};

export const LOYALTY_TIERS = [
  { name: 'Bronze', min: 0, max: 10000, color: '#CD7F32', icon: '🥉' },
  { name: 'Silver', min: 10001, max: 25000, color: '#C0C0C0', icon: '🥈' },
  { name: 'Gold', min: 25001, max: 50000, color: '#FFD700', icon: '🥇' },
  { name: 'Platinum', min: 50001, max: 100000, color: '#E5E4E2', icon: '💎' },
  { name: 'Diamond', min: 100001, max: Infinity, color: '#B9F2FF', icon: '👑' },
];

export function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}
