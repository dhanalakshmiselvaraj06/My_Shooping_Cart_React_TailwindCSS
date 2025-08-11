import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/products');
  };

  return (
    <div
      className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white text-center px-5"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80')",
      }}
    >
      <h1 className="text-6xl mb-2 font-bold drop-shadow-[2px_2px_6px_rgba(0,0,0,0.7)]">
        GreenLeaf Houseplants
      </h1>
      <p className="text-xl max-w-xl mb-8 drop-shadow-[1px_1px_4px_rgba(0,0,0,0.7)]">
        Your go-to shop for beautiful and easy-care indoor plants.
      </p>
      <button
        onClick={handleGetStarted}
        className="px-8 py-4 text-2xl bg-green-500 rounded-md shadow-lg transition-colors duration-300 hover:bg-green-700 cursor-pointer focus:outline-none focus:ring-4 focus:ring-green-400"
      >
        Get Started
      </button>
    </div>
  );
};

export default LandingPage;
