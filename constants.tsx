
import React from 'react';
import { Droplets, Wind, Sparkles, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { Service, Review, BusinessHours } from './types';

export const SERVICES: Service[] = [
  {
    id: 'premium-water-wash',
    title: 'Premium Water Wash',
    description: 'Our signature external wash using pH-balanced soaps and filtered water to ensure a spot-free, brilliant finish.',
    icon: <Droplets className="w-6 h-6 text-brand-gold" />,
    highlights: ['Microfiber hand-dry', 'Tire shine application', 'Exterior glass polish']
  },
  {
    id: 'steam-purification',
    title: 'Eco-Steam Clean',
    description: 'Advanced steam technology that sanitizes surfaces while lifting deep-seated grime without harsh chemicals.',
    icon: <Wind className="w-6 h-6 text-brand-gold" />,
    highlights: ['Engine bay detailing', 'Fabric sterilization', 'Eco-friendly approach']
  },
  {
    id: 'deep-interior',
    title: 'Interior Deep Clean',
    description: 'A complete interior rejuvenation focusing on every nook and cranny of your vehicle’s cabin.',
    icon: <Sparkles className="w-6 h-6 text-brand-gold" />,
    highlights: ['Leather conditioning', 'Deep carpet extraction', 'Odor neutralization']
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Johan V.',
    rating: 5,
    comment: 'Excellent service. They worked fast and carefully. My SUV looks brand new.'
  },
  {
    id: '2',
    author: 'Sarah M.',
    rating: 5,
    comment: 'Very professional and friendly. They have a real sense of urgency toward customer satisfaction.'
  },
  {
    id: '3',
    author: 'Piet S.',
    rating: 5,
    comment: 'Best in town! Extremely proud of your services. Highly recommended.'
  }
];

export const BUSINESS_HOURS: BusinessHours[] = [
  { day: 'Monday', hours: '8 am–5 pm' },
  { day: 'Tuesday', hours: '8 am–5 pm' },
  { day: 'Wednesday', hours: '8 am–5 pm' },
  { day: 'Thursday', hours: '8 am–5 pm' },
  { day: 'Friday', hours: '8 am–5 pm' },
  { day: 'Saturday', hours: '8 am–12 pm' },
  { day: 'Sunday', hours: 'Closed' },
];

export const CONTACT_INFO = {
  address: '51 Church St, Worcester Central, Worcester, 6849',
  phone: '076 951 2512',
  email: 'info@wax-on.co.za'
};
