
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#131921] text-white">
      <div className="animate-pulse text-5xl font-bold font-roboto">
        Shop<span className="text-[#FF9900]">Sphere</span>
      </div>
      <p className="mt-4 text-lg text-gray-300">Your world, delivered.</p>
    </div>
  );
};

export default SplashScreen;
