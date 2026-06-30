import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavbarItem = ({ item, isMobile = false }) => {
  const location = useLocation();
  const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');

  return (
    <Link
      to={item.path}
      className={`flex items-center space-x-2 ${
        isMobile
          ? 'px-4 py-3 rounded-lg hover:bg-gray-100 w-full'
          : 'px-3 py-2 rounded-lg hover:bg-gray-100'
      } ${
        isActive
          ? 'text-blue-600 bg-blue-50'
          : 'text-gray-700'
      }`}
    >
      {item.icon && <span>{item.icon}</span>}
      <span className="font-medium">{item.name}</span>
      {item.badge && (
        <span className="ml-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
          {item.badge}
        </span>
      )}
    </Link>
  );
};

export default NavbarItem;