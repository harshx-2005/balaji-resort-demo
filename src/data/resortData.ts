export interface Room {
  id: string;
  name: string;
  category: 'deluxe' | 'suite' | 'family';
  price: number;
  occupancy: string;
  bedding: string;
  size: string;
  view: string;
  description: string;
  mainImage: string;
  gallery: string[];
  amenities: string[];
  featured: boolean;
}

export interface Experience {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  duration?: string;
  highlight: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  avatar?: string;
  highlight: string;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'rooms' | 'pool' | 'reception' | 'games' | 'dining' | 'property' | 'views';
  image: string;
}

export const roomsData: Room[] = [
  {
    id: 'deluxe-valley-view',
    name: 'Deluxe Valley View Room',
    category: 'deluxe',
    price: 4500,
    occupancy: '2 Adults + 1 Child',
    bedding: 'King Size Bed',
    size: '380 Sq. Ft.',
    view: 'Panoramic Western Ghats & Forest',
    description: 'Immerse yourself in mountain living. Wake up to misty mornings and step onto your private sit-out balcony overlooking the verdant Mahabaleshwar valley. Equipped with premium comforts and classic design elements.',
    mainImage: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1200',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200',
      'https://images.unsplash.com/photo-1582719478250-c89cae4db85b?q=80&w=1200'
    ],
    amenities: ['Scenic Balcony', 'Air Conditioning', 'High Speed WiFi', 'Flat Screen TV', 'Tea & Coffee Maker', 'Premium Toiletries', 'Plush Bedding', 'Room Service'],
    featured: true
  },
  {
    id: 'executive-poolside-suite',
    name: 'Executive Poolside Suite',
    category: 'suite',
    price: 6800,
    occupancy: '2 Adults + 2 Children',
    bedding: 'King Size Bed + Sofa Cum Bed',
    size: '520 Sq. Ft.',
    view: 'Pool View & Landscaped Gardens',
    description: 'Designed for discerning travelers who value space and leisure. Our Executive Suites feature a separate living area, direct visual access to the pool deck, and elegant bath spaces that invite relaxation.',
    mainImage: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1200',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200'
    ],
    amenities: ['Direct Pool View', 'Separate Living Space', 'Bathtub', 'Mini Fridge', 'Air Conditioning', 'Free High Speed WiFi', 'Two Flat Screen TVs', 'Complimentary Fruit Basket', 'Premium Toiletries'],
    featured: true
  },
  {
    id: 'royal-family-suite',
    name: 'Royal Family Suite',
    category: 'family',
    price: 9500,
    occupancy: '4 Adults + 2 Children',
    bedding: 'Two Queen Beds',
    size: '720 Sq. Ft.',
    view: '360° Valley & Garden Views',
    description: 'The ultimate sanctuary for families. A spacious layout featuring two interconnected rooms, two designer bathrooms, and an expansive private terrace. Experience the true promise of Check In As Guests, Leave As Family.',
    mainImage: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200',
      'https://images.unsplash.com/photo-1582719478250-c89cae4db85b?q=80&w=1200',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200'
    ],
    amenities: ['Interconnected Rooms', 'Private Sun Terrace', '2 Full Designer Bathrooms', 'Dining Area', 'Air Conditioning', 'Free WiFi', 'Mini Bar', 'Tea & Coffee Bar', '24/7 Room Service', 'Bathrobes & Slippers'],
    featured: true
  }
];

