import React from 'react';
import { MessageCircle, Mail, MapPin, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-gray-400 text-lg">Fast, secure ordering and dedicated support.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column */}
        <div className="space-y-8">
          {/* WhatsApp Card */}
          <div className="glass-card p-8 border-[#25D366]/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#25D366] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Recommended</div>
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-[#25D366]/20 rounded-xl">
                <MessageCircle className="w-8 h-8 text-[#25D366]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">WhatsApp Support</h2>
                <p className="text-gray-400">Fastest response time for orders and inquiries.</p>
              </div>
            </div>
            <a href="https://wa.me/18437320661" target="_blank" rel="noopener noreferrer" className="block w-full bg-[#25D366] text-white text-center py-4 rounded-xl font-bold hover:bg-[#20b958] transition-colors mb-6">
              Message +1 (843) 732-0661
            </a>
            <div className="bg-black/40 rounded-xl p-4">
              <h4 className="font-bold text-sm mb-3">Average Response Times:</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex justify-between"><span>Mon-Fri (9am-5pm EST)</span> <span className="text-white font-bold">&lt; 15 mins</span></li>
                <li className="flex justify-between"><span>Evenings & Weekends</span> <span className="text-white font-bold">&lt; 2 hours</span></li>
              </ul>
            </div>
          </div>

          {/* Email Card */}
          <div className="glass-card p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-brand-accent/20 rounded-xl">
                <Mail className="w-8 h-8 text-brand-accent" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Email Support</h2>
                <p className="text-gray-400">For wholesale inquiries and detailed support.</p>
              </div>
            </div>
            <a href="mailto:sales@voopoovapes.com" className="block w-full border border-brand-accent text-brand-accent text-center py-4 rounded-xl font-bold hover:bg-brand-accent hover:text-white transition-colors">
              sales@voopoovapes.com
            </a>
          </div>

          {/* 4-Step Order Flow */}
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6">How to Order</h3>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              {[
                { step: 1, title: 'Build Order', desc: 'Add desired products to your Order Builder.' },
                { step: 2, title: 'Send Request', desc: 'Click WhatsApp or Email to send us your list.' },
                { step: 3, title: 'Confirm & Pay', desc: 'We confirm stock and send payment details (Apple Cash, Chime, Crypto).' },
                { step: 4, title: 'Receive Tracking', desc: 'Order ships within 24 hours with tracking info.' }
              ].map((item) => (
                <div key={item.step} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-brand-bg bg-brand-primary text-black font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow">
                    {item.step}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-4 rounded-xl">
                    <h4 className="font-bold text-brand-primary mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* No In-Store Banner */}
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-red-500 mb-1">Online Only - No Retail Storefront</h3>
              <p className="text-sm text-gray-400">For security and efficiency, we operate out of secure fulfillment centers. We do not offer local pickup or in-store shopping.</p>
            </div>
          </div>

          {/* Safety Rules */}
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><ShieldCheck className="w-6 h-6 text-brand-primary" /> Safety & Compliance</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0"></div>
                <p>Strict 21+ age verification required for all purchases.</p>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0"></div>
                <p>All products are shipped in discreet, unmarked packaging.</p>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0"></div>
                <p>Adult signature may be required upon delivery depending on state laws.</p>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-6">
              <MapPin className="w-6 h-6 text-gray-400 mb-3" />
              <h4 className="font-bold mb-1">East Coast Hub</h4>
              <p className="text-sm text-gray-400">Fulfillment Center<br/>New York, NY</p>
            </div>
            <div className="glass-card p-6">
              <MapPin className="w-6 h-6 text-gray-400 mb-3" />
              <h4 className="font-bold mb-1">West Coast Hub</h4>
              <p className="text-sm text-gray-400">Fulfillment Center<br/>Los Angeles, CA</p>
            </div>
          </div>

          {/* Shipping Table */}
          <div className="glass-card overflow-hidden">
            <div className="p-6 border-b border-white/10 bg-white/5">
              <h3 className="font-bold flex items-center gap-2"><Clock className="w-5 h-5" /> Shipping Estimates</h3>
            </div>
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="p-4 text-gray-400">Standard Shipping</td>
                  <td className="p-4 font-bold">3-5 Business Days</td>
                  <td className="p-4 text-right">$8.99 (Free over $100)</td>
                </tr>
                <tr>
                  <td className="p-4 text-gray-400">Priority Shipping</td>
                  <td className="p-4 font-bold">2-3 Business Days</td>
                  <td className="p-4 text-right">$14.99</td>
                </tr>
                <tr>
                  <td className="p-4 text-gray-400">Express Shipping</td>
                  <td className="p-4 font-bold">1-2 Business Days</td>
                  <td className="p-4 text-right">$29.99</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
