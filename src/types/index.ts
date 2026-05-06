export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  image: string;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  badge?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type Category = 'Breakfast' | 'Lunch' | 'Dinner' | 'Drinks' | 'Desserts';

export type Page = 'home' | 'menu' | 'about' | 'contact';
