import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <span className="font-heading text-2xl font-bold tracking-tight">Voopoo Vapes</span>
              <div className="w-2 h-2 rounded-full bg-red-500 mt-1"></div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-brand-primary",
                    location.pathname === link.path ? "text-brand-primary" : "text-gray-300"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/products"
                className="bg-brand-primary text-black px-6 py-2.5 rounded-full font-bold text-sm hover:bg-white transition-colors"
              >
                Order Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-300 hover:text-white">
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-brand-bg/95 backdrop-blur-xl pt-24 px-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-2xl font-heading font-bold",
                  location.pathname === link.path ? "text-brand-primary" : "text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/products"
              onClick={() => setIsOpen(false)}
              className="mt-4 bg-brand-primary text-black px-6 py-4 rounded-xl font-bold text-center text-lg"
            >
              Order Now
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
