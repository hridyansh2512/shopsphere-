
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Screen } from '../types';

const ProfileScreen: React.FC = () => {
  const { user, navigateTo } = useAppContext();

  if (!user) {
    return <div>Loading user profile...</div>;
  }

  const profileOptions = [
    { label: 'Your Orders', screen: Screen.ORDERS, icon: <OrdersIcon /> },
    { label: 'Your Addresses', screen: Screen.PROFILE, icon: <AddressIcon /> },
    { label: 'Login & Security', screen: Screen.PROFILE, icon: <SecurityIcon /> },
    { label: 'Help Center', screen: Screen.PROFILE, icon: <HelpIcon /> },
    { label: 'Sign Out', screen: Screen.HOME, icon: <SignOutIcon /> },
  ];

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center text-2xl font-bold text-gray-600">
          {user.name.charAt(0)}
        </div>
        <div>
          <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
          <p className="text-gray-600">{user.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {profileOptions.map(option => (
          <div
            key={option.label}
            onClick={() => navigateTo({ screen: option.screen })}
            className="flex items-center gap-4 p-4 bg-white rounded-lg shadow cursor-pointer hover:bg-gray-50 transition"
          >
            <div className="text-[#131921]">{option.icon}</div>
            <span className="font-semibold">{option.label}</span>
            <div className="ml-auto text-gray-400"><ChevronRightIcon/></div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Icons
const OrdersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>);
const AddressIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>);
const SecurityIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944A12.02 12.02 0 0012 22a12.02 12.02 0 009-1.056v-1.025A11.956 11.956 0 0117.618 7.984z" /></svg>);
const HelpIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.79 4 4 0 1.152-.45 2.22-1.175 3s-1.175 1.5-1.175 2.25c0 .621.504 1.125 1.125 1.125H12a1.125 1.125 0 01-1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H9.75c-1.125 0-2.25-.5-3.033-1.332A4.025 4.025 0 018.228 9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 100-18 9 9 0 000 18z" /></svg>);
const SignOutIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>);
const ChevronRightIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>);

export default ProfileScreen;
