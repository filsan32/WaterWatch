import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// TEMP: replace with your auth store later
const useAuthStore = () => ({
  user: null,
  isAuthenticated: false,
  logout: () => {}
});

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className="text-xl font-bold text-gray-800">Garissa Water</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">

            <Link to="/" className="text-gray-800 hover:text-blue-600 font-medium">
              Home
            </Link>

            {/* About Us Dropdown */}
            <div className="relative group">
              <button type="button" className="text-gray-800 hover:text-blue-600 font-medium flex items-center">
                About Us
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link to="/about" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600">About Overview</Link>
                <Link to="/history" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600">History</Link>
                <Link to="/media" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600">Media</Link>
                <Link to="/support" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600">Support</Link>
                <Link to="/theory-of-change" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600">Theory of Change</Link>
              </div>
            </div>

            {/* Services Dropdown */}
            <div className="relative group">
              <button type="button" className="text-gray-800 hover:text-blue-600 font-medium flex items-center">
                Services
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 w-56 bg-white shadow-lg rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link to="/health" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600">Health</Link>
                <Link to="/leadership" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600">Leadership Board</Link>
                <Link to="/vision" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600">Vision</Link>
                <Link to="/financial-capacity" className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600">Financial Capacity</Link>
              </div>
            </div>

            <Link to="/projects" className="text-gray-800 hover:text-blue-600 font-medium">Projects</Link>
            <Link to="/contact" className="text-gray-800 hover:text-blue-600 font-medium">Contact</Link>

          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <button onClick={handleLogout} className="text-gray-700 hover:text-blue-600 font-medium">Logout</button>
            ) : (
              <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold transition-colors">Login</Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 space-y-2 pb-4">
            <Link to="/" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded">Home</Link>

            <div>
              <button type="button" className="w-full text-left px-4 py-2 text-gray-700 font-medium hover:bg-blue-50" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                About Us
              </button>
              <div className="pl-4">
                <Link to="/about" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">About Overview</Link>
                <Link to="/history" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">History</Link>
                <Link to="/media" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">Media</Link>
                <Link to="/support" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">Support</Link>
                <Link to="/theory-of-change" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">Theory of Change</Link>
              </div>
            </div>

            <div>
              <button type="button" className="w-full text-left px-4 py-2 text-gray-700 font-medium hover:bg-blue-50" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                Services
              </button>
              <div className="pl-4">
                <Link to="/health" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">Health</Link>
                <Link to="/leadership" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">Leadership Board</Link>
                <Link to="/vision" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">Vision</Link>
                <Link to="/financial-capacity" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">Financial Capacity</Link>
              </div>
            </div>

            <Link to="/projects" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded">Projects</Link>
            <Link to="/contact" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded">Contact</Link>

            {isAuthenticated ? (
              <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded">Logout</button>
            ) : (
              <Link to="/login" className="block px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700">Login</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
