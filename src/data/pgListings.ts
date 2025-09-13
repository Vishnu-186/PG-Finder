import { PGListing } from '../types';

// Mock PG listings data with expanded options for Hyderabad
export const allPGs: PGListing[] = [
  // Kukatpally
  {
    id: 'pg1',
    name: 'Comfort Zone PG',
    description: 'Modern PG accommodation with all amenities near JNTU. Well-maintained rooms with 24/7 security and excellent connectivity to IT hubs.',
    location: 'Kukatpally, Hyderabad',
    price: 10000,
    gender: 'male',
    rating: 4.5,
    amenities: ['WiFi', 'AC', 'Power Backup', 'Fridge', 'TV', 'Washing Machine', 'Geyser', 'CCTV'],
    images: [
      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
      'https://images.pexels.com/photos/2029731/pexels-photo-2029731.jpeg',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: false,
    featured: true,
    depositMonths: 2,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 8 PM', allowed: true },
      { name: 'Food delivery allowed', allowed: true }
    ],
    ownerName: 'Rajesh Kumar',
    ownerPhone: '+919876543210',
    ownerEmail: 'rajesh@example.com',
    coordinates: { lat: 17.4851, lng: 78.4056 }
  },
  {
    id: 'pg2',
    name: 'Student Hub Hostel',
    description: 'Affordable hostel accommodation for students near KPHB. Clean rooms with study area and recreational facilities.',
    location: 'Kukatpally, Hyderabad',
    price: 8000,
    gender: 'male',
    rating: 4.2,
    amenities: ['WiFi', 'Power Backup', 'TV', 'Washing Machine', 'CCTV'],
    images: [
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
      'https://images.pexels.com/photos/2029719/pexels-photo-2029719.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: true,
    featured: false,
    depositMonths: 1,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 7 PM', allowed: true }
    ],
    ownerName: 'Suresh Reddy',
    ownerPhone: '+919876543211',
    ownerEmail: 'suresh@example.com',
    coordinates: { lat: 17.4875, lng: 78.4089 }
  },

  // Ameerpet
  {
    id: 'pg3',
    name: 'Tech Nest PG',
    description: 'Premium PG near all major IT training institutes. Perfect for working professionals and students with modern amenities.',
    location: 'Ameerpet, Hyderabad',
    price: 12000,
    gender: 'female',
    rating: 4.7,
    amenities: ['WiFi', 'AC', 'Power Backup', 'Fridge', 'TV', 'Gym', 'CCTV'],
    images: [
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
      'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: false,
    featured: true,
    depositMonths: 2,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 8 PM', allowed: true }
    ],
    ownerName: 'Priya Sharma',
    ownerPhone: '+919876543212',
    ownerEmail: 'priya@example.com',
    coordinates: { lat: 17.4374, lng: 78.4482 }
  },
  {
    id: 'pg4',
    name: 'Metro View PG',
    description: 'Conveniently located near Ameerpet Metro Station. Easy access to all parts of the city with comfortable living spaces.',
    location: 'Ameerpet, Hyderabad',
    price: 9500,
    gender: 'unisex',
    rating: 4.3,
    amenities: ['WiFi', 'AC', 'Power Backup', 'TV', 'CCTV', 'Parking'],
    images: [
      'https://images.pexels.com/photos/2029731/pexels-photo-2029731.jpeg',
      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: false,
    featured: false,
    depositMonths: 1,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 9 PM', allowed: true }
    ],
    ownerName: 'Venkat Rao',
    ownerPhone: '+919876543213',
    ownerEmail: 'venkat@example.com',
    coordinates: { lat: 17.4399, lng: 78.4483 }
  },

  // Gachibowli
  {
    id: 'pg5',
    name: 'Silicon Stay',
    description: 'Luxury PG accommodation near DLF Cybercity. Premium facilities for IT professionals with world-class amenities.',
    location: 'Gachibowli, Hyderabad',
    price: 15000,
    gender: 'male',
    rating: 4.8,
    amenities: ['WiFi', 'AC', 'Power Backup', 'Fridge', 'TV', 'Gym', 'Swimming Pool', 'CCTV'],
    images: [
      'https://images.pexels.com/photos/2034335/pexels-photo-2034335.jpeg',
      'https://images.pexels.com/photos/2029731/pexels-photo-2029731.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: false,
    featured: true,
    depositMonths: 2,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 9 PM', allowed: true }
    ],
    ownerName: 'Kiran Kumar',
    ownerPhone: '+919876543214',
    ownerEmail: 'kiran@example.com',
    coordinates: { lat: 17.4435, lng: 78.3479 }
  },
  {
    id: 'pg6',
    name: 'IT Hub Residency',
    description: 'Modern PG for IT professionals in the heart of Gachibowli. Close to major tech companies with excellent facilities.',
    location: 'Gachibowli, Hyderabad',
    price: 13500,
    gender: 'female',
    rating: 4.6,
    amenities: ['WiFi', 'AC', 'Power Backup', 'Fridge', 'TV', 'CCTV', 'Food Included'],
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: true,
    featured: true,
    depositMonths: 2,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 8 PM', allowed: true }
    ],
    ownerName: 'Lakshmi Devi',
    ownerPhone: '+919876543215',
    ownerEmail: 'lakshmi@example.com',
    coordinates: { lat: 17.4402, lng: 78.3491 }
  },

  // Madhapur
  {
    id: 'pg7',
    name: 'Cyber Heights PG',
    description: 'Modern PG with excellent connectivity to HITEC City and Financial District. Perfect for young professionals.',
    location: 'Madhapur, Hyderabad',
    price: 14000,
    gender: 'female',
    rating: 4.6,
    amenities: ['WiFi', 'AC', 'Power Backup', 'Fridge', 'TV', 'CCTV'],
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/2029719/pexels-photo-2029719.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: true,
    featured: true,
    depositMonths: 2,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 8 PM', allowed: true }
    ],
    ownerName: 'Lakshmi Rao',
    ownerPhone: '+919876543216',
    ownerEmail: 'lakshmirao@example.com',
    coordinates: { lat: 17.4483, lng: 78.3915 }
  },
  {
    id: 'pg8',
    name: 'HITEC City Homes',
    description: 'Premium accommodation near HITEC City with modern amenities and 24/7 security. Ideal for working professionals.',
    location: 'Madhapur, Hyderabad',
    price: 16000,
    gender: 'male',
    rating: 4.7,
    amenities: ['WiFi', 'AC', 'Power Backup', 'Fridge', 'TV', 'Gym', 'CCTV', 'Parking'],
    images: [
      'https://images.pexels.com/photos/2034335/pexels-photo-2034335.jpeg',
      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: false,
    featured: false,
    depositMonths: 3,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 10 PM', allowed: true }
    ],
    ownerName: 'Ravi Teja',
    ownerPhone: '+919876543217',
    ownerEmail: 'ravi@example.com',
    coordinates: { lat: 17.4504, lng: 78.3808 }
  },

  // Kondapur
  {
    id: 'pg9',
    name: 'Green Valley PG',
    description: 'Peaceful PG accommodation in Kondapur with lush green surroundings. Perfect blend of comfort and nature.',
    location: 'Kondapur, Hyderabad',
    price: 11000,
    gender: 'unisex',
    rating: 4.4,
    amenities: ['WiFi', 'AC', 'Power Backup', 'TV', 'CCTV', 'Garden'],
    images: [
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
      'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: false,
    featured: false,
    depositMonths: 2,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 8 PM', allowed: true }
    ],
    ownerName: 'Srinivas Reddy',
    ownerPhone: '+919876543218',
    ownerEmail: 'srinivas@example.com',
    coordinates: { lat: 17.4647, lng: 78.3648 }
  },

  // Miyapur
  {
    id: 'pg10',
    name: 'Metro Link PG',
    description: 'Conveniently located near Miyapur Metro Station. Easy connectivity to all parts of Hyderabad with modern facilities.',
    location: 'Miyapur, Hyderabad',
    price: 9000,
    gender: 'male',
    rating: 4.1,
    amenities: ['WiFi', 'Power Backup', 'TV', 'CCTV', 'Washing Machine'],
    images: [
      'https://images.pexels.com/photos/2029731/pexels-photo-2029731.jpeg',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: false,
    featured: false,
    depositMonths: 1,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 7 PM', allowed: true }
    ],
    ownerName: 'Mahesh Kumar',
    ownerPhone: '+919876543219',
    ownerEmail: 'mahesh@example.com',
    coordinates: { lat: 17.5123, lng: 78.3542 }
  },

  // Gandimaisamma
  {
    id: 'pg11',
    name: 'Sunrise Residency',
    description: 'Affordable and comfortable PG accommodation in Gandimaisamma. Good connectivity to IT corridor and city center.',
    location: 'Gandimaisamma, Hyderabad',
    price: 7500,
    gender: 'female',
    rating: 4.0,
    amenities: ['WiFi', 'Power Backup', 'TV', 'CCTV'],
    images: [
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
      'https://images.pexels.com/photos/2029719/pexels-photo-2029719.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: true,
    featured: false,
    depositMonths: 1,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 7 PM', allowed: true }
    ],
    ownerName: 'Sunitha Devi',
    ownerPhone: '+919876543220',
    ownerEmail: 'sunitha@example.com',
    coordinates: { lat: 17.5234, lng: 78.3456 }
  },

  // Secunderabad
  {
    id: 'pg12',
    name: 'Twin City PG',
    description: 'Well-located PG in Secunderabad with easy access to railway station and commercial areas. Ideal for working professionals.',
    location: 'Secunderabad, Hyderabad',
    price: 10500,
    gender: 'male',
    rating: 4.3,
    amenities: ['WiFi', 'AC', 'Power Backup', 'TV', 'CCTV', 'Parking'],
    images: [
      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg'
    ],
    isVerified: true,
    isFavorite: false,
    isNew: false,
    featured: false,
    depositMonths: 2,
    rules: [
      { name: 'No smoking', allowed: false },
      { name: 'Guests allowed till 8 PM', allowed: true }
    ],
    ownerName: 'Ramesh Babu',
    ownerPhone: '+919876543221',
    ownerEmail: 'ramesh@example.com',
    coordinates: { lat: 17.5040, lng: 78.5042 }
  }
];

// Export featured PGs
export const featuredPGs = allPGs.filter(pg => pg.featured);