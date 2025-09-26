import React from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const getLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-600';

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-2xl font-bold text-gray-900">
              Cataloguethisweek Blog
            </NavLink>
          </div>
          <nav className="hidden md:flex space-x-8">
            <NavLink to="/" className={getLinkClass} end>Home</NavLink>
            <NavLink to="/offers" className={getLinkClass}>Offers</NavLink>
            <NavLink to="/about" className={getLinkClass}>About</NavLink>
            <NavLink to="/country" className={getLinkClass}>Country</NavLink>
            <NavLink to="/contact" className={getLinkClass}>Contact</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
