import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ cart = [], isLoggedIn = false, user = null, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const cartRef = useRef(null);
  const userMenuRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const location = useLocation();

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // Close all menus on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
    setIsUserMenuOpen(false);
  }, [location.pathname]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (cartRef.current && !cartRef.current.contains(e.target)) {
        setIsCartOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };

    if (isCartOpen || isUserMenuOpen || isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isCartOpen, isUserMenuOpen, isMenuOpen]);

  // Close menus on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setIsCartOpen(false);
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const isActivePath = (path) => location.pathname === path;

  const handleLogout = () => {
    onLogout?.();
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  return (
    <header className="bg-gradient-to-r from-amber-900 to-amber-800 text-white shadow-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-amber-100 flex items-center group hover:text-white transition-all"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="mr-2 text-xl group-hover:scale-110 transition-transform">☕</span>
            <span className="tracking-tight">Coffee<span className="text-amber-200">Hub</span></span>
          </Link>

          {/* Desktop Navigation - Hidden on mobile */}
          <nav className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-3 py-2 font-medium rounded-lg transition-all ${
                  isActivePath(link.to)
                    ? 'text-amber-200 bg-amber-800/50'
                    : 'text-amber-100 hover:text-white hover:bg-amber-800/30'
                }`}
              >
                {link.label}
                {isActivePath(link.to) && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3 h-0.5 bg-amber-300 rounded-full"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            {/* Desktop Auth / User Menu - Hidden on mobile */}
            {isLoggedIn ? (
              <div className="hidden md:block relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 hover:bg-amber-800/60 px-3 py-2 rounded-xl transition-all group"
                >
                  <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-amber-700">
                    {user?.profileImage ? (
                      <img
                        src={user.profileImage}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center">
                        <span className="text-sm font-bold text-amber-100">
                          {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </span>
                      </div>
                    )}
                  </div>
                  <span className="text-amber-100 text-sm font-medium group-hover:text-white">
                    {user?.name || 'User'}
                  </span>
                  <svg
                    className={`w-4 h-4 text-amber-200 transition-transform ${
                      isUserMenuOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* User Dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-amber-200 overflow-hidden">
                    <div className="py-2">
                      <Link
                        to="/profile"
                        className="block px-5 py-2.5 text-gray-800 hover:bg-amber-50 transition-colors font-medium"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        📱 My Profile
                      </Link>
                      <Link
                        to="/orders"
                        className="block px-5 py-2.5 text-gray-800 hover:bg-amber-50 transition-colors font-medium"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        📦 Order History
                      </Link>
                      <hr className="my-1 border-amber-100" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-5 py-2.5 text-red-600 hover:bg-red-50 transition-colors font-medium"
                      >
                        🔒 Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex space-x-2">
                <Link
                  to="/login"
                  className="bg-amber-700 hover:bg-amber-600 text-white px-4 py-2 rounded-xl transition font-medium text-sm shadow"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-amber-800 hover:bg-amber-700 text-white px-4 py-2 rounded-xl transition font-medium text-sm shadow"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Cart Button */}
            <div className="relative" ref={cartRef}>
              <button
                onClick={() => {
                  setIsCartOpen(!isCartOpen);
                  setIsUserMenuOpen(false);
                }}
                className="relative p-2 hover:bg-amber-800/60 rounded-xl transition-all"
                aria-label={`Cart with ${cartItemCount} items`}
              >
                <svg className="w-6 h-6 text-amber-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </span>
                )}
              </button>

              {/* Cart Dropdown */}
              {isCartOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-amber-200 max-h-[80vh] overflow-hidden flex flex-col">
                  <div className="p-4 border-b border-amber-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">Your Cart</h3>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="text-gray-500 hover:text-gray-700"
                      aria-label="Close cart"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <div className="text-center py-10 px-6">
                      <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                          />
                        </svg>
                      </div>
                      <p className="text-gray-700 font-semibold mb-1">Your cart is empty</p>
                      <p className="text-gray-500 text-sm mb-4">Add something delicious!</p>
                      <Link
                        to="/menu"
                        className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-lg transition font-medium"
                        onClick={() => setIsCartOpen(false)}
                      >
                        Browse Menu
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 overflow-y-auto p-4 max-h-96">
                        {cart.map((item) => (
                          <div key={item.id} className="flex items-start py-3 border-b border-amber-100/20 last:border-b-0">
                            <img
                              src={item.image || '/images/placeholder.jpg'}
                              alt={item.name}
                              className="w-14 h-14 object-cover rounded-lg"
                              onError={(e) => {
                                e.target.src = '/images/placeholder.jpg';
                              }}
                            />
                            <div className="ml-3 flex-1 min-w-0">
                              <p className="font-semibold text-gray-800 text-sm truncate">{item.name}</p>
                              <div className="flex justify-between items-center mt-1.5">
                                <span className="text-xs text-gray-600">Qty: {item.quantity}</span>
                                <span className="font-bold text-amber-700">${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-amber-100 p-4 bg-amber-50">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-gray-700 font-semibold">Subtotal</span>
                          <span className="font-bold text-gray-900 text-lg">${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="space-y-2">
                          <Link
                            to="/cart"
                            className="block w-full bg-amber-600 hover:bg-amber-700 text-white text-center py-2.5 rounded-lg transition font-medium"
                            onClick={() => setIsCartOpen(false)}
                          >
                            View Cart
                          </Link>
                          <Link
                            to={isLoggedIn ? '/checkout' : '/login'}
                            className="block w-full bg-amber-500 hover:bg-amber-600 text-white text-center py-2.5 rounded-lg transition font-medium"
                            onClick={() => setIsCartOpen(false)}
                          >
                            {isLoggedIn ? 'Proceed to Checkout' : 'Login to Checkout'}
                          </Link>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle - Only on mobile */}
            <button
              className="md:hidden p-2 hover:bg-amber-800/60 rounded-xl transition-all"
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
                setIsCartOpen(false);
                setIsUserMenuOpen(false);
              }}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <svg className="w-6 h-6 text-amber-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
          <div
            ref={mobileMenuRef}
            className="fixed top-16 left-0 right-0 bottom-0 bg-gradient-to-b from-amber-900 to-amber-800 z-40 md:hidden overflow-y-auto"
          >
            <nav className="container mx-auto px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block py-3.5 px-5 rounded-xl font-medium transition ${
                    isActivePath(link.to)
                      ? 'bg-amber-800 text-white'
                      : 'text-amber-100 hover:bg-amber-800/60'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-6 mt-6 border-t border-amber-700/50">
                {isLoggedIn ? (
                  <>
                    <div className="flex items-center space-x-3 px-5 py-4 bg-amber-800/60 rounded-xl mb-4">
                      <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-amber-700">
                        {user?.profileImage ? (
                          <img
                            src={user.profileImage}
                            alt="Profile"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center">
                            <span className="text-base font-bold text-amber-100">
                              {user?.name?.charAt(0).toUpperCase() || 'U'}
                            </span>
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-amber-100 font-semibold">{user?.name || 'User'}</p>
                        <p className="text-amber-300 text-xs truncate max-w-[180px]">{user?.email || ''}</p>
                      </div>
                    </div>
                    <Link
                      to="/profile"
                      className="block py-3.5 px-5 rounded-xl text-amber-100 hover:bg-amber-800/60 transition font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      📱 My Profile
                    </Link>
                    <Link
                      to="/orders"
                      className="block py-3.5 px-5 rounded-xl text-amber-100 hover:bg-amber-800/60 transition font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      📦 Order History
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left py-3.5 px-5 rounded-xl text-red-200 hover:bg-red-900/50 transition font-medium mt-3"
                    >
                      🔒 Logout
                    </button>
                  </>
                ) : (
                  <div className="space-y-3">
                    <Link
                      to="/login"
                      className="block w-full bg-amber-700 hover:bg-amber-600 text-center py-3.5 rounded-xl transition font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="block w-full bg-amber-800 hover:bg-amber-700 text-center py-3.5 rounded-xl transition font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
