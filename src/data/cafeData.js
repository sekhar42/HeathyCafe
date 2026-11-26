export const CAFE_CONFIG = {
  name: 'Healthy Cafe',
  tagline: 'EAT FRESH. FEEL GOOD. LIVE BETTER.',
  subTagline: 'FRESH FOOD. BETTER CHOICES.',
  taxRate: 0.05,
  deliveryFee: 35,
  freeDeliveryThreshold: 699,
  contact: {
    addressPlaceholder: 'NIT Durgapur Campus, Durgapur, West Bengal — 713209',
    phonePlaceholder: '+91 98765 43210',
    emailPlaceholder: 'healthycafe@gmail.com',
    hoursPlaceholder: 'Monday – Sunday: 7:30 AM – 10:00 PM',
    mapEmbedNote:
      'NIT Durgapur Campus, Durgapur, West Bengal — Replace with a Google Maps embed iframe in src/data/cafeData.js if needed.',
    socials: {
      instagram: '#instagram-placeholder',
      facebook: '#facebook-placeholder',
      youtube: '#youtube-placeholder',
    },
  },
};

export const HOME_CATEGORIES = [
  { id: 'smoothies', name: 'Smoothies & Juices', image: '/images/dishes/banana-pb-smoothie.jpg', category: 'Smoothies & Juices' },
  { id: 'bowls', name: 'Healthy Bowls', image: '/images/dishes/berry-blast-bowl.jpg', category: 'Healthy Bowls' },
  { id: 'salads', name: 'Salads', image: '/images/dishes/mediterranean-salad.jpg', category: 'Salads' },
  { id: 'breakfast', name: 'Breakfast', image: '/images/dishes/avocado-toast.jpg', category: 'Breakfast' },
  { id: 'protein', name: 'Protein Meals', image: '/images/dishes/grilled-chicken-bowl.jpg', category: 'Protein Meals' },
  { id: 'indian', name: 'Healthy Indian', image: '/images/dishes/healthy-veg-thali.jpg', category: 'Healthy Indian' },
  { id: 'wraps', name: 'Sandwiches & Wraps', image: '/images/dishes/paneer-tikka-wrap.jpg', category: 'Sandwiches & Wraps' },
  { id: 'coffee', name: 'Coffee & Beverages', image: '/images/dishes/matcha-latte.jpg', category: 'Coffee & Beverages' },
];

export const CUSTOMER_FAVOURITE_IDS = [
  'berry-blast-bowl',
  'avocado-toast',
  'grilled-chicken-bowl',
  'paneer-protein-bowl',
  'banana-pb-smoothie',
  'mediterranean-salad',
];

export const RESERVATION_TIME_SLOTS = [
  '8:30 AM',
  '9:30 AM',
  '10:30 AM',
  '12:30 PM',
  '1:30 PM',
  '2:30 PM',
  '5:30 PM',
  '6:30 PM',
  '7:30 PM',
  '8:30 PM',
];
