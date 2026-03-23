export interface Meal {
  id: number;
  name: string;
  description: string;
  image: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  price: number;
  category: string;
}

export interface CartItem {
  meal: Meal;
  quantity: number;
}

export interface Order {
  id: number;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'pending' | 'preparing' | 'delivered' | 'cancelled';
  date: string;
  customerName: string;
}
