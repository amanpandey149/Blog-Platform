import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-teal-500">
              Lumina
            </span>
            <p className="mt-2 text-sm text-gray-500 max-w-md">
              A modern platform for thinkers, readers, and creators. Share your thoughts, discover new perspectives, and engage with a global community.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Navigation</h3>
            <ul className="mt-4 space-y-4">
              <li><Link to="/" className="text-base text-gray-500 hover:text-gray-900">Home</Link></li>
              <li><Link to="/blogs" className="text-base text-gray-500 hover:text-gray-900">Explore</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Legal</h3>
            <ul className="mt-4 space-y-4">
              <li><Link to="/" className="text-base text-gray-500 hover:text-gray-900">Privacy Policy</Link></li>
              <li><Link to="/" className="text-base text-gray-500 hover:text-gray-900">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 flex items-center justify-between">
          <p className="text-base text-gray-400">&copy; {new Date().getFullYear()} Lumina Blog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
