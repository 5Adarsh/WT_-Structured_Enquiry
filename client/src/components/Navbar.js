import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold hover:text-blue-200">
            Real Estate
          </Link>
          <div className="space-x-4">
            <Link
              to="/"
              className="hover:text-blue-200 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/add-property"
              className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded transition-colors"
            >
              Add Property
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
