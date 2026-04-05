import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-10 mt-10">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Newsletter */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-cyan-300">Stay in the Loop</h2>
          <p className="text-sm text-gray-400 mb-4">Get the latest updates, trends, and offers straight to your inbox.</p>
          <form className="relative">
            <input
              type="email"
              placeholder="Your Email Address"
              className="bg-gradient-to-r from-gray-700 to-gray-600 py-3 px-5 w-full rounded-full text-white placeholder:text-gray-300 shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />
            <button
              type="submit"
              className="bg-cyan-400 hover:bg-cyan-300 transition-all text-slate-900 font-semibold py-2 px-5 rounded-full absolute right-2 top-[6px] shadow-md"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* About Us */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-cyan-300">About Us</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/about" className="hover:text-cyan-400 transition duration-200">
                Who We Are
              </a>
            </li>
            <li>
              <a href="/privacy" className="hover:text-cyan-400 transition duration-200">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-cyan-400 transition duration-200">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-cyan-300">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-cyan-400 transition duration-200">
                Home
              </a>
            </li>
            <li>
              <a href="/shop" className="hover:text-cyan-400 transition duration-200">
                Shop
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-cyan-400 transition duration-200">
                Contact
              </a>
            </li>
            <li>
              <a href="/faqs" className="hover:text-cyan-400 transition duration-200">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-lg font-semibold mb-4 text-cyan-300">Follow Us</h2>
          <div className="flex gap-4 text-xl">
            <FaFacebook className="hover:text-blue-400 cursor-pointer" aria-label="Facebook" />
            <FaInstagram className="hover:text-pink-400 cursor-pointer" aria-label="Instagram" />
            <FaTwitter className="hover:text-blue-300 cursor-pointer" aria-label="Twitter" />
            <FaLinkedin className="hover:text-blue-500 cursor-pointer" aria-label="LinkedIn" />
          </div>
        </div>
      </div>

      {/* Footer bottom line */}
      <div className="text-center mt-10 text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Ray Mtonga. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
