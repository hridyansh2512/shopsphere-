
import React, { createContext, useReducer, useEffect, ReactNode, useCallback } from 'react';
import { AppState, AppContextType, View, Screen, Product, CartItem, Order } from '../types';
import { mockUser, mockOrders } from '../data';

const initialState: AppState = {
  view: { screen: Screen.HOME },
  cart: [],
  orders: mockOrders,
  user: mockUser,
};

type Action =
  | { type: 'NAVIGATE_TO'; payload: View }
  | { type: 'ADD_TO_CART'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'PLACE_ORDER'; payload: Order }
  | { type: 'SET_CART'; payload: CartItem[] }
  | { type: 'CLEAR_CART' };

const AppReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'NAVIGATE_TO':
      return { ...state, view: action.payload };
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.product.id === action.payload.product.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.product.id === action.payload.product.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return { ...state, cart: [...state.cart, { product: action.payload.product, quantity: action.payload.quantity }] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.product.id !== action.payload) };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    case 'PLACE_ORDER':
      return { ...state, orders: [action.payload, ...state.orders], cart: [] };
    case 'SET_CART':
      return { ...state, cart: action.payload };
    case 'CLEAR_CART':
        return { ...state, cart: [] };
    default:
      return state;
  }
};

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        dispatch({ type: 'SET_CART', payload: JSON.parse(storedCart) });
      }
    } catch (error) {
      console.error("Failed to load cart from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(state.cart));
    } catch (error) {
      console.error("Failed to save cart to localStorage", error);
    }
  }, [state.cart]);

  const navigateTo = useCallback((view: View) => {
    window.scrollTo(0, 0);
    dispatch({ type: 'NAVIGATE_TO', payload: view });
  }, []);

  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity } });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity > 0) {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
    } else {
      removeFromCart(productId);
    }
  }, [removeFromCart]);

  const placeOrder = useCallback((orderData: Omit<Order, 'id' | 'date'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `order_${Date.now()}`,
      date: new Date().toISOString(),
    };
    dispatch({ type: 'PLACE_ORDER', payload: newOrder });
  }, []);

  const clearCart = useCallback(() => {
      dispatch({ type: 'CLEAR_CART' });
  }, []);


  const value = {
    ...state,
    navigateTo,
    addToCart,
    removeFromCart,
    updateQuantity,
    placeOrder,
    clearCart,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
