import React, { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Buying & Ordering');

  const categories = [
    'Buying & Ordering',
    'Pricing',
    'Products',
    'Quality',
    'Delivery',
    'Legal'
  ];

  const allFaqs = [
    { cat: 'Buying & Ordering', q: 'How do I place an order?', a: 'Add items to your Order Builder, then click WhatsApp or Email to send us your request. We will confirm stock and send payment details.' },
    { cat: 'Buying & Ordering', q: 'What payment methods do you accept?', a: 'We accept Apple Cash, Chime, and Cryptocurrency (BTC, ETH, USDT) for secure, fast transactions.' },
    { cat: 'Buying & Ordering', q: 'Can I modify my order after submitting?', a: 'Yes, as long as the order has not shipped yet. Please contact us immediately via WhatsApp.' },
    
    { cat: 'Pricing', q: 'Do you offer wholesale pricing?', a: 'Yes, we offer tiered wholesale pricing for bulk orders. Contact our sales team for the price sheet.' },
    { cat: 'Pricing', q: 'Are there any hidden fees?', a: 'No. The price you see plus standard shipping is what you pay. Free shipping on orders over $100.' },
    
    { cat: 'Products', q: 'Are your products authentic?', a: '100% yes. Every device comes with a scratch-off verification code that can be checked on the official Voopoo website.' },
    { cat: 'Products', q: 'What if my device is defective?', a: 'We offer a 14-day DOA (Dead on Arrival) warranty. If your device is defective out of the box, we will replace it.' },
    
    { cat: 'Delivery', q: 'How long does shipping take?', a: 'Standard US shipping takes 3-5 business days. We process orders within 24 hours of payment confirmation.' },
    { cat: 'Delivery', q: 'Do you ship internationally?', a: 'Currently, we only ship within the United States.' },
    
    { cat: 'Legal', q: 'Do I need to be 21 to order?', a: 'Yes. Federal law requires purchasers of vapor products to be at least 21 years old. We use age verification software.' },
  ];

  const filteredFaqs = allFaqs.filter(faq => 
    (activeCategory === 'All' || faq.cat === activeCategory) &&
    (faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || faq.a.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">How can we help?</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
          <input 
            type="text" 
            placeholder="Search for answers..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-14 pr-6 text-lg focus:outline-none focus:border-brand-primary transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-2">
            <button
              onClick={() => setActiveCategory('All')}
              className={cn(
                "w-full text-left px-4 py-3 rounded-xl font-bold transition-colors",
                activeCategory === 'All' ? "bg-brand-primary text-black" : "text-gray-400 hover:bg-white/5 hover:text-white"
              )}
            >
              All Questions
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "w-full text-left px-4 py-3 rounded-xl font-bold transition-colors",
                  activeCategory === cat ? "bg-brand-primary text-black" : "text-gray-400 hover:bg-white/5 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="lg:col-span-3 space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 text-gray-400">No questions found matching your search.</div>
          ) : (
            filteredFaqs.map((faq, i) => (
              <details key={i} className="glass-card group">
                <summary className="p-6 font-bold cursor-pointer list-none flex justify-between items-center">
                  <span className="pr-8">{faq.q}</span>
                  <ChevronRight className="w-5 h-5 group-open:rotate-90 transition-transform flex-shrink-0" />
                </summary>
                <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4 mt-2">
                  {faq.a}
                </div>
              </details>
            ))
          )}

          <div className="mt-12 glass-card p-8 text-center bg-brand-primary/5 border-brand-primary/20">
            <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
            <p className="text-gray-400 mb-6">Our support team is ready to help you with any inquiries.</p>
            <Link to="/contact" className="inline-block bg-brand-primary text-black px-8 py-4 rounded-full font-bold hover:bg-white transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
