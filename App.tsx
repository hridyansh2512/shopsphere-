
import React, { useState, useEffect } from 'react';
import { useAppContext } from './hooks/useAppContext';
import HomeScreen from './screens/HomeScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import OrdersScreen from './screens/OrdersScreen';
import ProfileScreen from './screens/ProfileScreen';
import SearchResultsScreen from './screens/SearchResultsScreen';
import { View, Screen } from './types';
import SplashScreen from './screens/SplashScreen';
import Header from './components/Header';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const { view } = useAppContext();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const renderScreen = () => {
    switch (view.screen) {
      case Screen.HOME:
        return <HomeScreen />;
      case Screen.PRODUCT_DETAIL:
        // Safely render ProductDetailScreen only if an ID is provided.
        if (!view.productDetailId) {
          console.error("Attempted to navigate to Product Detail without an ID.");
          return <HomeScreen />; // Fallback to home screen
        }
        return <ProductDetailScreen productId={view.productDetailId} />;
      case Screen.CART:
        return <CartScreen />;
      case Screen.CHECKOUT:
        return <CheckoutScreen />;
      case Screen.ORDERS:
        return <OrdersScreen />;
      case Screen.PROFILE:
        return <ProfileScreen />;
      case Screen.SEARCH:
        // Safely render SearchResultsScreen only if a query is provided.
        if (typeof view.searchQuery !== 'string') {
          console.error("Attempted to search without a query.");
          return <HomeScreen />; // Fallback to home screen
        }
        return <SearchResultsScreen query={view.searchQuery} />;
      default:
        return <HomeScreen />;
    }
  };

  if (showSplash) {
    return <SplashScreen />;
  }

  const isCheckout = view.screen === Screen.CHECKOUT;

  return (
    <div className="bg-gray-100 min-h-screen">
      {!isCheckout && <Header />}
      <main className={`pb-20 ${!isCheckout ? 'pt-16 md:pt-28' : ''}`}>
        {renderScreen()}
      </main>
      {!isCheckout && <BottomNav />}
    </div>
  );
};

export default App;