export const experiencesData: Experience[] = [
  {
    id: 'swimming-pool',
    title: 'Swimming Pool Experience',
    subtitle: 'An Oasis of Rejuvenation',
    description: 'Submerge into pure relaxation. Our crystal-clear temperature-controlled pool is bordered by green hills and comfortable loungers, perfect for afternoon swims.',
    longDescription: 'Immerse yourself in our beautifully landscaped outdoor pool. Bordered by the lush forests of Mahabaleshwar and surrounded by a premium wooden deck and comfortable lounge chairs, it is the perfect spot for a refreshing dip or an afternoon of reading in the sun. Our separate shallow kids section ensures that the little ones can play safely, creating joyful moments for the whole family.',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200'
    ],
    highlight: 'Temperature controlled with a separate safe section for kids.'
  },
  {
    id: 'mountain-morning',
    title: 'Mountain Morning Views',
    subtitle: 'Awake Above the Clouds',
    description: 'Sip hot local tea on our sunrise terraces while watching the morning fog lift off the Mahabaleshwar valleys, revealing spectacular forest horizons.',
    longDescription: 'Every morning at Balaji Excellency is a visual symphony. Watch the mist softly roll over the valleys of Mahabaleshwar as the golden sun rises over the peaks. We offer sunrise tea sessions on our custom viewpoints, allowing you to breathe in the cleanest mountain air and start your day in complete tranquility and harmony with nature.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1200'
    ],
    highlight: 'Stunning panoramic views of the Western Ghats from private balconies.'
  },
  {
    id: 'homely-food',
    title: 'Homely Food Experience',
    subtitle: 'Cooked with Love and Local Spices',
    description: 'Savor regional Maharashtrian dishes, fresh farm-to-table vegetables, and authentic strawberry desserts prepared fresh by our local chefs.',
    longDescription: 'Our culinary philosophy is simple: warm, hearty, and cooked just like home. From authentic local Maharashtrian Thalis and signature hand-ground masalas to multi-cuisine family meals, we prepare everything fresh with locally sourced organic produce. Indulge in Mahabaleshwar\'s famous strawberries with fresh cream sourced directly from neighboring farms.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200'
    ],
    highlight: 'Customizable kids menu and fresh organic farm-sourced ingredients.'
  },
  {
    id: 'gaming-zone',
    title: 'Indoor Gaming Zone',
    subtitle: 'Endless Play for All Ages',
    description: 'Engage in friendly competitions with Carrom, Table Tennis, Chess, and an array of board games designed to bring families closer together.',
    longDescription: 'Our gaming zone is designed to foster connection. Put away the digital screens and engage in friendly games of Table Tennis, Carrom, Foosball, or classic board games. Located adjacent to the library lounge, it provides a warm and comfortable indoor space where children, parents, and grandparents can play and laugh together.',
    image: 'https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?q=80&w=1200',
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200'
    ],
    highlight: 'Fully equipped games lounge open from 8:00 AM to 10:00 PM.'
  }
];

export const reviewsData: Review[] = [
  {
    id: '1',
    author: 'Sunil Deshmukh',
    location: 'Mumbai, India',
    rating: 5,
    date: 'May 2026',
    comment: 'An absolutely delightful experience! True to their tagline, we checked in as guests and honestly left feeling like family. The hosts were incredibly welcoming, the rooms were clean and spacious, and the kids loved the swimming pool. Highly recommend their homely Maharashtrian meals!',
    highlight: 'True to their tagline... left feeling like family.',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100'
  },
  {
    id: '2',
    author: 'Priya Sharma',
    location: 'Pune, India',
    rating: 5,
    date: 'April 2026',
    comment: 'The highlight of our stay was the panoramic mountain views from our room balcony. Getting up early in the morning with tea, sitting in silence above the mist, it was so refreshing. The property is accessible, extremely family-friendly, and value for money. Special thanks to the staff for helping my elderly mother.',
    highlight: 'Panoramic mountain views and extremely family-friendly.',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100'
  },
  {
    id: '3',
    author: 'Amit & Rahul Patel',
    location: 'Surat, India',
    rating: 5,
    date: 'June 2026',
    comment: 'What a beautiful weekend getaway! The pool is clean and well-maintained. The resort has a wonderful inclusive vibe, they are LGBTQ+ friendly, and went out of their way to customize our dinner menu. Safe parking space and strong Wi-Fi if you need to attend a quick call.',
    highlight: 'Wonderful inclusive vibe, clean pool, custom dinners.',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100'
  }
];

export const galleryData: GalleryItem[] = [
  // Rooms
  { id: 'g1', title: 'Deluxe Room Bedding', category: 'rooms', image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1200' },
  { id: 'g2', title: 'Executive Suite Lounge', category: 'rooms', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200' },
  { id: 'g3', title: 'Royal Suite Interior', category: 'rooms', image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200' },
  
  // Pool
  { id: 'g4', title: 'Landscape Pool View', category: 'pool', image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200' },
  { id: 'g5', title: 'Pool deck sunbeds', category: 'pool', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200' },
  
  // Reception/Property
  { id: 'g6', title: 'Warm Lobby Welcome', category: 'reception', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200' },
  
  // Indoor Games
  { id: 'g7', title: 'Table Tennis Lounge', category: 'games', image: 'https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?q=80&w=1200' },
  
  // Dining
  { id: 'g8', title: 'Homely Buffet Layout', category: 'dining', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200' },
  
  // Views
  { id: 'g9', title: 'Sunrise Mountain Mist', category: 'views', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200' }
];
