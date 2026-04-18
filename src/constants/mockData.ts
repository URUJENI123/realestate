export interface Template {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  featured?: boolean;
  slides?: number;
}

export interface Category {
  id: string;
  name: string;
}

export const categories: Category[] = [
  { id: '1', name: 'All' },
  { id: '2', name: 'Luxury' },
  { id: '3', name: 'Modern' },
  { id: '4', name: 'Minimal' },
  { id: '5', name: 'Vintage' },
  { id: '6', name: 'Professional' },
];

export const templates: Template[] = [
  {
    id: '1',
    title: 'Modern Luxury Estate',
    category: 'Luxury',
    description: 'Perfect for high-end properties',
    slides: 10,
    featured: true,
  },
  {
    id: '2',
    title: 'Urban Minimalist',
    category: 'Modern',
    description: 'Clean and elegant design',
    slides: 8,
    featured: true,
  },
  {
    id: '3',
    title: 'Classic Professional',
    category: 'Professional',
    description: 'Traditional property showcase',
    slides: 12,
    featured: false,
  },
  {
    id: '4',
    title: 'Contemporary Vibes',
    category: 'Modern',
    description: 'Modern lifestyle focus',
    slides: 9,
    featured: false,
  },
  {
    id: '5',
    title: 'Vintage Charm',
    category: 'Vintage',
    description: 'Retro styling for character homes',
    slides: 11,
    featured: true,
  },
  {
    id: '6',
    title: 'Minimalist Living',
    category: 'Minimal',
    description: 'Less is more approach',
    slides: 7,
    featured: false,
  },
  {
    id: '7',
    title: 'Luxury Portfolio',
    category: 'Luxury',
    description: 'Premium property collection',
    slides: 15,
    featured: false,
  },
  {
    id: '8',
    title: 'Beachside Paradise',
    category: 'Modern',
    description: 'Coastal property showcase',
    slides: 10,
    featured: true,
  },
];

export const myProjects = [
  {
    id: 'p1',
    name: 'Penthouse NYC',
    templateId: '1',
    slides: 10,
    lastModified: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'p2',
    name: 'Beach House Miami',
    templateId: '8',
    slides: 10,
    lastModified: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
];

export const brandPresets = [
  {
    id: 'brand1',
    name: 'Luxury Real Estate',
    primaryColor: '#8B5A8E',
    secondaryColor: '#D4AF37',
    accentColor: '#F5E6D3',
    font: 'Montserrat',
  },
  {
    id: 'brand2',
    name: 'Modern Homes',
    primaryColor: '#2C3E50',
    secondaryColor: '#3498DB',
    accentColor: '#ECF0F1',
    font: 'Poppins',
  },
  {
    id: 'brand3',
    name: 'Minimalist',
    primaryColor: '#1A1A1A',
    secondaryColor: '#FFFFFF',
    accentColor: '#E0E0E0',
    font: 'Inter',
  },
];
