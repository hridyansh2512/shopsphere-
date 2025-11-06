
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Screen, View } from '../types';

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  view: View;
  isActive: boolean;
}> = ({ icon, label, view, isActive }) => {
  const { navigateTo } = useAppContext();
  return (
    <button
      onClick={() => navigateTo(view)}
      className={`flex flex-col items-center justify-center w-full text-xs gap-1 ${isActive ? 'text-[#FF9900]' : 'text-gray-500'}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

const BottomNav: React.FC = () => {
  const { view } = useAppContext();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-2 z-50">
      <NavItem icon={<HomeIcon />} label="Home" view={{ screen: Screen.HOME }} isActive={view.screen === Screen.HOME} />
      <NavItem icon={<UserIcon />} label="Profile" view={{ screen: Screen.PROFILE }} isActive={view.screen === Screen.PROFILE} />
      <NavItem icon={<OrdersIcon />} label="Orders" view={{ screen: Screen.ORDERS }} isActive={view.screen === Screen.ORDERS} />
      <NavItem icon={<CartIcon />} label="Cart" view={{ screen: Screen.CART }} isActive={view.screen === Screen.CART} />
    </nav>
  );
};

const HomeIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const UserIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const OrdersIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
);

const CartIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);


export default BottomNav;

