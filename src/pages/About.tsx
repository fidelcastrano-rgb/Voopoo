import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

export default function About() {
  return (
    <div className="pb-24">
      {/* 1. Hero */}
      <section className="relative py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/aboutbg/1920/1080')] bg-cover bg-center opacity-20" referrerPolicy="no-referrer"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/50 to-brand-bg"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Setting the Standard in <span className="text-brand-primary">Vape Retail</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">We built Voopoo Vapes to combat the rising tide of counterfeit products, providing a safe, verified source for US customers.</p>
        </div>
      </section>

      {/* 2. Stats Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10 mb-24">
        <div className="glass-card p-8 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
          {[
            { label: 'Orders Shipped', value: '100k+' },
            { label: 'Authentic Rate', value: '100%' },
            { label: 'Years Active', value: '5+' },
            { label: 'Customer Rating', value: '4.9/5' },
          ].map((stat, i) => (
            <div key={i} className="text-center px-4">
              <div className="text-3xl md:text-4xl font-heading font-bold text-brand-primary mb-2">{stat.value}</div>
              <div className="text-gray-400 text-sm font-bold uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Our Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-400 leading-relaxed text-lg">
              <p>Founded in 2019, we noticed a dangerous trend in the vaping industry: the market was being flooded with cheap, unsafe counterfeit devices.</p>
              <p>We established direct relationships with authorized distributors to ensure that every single device we sell is 100% authentic. Your safety and satisfaction are our primary concerns.</p>
            </div>
          </div>
          <div className="glass-card p-8 border-brand-primary/30">
            <div className="flex items-center gap-4 mb-6">
              <ShieldCheck className="w-12 h-12 text-brand-primary" />
              <div>
                <h3 className="text-xl font-bold">Verified COA Data</h3>
                <p className="text-gray-400 text-sm">Certificate of Authenticity</p>
              </div>
            </div>
            <ul className="space-y-4 text-sm">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-400">Supplier Status</span>
                <span className="font-bold text-green-400">Authorized Tier 1</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-400">Batch Testing</span>
                <span className="font-bold">100% Verified</span>
              </li>
              <li className="flex justify-between pb-2">
                <span className="text-gray-400">Anti-Counterfeit</span>
                <span className="font-bold">Scratch & Scan Active</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Scam Warning Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-red-500/10 border border-red-500/30 rounded-3xl p-8 md:p-12">
          <div className="flex items-center gap-4 mb-8">
            <AlertTriangle className="w-10 h-10 text-red-500" />
            <h2 className="text-3xl font-bold text-red-500">Beware of Counterfeits</h2>
          </div>
          
          <p className="text-lg mb-12 max-w-3xl">The market is flooded with fake Voopoo products that use substandard batteries and untested e-liquids. Know how to spot a scam.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { title: 'Fake Websites', desc: 'Sites with slightly misspelled URLs or no contact information.' },
              { title: 'Social Media Scams', desc: 'Sellers on Instagram/Telegram demanding crypto upfront with no website.' },
              { title: 'Too-Good Prices', desc: 'If a $60 mod is selling for $15, it is guaranteed to be a dangerous fake.' }
            ].map((scam, i) => (
              <div key={i} className="bg-black/40 p-6 rounded-2xl border border-red-500/20">
                <h4 className="font-bold text-red-400 mb-2">{scam.title}</h4>
                <p className="text-sm text-gray-400">{scam.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-black/60 rounded-2xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5">
                <tr>
                  <th className="p-4 font-bold">Feature</th>
                  <th className="p-4 font-bold text-red-400">Cheap Fakes</th>
                  <th className="p-4 font-bold text-green-400">Legitimate (Us)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr>
                  <td className="p-4 text-gray-400">Verification Code</td>
                  <td className="p-4 flex items-center gap-2"><XCircle className="w-4 h-4 text-red-500" /> Fails on official site</td>
                  <td className="p-4 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Verifies successfully</td>
                </tr>
                <tr>
                  <td className="p-4 text-gray-400">Battery Quality</td>
                  <td className="p-4 flex items-center gap-2"><XCircle className="w-4 h-4 text-red-500" /> Untested, fire risk</td>
                  <td className="p-4 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Certified safe cells</td>
                </tr>
                <tr>
                  <td className="p-4 text-gray-400">Customer Support</td>
                  <td className="p-4 flex items-center gap-2"><XCircle className="w-4 h-4 text-red-500" /> Ghosts after payment</td>
                  <td className="p-4 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> 24/7 US Support</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
