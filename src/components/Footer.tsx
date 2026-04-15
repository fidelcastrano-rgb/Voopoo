import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-black/50 border-t border-white/10 pt-16 pb-8 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <span className="font-heading text-2xl font-bold tracking-tight">Voopoo Vapes</span>
              <div className="w-2 h-2 rounded-full bg-red-500 mt-1"></div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              US Trusted and Safest Disposable Supplier. Premium quality, verified authentic products.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Products</h4>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-gray-400 hover:text-brand-primary text-sm">All Vapes</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-brand-primary text-sm">Best Sellers</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-brand-primary text-sm">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-brand-primary text-sm">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-brand-primary text-sm">Contact</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-brand-primary text-sm">FAQs</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-brand-primary text-sm">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><Link to="/terms" className="text-gray-400 hover:text-brand-primary text-sm">Terms of Use</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-brand-primary text-sm">Privacy Policy</Link></li>
              <li><Link to="/returns" className="text-gray-400 hover:text-brand-primary text-sm">Return & Refund Policy</Link></li>
              <li><Link to="/shipping" className="text-gray-400 hover:text-brand-primary text-sm">Shipping Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Voopoo Vapes. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs max-w-xl text-center md:text-right">
            WARNING: This product contains nicotine. Nicotine is an addictive chemical. Only for adults 21+.
          </p>
        </div>
      </div>
    </footer>
  );
}
