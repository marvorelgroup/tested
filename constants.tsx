
import { Product, FAQItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'iPhone 15 Pro Max',
    category: 'Smartphones',
    price: 1850000,
    oldPrice: 1950000,
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800'],
    description: 'The ultimate iPhone experience with Titanium design and the powerful A17 Pro chip.',
    specs: ['256GB Storage', 'Titanium Frame', 'A17 Pro Chip'],
    inStock: true,
    condition: 'New'
  },
  {
    id: 'p2',
    name: 'iPhone 13 Pro (UK Used)',
    category: 'Smartphones',
    price: 680000,
    oldPrice: 720000,
    image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=800'],
    description: 'Clean UK used iPhone 13 Pro. 100% battery health, zero scratches.',
    specs: ['128GB Storage', 'ProMotion Display', 'Triple Camera'],
    inStock: true,
    condition: 'Fairly Used'
  },
  {
    id: 'l1',
    name: 'MacBook Air M3 (2024)',
    category: 'Laptops',
    price: 1650000,
    image: 'https://images.unsplash.com/photo-1611186871348-b1ec696e5237?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1611186871348-b1ec696e5237?auto=format&fit=crop&q=80&w=800'],
    description: 'Apple Silicon M3 chip. Thin, light, and faster than ever.',
    specs: ['8GB Unified Memory', '256GB SSD', 'Liquid Retina Display'],
    inStock: true,
    condition: 'New'
  },
  {
    id: 'l2',
    name: 'HP EliteBook 840 G6 (UK Used)',
    category: 'Laptops',
    price: 345000,
    oldPrice: 380000,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800'],
    description: 'A powerful business laptop for professionals and students.',
    specs: ['Core i5 8th Gen', '16GB RAM', '256GB SSD'],
    inStock: true,
    condition: 'Fairly Used'
  },
  {
    id: 'l3',
    name: 'Lenovo ThinkPad X1 Carbon',
    category: 'Laptops',
    price: 1150000,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=800'],
    description: 'The pinnacle of business laptops. Lightweight and incredibly durable.',
    specs: ['Core i7', '16GB RAM', '512GB SSD'],
    inStock: true,
    condition: 'New'
  },
  {
    id: 'ca1',
    name: 'Logitech MX Master 3S',
    category: 'Computer Accessories',
    price: 125000,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800'],
    description: 'Ultimate performance mouse. Precise, silent, and ergonomic.',
    specs: ['8K DPI Tracking', 'MagSpeed Scrolling', 'Quiet Clicks'],
    inStock: true,
    condition: 'New'
  },
  {
    id: 'ca2',
    name: 'Marvorel Mechanical Keyboard',
    category: 'Computer Accessories',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800'],
    description: 'RGB Backlit mechanical keyboard with tactile switches.',
    specs: ['Blue Switches', 'RGB Backlit', 'Wireless/Wired'],
    inStock: true,
    condition: 'New'
  },
  {
    id: 'a1',
    name: 'Marvorel 65W GaN Fast Charger',
    category: 'Accessories',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1619130541300-8488e998a1a3?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1619130541300-8488e998a1a3?auto=format&fit=crop&q=80&w=800'],
    description: 'One charger for all your devices. Phones, Tablets, and Laptops.',
    specs: ['65W Power Delivery', 'Dual USB-C', 'Safe Charging'],
    inStock: true,
    condition: 'New'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How long does delivery take?",
    answer: "Delivery within Aba takes 24 hours. Nationwide delivery typically takes 2-5 business days."
  },
  {
    question: "Do you offer warranty?",
    answer: "Yes! New items have 12 months, and fairly used items have a 3-month store warranty."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We use Paystack for all card and bank payments. You can also pay via Bank Transfer or USSD."
  }
];

export const CATEGORIES = ['All', 'Smartphones', 'Laptops', 'Accessories', 'Computer Accessories', 'Smart Gadgets'];
