
import React from 'react';
import { Droplets, Wind, Sparkles, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { Service, Review, BusinessHours } from './types';

export const SERVICES: Service[] = [
  {
    id: 'exterior-only',
    title: 'Exterior Only',
    description: 'Full exterior wash and dry of your vehicle, plus professional tyre care for a brilliant finish.',
    icon: <Droplets className="w-6 h-6 text-brand-gold" />,
    highlights: ['Microfiber hand-dry', 'Tire shine application', 'Exterior glass polish']
  },
  {
    id: 'in-and-out',
    title: 'In and Out',
    description: 'Our most popular package. A complete interior and exterior clean that restores your vehicle’s pride.',
    icon: <Sparkles className="w-6 h-6 text-brand-gold" />,
    highlights: ['Full interior vacuum', 'Dashboard wipe down', 'Complete exterior wash']
  },
  {
    id: 'interior-only',
    title: 'Interior Only',
    description: 'Focused care for your vehicle’s cabin. Thorough vacuuming and surface wipe down.',
    icon: <Wind className="w-6 h-6 text-brand-gold" />,
    highlights: ['Deep carpet vacuum', 'Surface disinfection', 'Odor neutralization']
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
