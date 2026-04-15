import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Zap, ChevronRight, Plus } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { products } from '../data/products';
import { blogPosts } from '../data/blogPosts';
import { SeoContent } from '../components/SeoContent';

export default function Home() {
  const { addToOrder } = useOrder();

  // Get top 12 products for featured section
  const featuredProducts = products.slice(0, 12);

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* 1. Notice/announcement bar */}
      <div className="bg-brand-primary text-black py-2 overflow-hidden whitespace-nowrap relative">
        <div className="animate-marquee inline-block font-bold text-sm">
          <span className="mx-4">🔥 FREE SHIPPING ON ORDERS OVER $100</span>
          <span className="mx-4">|</span>
          <span className="mx-4">🛡️ 100% AUTHENTIC VOOPOO PRODUCTS</span>
          <span className="mx-4">|</span>
          <span className="mx-4">⚡ FAST US DELIVERY</span>
          <span className="mx-4">|</span>
          <span className="mx-4">🔥 FREE SHIPPING ON ORDERS OVER $100</span>
          <span className="mx-4">|</span>
          <span className="mx-4">🛡️ 100% AUTHENTIC VOOPOO PRODUCTS</span>
        </div>
      </div>

      {/* 3. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-12">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-heading font-bold text-white/5 whitespace-nowrap pointer-events-none z-0">
          VOOPOO
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              US Trusted & Safest <span className="text-brand-primary">Disposable Supplier</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-lg">
              Premium Voopoo devices, verified authentic. Fast shipping across the US with dedicated support.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="bg-brand-primary text-black px-8 py-4 rounded-full font-bold hover:bg-white transition-colors">
                Shop All Devices
              </Link>
              <Link to="/contact" className="glass px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">
                Contact Sales
              </Link>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-brand-primary w-6 h-6" />
                <span className="text-sm font-bold">Verified Authentic</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="text-brand-primary w-6 h-6" />
                <span className="text-sm font-bold">US Shipping</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-brand-secondary/20 blur-[100px] rounded-full"></div>
            <img 
              src={products[0]?.image} 
              alt="Voopoo Drag Series" 
              className="relative z-10 w-full h-auto object-cover rounded-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* 4. Horizontal scroll strip */}
      <section className="border-y border-white/10 bg-white/5 py-8 overflow-hidden">
        <div className="flex gap-8 px-4 animate-marquee whitespace-nowrap items-center">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex items-center gap-4 glass-card px-8 py-4 min-w-[300px]">
              <Zap className="text-brand-primary w-8 h-8" />
              <div>
                <h4 className="font-bold">GENE.TT 2.0 Chip</h4>
                <p className="text-sm text-gray-400">Lightning fast ignition</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-4">Featured Devices</h2>
            <p className="text-gray-400">Our most popular Voopoo kits and mods.</p>
          </div>
          <Link to="/products" className="hidden md:flex items-center gap-2 text-brand-primary font-bold hover:text-white transition-colors">
            View All <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="glass-card p-6 group">
              <div className="relative mb-6 rounded-xl overflow-hidden bg-black/50 aspect-square">
                {product.tag && (
                  <span className="absolute top-4 left-4 bg-brand-secondary text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                    {product.tag}
                  </span>
                )}
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <Link to={`/products/${product.id}`}>
                <h3 className="text-xl font-bold mb-2 hover:text-brand-primary transition-colors">{product.name}</h3>
              </Link>
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.desc}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {product.variants.map(v => (
                  <span key={v} className="text-xs border border-white/20 rounded px-2 py-1 text-gray-300">{v}</span>
                ))}
              </div>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
                <div className="flex gap-2">
                  <Link to={`/products/${product.id}`} className="p-3 glass rounded-xl hover:bg-white/10 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                  <button 
                    onClick={() => addToOrder({ key: `${product.id}-${product.variants[0]}`, name: product.name, variant: product.variants[0], price: product.price })}
                    className="bg-brand-primary text-black p-3 rounded-xl hover:bg-white transition-colors flex items-center gap-2 font-bold"
                  >
                    <Plus className="w-5 h-5" /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Proven data / stats section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Happy Customers', value: '50K+' },
            { label: 'Authentic Products', value: '100%' },
            { label: 'Support Response', value: '< 2hr' },
            { label: 'US States Served', value: '50' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-brand-primary mb-2">{stat.value}</div>
              <div className="text-gray-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. FAQ Accordion (Preview) */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            { q: "Are your products authentic?", a: "Yes, all our Voopoo products come with verifiable authenticity codes." },
            { q: "How long does shipping take?", a: "Standard US shipping takes 3-5 business days. Expedited options are available." },
            { q: "Do you offer wholesale?", a: "Yes, please contact our sales team via email or WhatsApp for wholesale inquiries." }
          ].map((faq, i) => (
            <details key={i} className="glass-card group">
              <summary className="p-6 font-bold cursor-pointer list-none flex justify-between items-center">
                {faq.q}
                <ChevronRight className="w-5 h-5 group-open:rotate-90 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-gray-400">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/faq" className="text-brand-primary hover:underline font-bold">View all FAQs</Link>
        </div>
      </section>

      {/* 12. Latest Blog Posts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Latest from the Blog</h2>
            <p className="text-gray-400">Stay updated with Voopoo news and guides.</p>
          </div>
          <Link to="/blog" className="hidden md:flex items-center gap-2 text-brand-primary font-bold hover:text-white transition-colors">
            View All <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.slice(0, 3).map((post) => (
            <Link key={post.id} to={`/blog/${post.id}`} className="glass-card group overflow-hidden flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-brand-primary text-black text-xs font-bold px-3 py-1 rounded-full">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="text-sm text-gray-400 mb-3">{post.date} • {post.author}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-brand-primary transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-3 mb-4 flex-1">{post.excerpt}</p>
                <div className="text-brand-primary font-bold text-sm flex items-center gap-1 mt-auto">
                  Read Article <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8 md:hidden">
          <Link to="/blog" className="text-brand-primary hover:underline font-bold">View all posts</Link>
        </div>
      </section>

      {/* SEO Content (Hidden from physical eye but accessible to search engines) */}
      <SeoContent />
    </div>
  );
}
