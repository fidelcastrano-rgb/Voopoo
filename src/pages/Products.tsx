import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ChevronRight, Filter, ShieldCheck } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { cn } from '../lib/utils';
import { products, categories } from '../data/products';

export default function Products() {
  const { addToOrder } = useOrder();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop All Products</h1>
        <p className="text-gray-400 text-lg">Authentic Voopoo devices, kits, and accessories.</p>
      </div>

      {/* Filter Bar (Sticky) */}
      <div className="sticky top-20 z-30 glass py-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:bg-transparent sm:border-none sm:backdrop-blur-none">
        <div className="flex items-center gap-4 overflow-x-auto hide-scrollbar pb-2">
          <div className="flex items-center gap-2 text-gray-400 mr-2">
            <Filter className="w-5 h-5" />
            <span className="font-bold text-sm uppercase tracking-wider">Filter</span>
          </div>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "whitespace-nowrap px-6 py-2 rounded-full font-bold text-sm transition-colors border",
                activeCategory === cat 
                  ? "bg-brand-primary text-black border-brand-primary" 
                  : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="glass-card p-5 flex flex-col group">
            <div className="relative mb-4 rounded-xl overflow-hidden bg-black/50 aspect-square">
              {product.tag && (
                <span className="absolute top-3 left-3 bg-brand-secondary text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg">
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
            
            <div className="text-xs text-brand-accent font-bold mb-2 uppercase tracking-wider">{product.category}</div>
            <h3 className="text-lg font-bold mb-2 leading-tight">{product.name}</h3>
            <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-1">{product.desc}</p>
            
            {/* COA Strip */}
            <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs px-2 py-1 rounded mb-4 flex items-center gap-1 w-fit">
              <ShieldCheck className="w-3 h-3" /> Verified Authentic
            </div>

            <div className="flex flex-col gap-4 mt-auto">
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-gray-500 line-through text-sm mb-1">${product.originalPrice}</span>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <Link 
                  to={`/products/${product.id}`} 
                  className="glass text-center py-2.5 rounded-lg font-bold text-sm hover:bg-white/10 transition-colors"
                >
                  Details
                </Link>
                <button 
                  onClick={() => addToOrder({ key: `${product.id}-${product.variants[0]}`, name: product.name, variant: product.variants[0], price: product.price })}
                  className="bg-brand-primary text-black py-2.5 rounded-lg font-bold text-sm hover:bg-white transition-colors flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
