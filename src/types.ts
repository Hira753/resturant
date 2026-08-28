export type Language = 'en' | 'ur';

export type DietaryType = 'all' | 'spicy' | 'mild' | 'veg' | 'bestseller' | 'chef-special';

export interface MenuItem {
  id: string;
  nameEn: string;
  nameUr: string;
  category: string;
  price: number;
  originalPrice?: number;
  descriptionEn: string;
  descriptionUr: string;
  image: string;
  spicyLevel: 0 | 1 | 2 | 3; // 0 = none, 1 = mild, 2 = medium, 3 = hot
  isVeg?: boolean;
  isBestSeller?: boolean;
  isChefSpecial?: boolean;
  serves: string;
  prepTime: string;
  calories?: number;
  ingredientsEn: string[];
  ingredientsUr: string[];
  options?: {
    name: string;
    choices: { label: string; extraPrice: number }[];
  }[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  selectedOption?: string;
  spicePreference?: string;
  specialInstructions?: string;
}

export interface Reservation {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  timeSlot: string;
  seatingArea: 'indoor' | 'rooftop' | 'family-lounge' | 'garden';
  occasion: 'regular' | 'birthday' | 'anniversary' | 'business' | 'celebration';
  notes?: string;
  status: 'confirmed' | 'pending';
}

export interface SpecialDeal {
  id: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  price: number;
  originalPrice: number;
  image: string;
  servesCount: string;
  includesEn: string[];
  includesUr: string[];
  tagEn: string;
  tagUr: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  commentEn: string;
  commentUr: string;
  avatar: string;
  tag: string;
}
