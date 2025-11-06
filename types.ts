
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  mrp: number;
  category: string;
  brand: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  stock: number;
  specs: Record<string, string>;
}

export interface Category {
  id: string;
  name:string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Delivered' | 'Shipped' | 'Processing' | 'Cancelled';
  shippingAddress: Address;
}

export interface User {
  id: string;
  name: string;
  email: string;
  addresses: Address[];
}

export enum Screen {
  HOME = 'HOME',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
  CART = 'CART',
  CHECKOUT = 'CHECKOUT',
  ORDERS = 'ORDERS',
  PROFILE = 'PROFILE',
  SEARCH = 'SEARCH',
}

export type View = {
  screen: Screen;
  productDetailId?: string;
  searchQuery?: string;
};

export interface AppState {
  view: View;
  cart: CartItem[];
  orders: Order[];
  user: User | null;
}

export interface AppContextType extends AppState {
  navigateTo: (view: View) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  placeOrder: (order: Omit<Order, 'id' | 'date'>) => void;
  clearCart: () => void;
}
