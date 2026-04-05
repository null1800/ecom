import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/img-logo/name logo.png";
import { User, Menu, X, ShoppingCart } from "lucide-react";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const toggleUserMenu = () => setUserOpen(!userOpen);
  const toggleMobileMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Layer: Logo + Actions */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <img src={Logo} alt="Site Logo" className="h-10 w-auto" />
        </Link>

        {/* Top Right Icons */}
        <div className="flex items-center gap-6">
          {/* Login Link */}
          <Link
            to="/login"
            className="text-sm text-gray-700 hover:text-blue-600 font-medium"
          >
            Login
          </Link>

          {/* Shopping Cart Icon */}
          <Link
            to="/cart"
            className="relative text-gray-700 hover:text-blue-600"
            aria-label="Cart"
          >
            <ShoppingCart size={26} />
            {/* Optional cart item badge */}
            {/* <span className="absolute -top-2 -right-2 text-xs bg-red-600 text-white rounded-full px-1">3</span> */}
          </Link>

          {/* User Icon */}
          <button
            onClick={toggleUserMenu}
            className="relative text-gray-700 hover:text-blue-600"
            aria-label="User Menu"
          >
            <User size={26} />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden text-gray-700 hover:text-blue-600"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Bottom Layer: Navigation Links */}
      <nav className="bg-gray-100 border-t border-gray-200">
        <div className="container mx-auto px-4">
          {/* Desktop Navigation */}
          <ul className="hidden md:flex justify-center gap-6 py-3 text-gray-700 font-medium text-sm md:text-base">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/" className="hover:text-blue-600">About</Link>
            <Link to="/" className="hover:text-blue-600">FAQ</Link>
            <Link to="/" className="hover:text-blue-600">Contact</Link>
          </ul>

          {/* Mobile Navigation */}
          {menuOpen && (
            <ul className="md:hidden flex flex-col gap-3 py-3 text-gray-700 font-medium">
              <Link to="/" onClick={toggleMobileMenu}>Home</Link>
              <Link to="/" onClick={toggleMobileMenu}>About</Link>
              <Link to="/" onClick={toggleMobileMenu}>FAQ</Link>
              <Link to="/" onClick={toggleMobileMenu}>Contact</Link>
            </ul>
          )}
        </div>
      </nav>

      {/* User Dropdown */}
      {userOpen && (
        <div className="absolute right-6 top-16 bg-white border shadow-md rounded-md p-3 w-40 animate-fade-in z-50">
          <ul className="flex flex-col gap-2 text-sm text-gray-700">
            <Link to="/" onClick={() => setUserOpen(false)} className="hover:text-blue-600">Profile</Link>
            <Link to="/" onClick={() => setUserOpen(false)} className="hover:text-blue-600">Settings</Link>
            <Link to="/" onClick={() => setUserOpen(false)} className="hover:text-blue-600">Logout</Link>
          </ul>
        </div>
      )}
    </header>
  );
}

export default NavBar;
