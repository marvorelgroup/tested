
export interface Product {
  id: string;
  name: string;
  category: 'Smartphones' | 'Laptops' | 'Accessories' | 'Computer Accessories' | 'Smart Gadgets';
  subCategory?: string;
  price: number;
  oldPrice?: number;
  image: string;
  images: string[];
  description: string;
  specs: string[];
  inStock: boolean;
  condition: 'New' | 'Fairly Used';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export type AiPersona = 'helpful' | 'expert' | 'bargain' | 'concise';

export interface UserPreferences {
  aiPersona: AiPersona;
  customInstructions: string;
}
