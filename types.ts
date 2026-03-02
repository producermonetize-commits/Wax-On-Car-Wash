// FIX: Import React to resolve "Cannot find namespace 'React'" error.
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  highlights: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
}

export interface BusinessHours {
  day: string;
  hours: string;
}
