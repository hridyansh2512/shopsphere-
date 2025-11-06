
import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Screen } from '../types';

const Header: React.FC = () => {
  const { navigateTo, cart } = useAppContext();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigateTo({ screen: Screen.SEARCH, searchQuery: query });
    }
  };
  
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-[#131921] text-white p-2 fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-2">
        <div 
          className="text-2xl font-bold cursor-pointer font-roboto flex-shrink-0"
          onClick={() => navigateTo({ screen: Screen.HOME })}
        >
          Shop<span className="text-[#FF9900]">Sphere</span>
        </div>

        <div className="w-full flex-grow md:px-4 order-3 md:order-2">
          <form onSubmit={handleSearch} className="flex items-center bg-white rounded-md overflow-hidden">
            <input
              type="text"
              className="p-2 w-full text-gray-800 focus:outline-none"
              placeholder="Search Shop-Sphere"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="bg-[#FF9900] p-2">
              <SearchIcon className="h-6 w-6 text-[#131921]" />
            </button>
          </form>
        </div>

        <nav className="flex items-center gap-4 order-2 md:order-3">
           <div className="hidden md:block text-sm cursor-pointer" onClick={() => navigateTo({ screen: Screen.PROFILE })}>
            <p className="text-xs">Hello, Alex</p>
            <p className="font-bold">Account & Lists</p>
          </div>
           <div className="hidden md:block text-sm cursor-pointer" onClick={() => navigateTo({ screen: Screen.ORDERS })}>
            <p className="text-xs">Returns</p>
            <p className="font-bold">& Orders</p>
          </div>
          <div
            className="relative flex items-center gap-1 cursor-pointer"
            onClick={() => navigateTo({ screen: Screen.CART })}
          >
            <CartIcon className="h-8 w-8" />
            <span className="absolute -top-1 -right-2 bg-[#FF9900] text-[#131921] rounded-full h-5 w-5 flex items-center justify-center text-xs font-bold">
              {totalCartItems}
            </span>
             <span className="font-bold hidden md:inline">Cart</span>
          </div>
        </nav>
      </div>
    </header>
  );
};

// Icons as separate components
const SearchIcon: React.FC<{className: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>
);

const CartIcon: React.FC<{className: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c.51 0 .962-.343 1.087-.835l1.823-6.836A1.125 1.125 0 0018.042 6H6.336L5.337 2.061A1.125 1.125 0 004.25 1.25H2.25zM16.5 21a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM8.25 21a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
  </svg>
);

export default Header;
