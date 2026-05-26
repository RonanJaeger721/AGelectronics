/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  specs: string[];
  features: string[];
  price?: string; // e.g. "From $120"
  originalPrice?: string;
  image: string;
  badge?: string;
  isPopular?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  features: string[];
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  location: string;
  feedback: string;
  rating: number;
  avatar: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
  image: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface InquiryItem {
  product: Product;
  quantity: number;
  customSpec?: string;
}
