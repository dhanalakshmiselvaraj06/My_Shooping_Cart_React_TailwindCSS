import React from 'react';
import { Link } from 'react-router-dom';

function Header({ cartCount }) {
  return (
    <header className="flex justify-between items-center p-4 px-8 bg-green-600 text-white">
      <h1 className="m-0">
        <Link to="/" className="font-bold text-xl no-underline text-white">
          🌿 Plant Shop
        </Link>
      </h1>
      <nav className="flex gap-6">
        <Link to="/products" className="font-bold text-lg no-underline text-white hover:underline">
          Products
        </Link>
        <Link to="/cart" className="font-bold text-lg no-underline text-white hover:underline">
          🛒 Cart ({cartCount})
        </Link>
      </nav>
    </header>
  );
}

export default Header;
