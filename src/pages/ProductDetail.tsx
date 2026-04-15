import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, MessageCircle, Mail, Info, AlertTriangle, Check } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { cn } from '../lib/utils';
import { products } from '../data/products';

export default function ProductDetail() {
  const { slug } = useParams();
  const { addToOrder } = useOrder();
  const [activeTab, setActiveTab] = useState('contents');
  const [activeVariant, setActiveVariant] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  // Find product by slug/id, fallback to first product if not found
  const product = products.find(p => p.id === slug) || products[0];

  // Generate 3 images based on the product image
  const productImages = [
    product.image,
    product.image.replace('400/400', '401/400'),
    product.image.replace('400/400', '400/401')
  ];

  const [activeImage, setActiveImage] = useState(productImages[0]);

  const handleAdd = () => {
    addToOrder({
      key: `${product.id}-${product.variants[activeVariant]}`,
      name: product.name,
      variant: product.variants[activeVariant],
      price: product.price
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Left: Images */}
        <div className="space-y-4">
          <div className="bg-black/50 rounded-2xl overflow-hidden aspect-square border border-white/10">
            <img src={activeImage} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {productImages.map((img, i) => (
              <button 
                key={i}
                onClick={() => setActiveImage(img)}
                className={cn(
                  "aspect-square rounded-xl overflow-hidden border-2 transition-colors",
                  activeImage === img ? "border-brand-primary" : "border-transparent opacity-50 hover:opacity-100"
                )}
              >
                <img src={img} alt={`${product.name} view ${i+1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <span className="text-brand-accent font-bold text-sm uppercase tracking-wider">{product.category}</span>
            <h1 className="text-4xl font-bold mt-2 mb-4">{product.name}</h1>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-brand-primary">${product.price}</span>
              {product.originalPrice && (
                <span className="text-gray-500 line-through text-lg">${product.originalPrice}</span>
              )}
              <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-bold">In Stock</span>
            </div>
          </div>

          <p className="text-gray-400 mb-8 text-lg leading-relaxed">{product.desc}</p>

          {/* Variants */}
          <div className="mb-8">
            <h3 className="font-bold mb-4">Select Color/Style:</h3>
            <div className="flex flex-wrap gap-3">
              {product.variants.map((v, i) => (
                <button
                  key={v}
                  onClick={() => setActiveVariant(i)}
                  className={cn(
                    "px-4 py-2 rounded-lg font-bold text-sm transition-colors border",
                    activeVariant === i 
                      ? "bg-brand-primary text-black border-brand-primary" 
                      : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-4 mb-8">
            <button 
              onClick={handleAdd}
              className={cn(
                "w-full py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2",
                isAdded ? "bg-green-500 text-white" : "bg-brand-primary text-black hover:bg-white"
              )}
            >
              {isAdded ? <><Check className="w-6 h-6" /> Added to Order</> : 'Add to Order Builder'}
            </button>
            
            <div className="grid grid-cols-2 gap-4">
              <button className="glass py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#25D366]/20 hover:text-[#25D366] transition-colors">
                <MessageCircle className="w-5 h-5" /> Order via WhatsApp
              </button>
              <button className="glass py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-accent/20 hover:text-brand-accent transition-colors">
                <Mail className="w-5 h-5" /> Order via Email
              </button>
            </div>
          </div>

          {/* Info Boxes */}
          <div className="space-y-4 mb-8">
            <div className="border-l-4 border-[#FF8A00] bg-white/5 p-4 rounded-r-xl">
              <h4 className="font-bold flex items-center gap-2 mb-1"><Info className="w-5 h-5 text-[#FF8A00]" /> How Ordering Works</h4>
              <p className="text-sm text-gray-400">Add items to your order builder, then send your request via WhatsApp or Email. We'll confirm stock and send payment details (Cash App, Zelle, Crypto accepted).</p>
            </div>
            <div className="border-l-4 border-red-500 bg-white/5 p-4 rounded-r-xl">
              <h4 className="font-bold flex items-center gap-2 mb-1"><AlertTriangle className="w-5 h-5 text-red-500" /> Safety Protocol</h4>
              <p className="text-sm text-gray-400">Age verification required (21+). All products ship in discreet packaging. Signature may be required upon delivery.</p>
            </div>
          </div>

          {/* COA Link */}
          <button className="flex items-center justify-center gap-2 w-full py-3 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors font-bold">
            <ShieldCheck className="w-5 h-5" /> View Certificate of Authenticity (COA)
          </button>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mb-16">
        <div className="flex border-b border-white/10 mb-6">
          {['contents', 'storage', 'supply'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-4 font-bold text-sm uppercase tracking-wider border-b-2 transition-colors",
                activeTab === tab ? "border-brand-primary text-brand-primary" : "border-transparent text-gray-500 hover:text-gray-300"
              )}
            >
              {tab === 'contents' ? 'Package Contents' : tab === 'storage' ? 'Storage' : 'Supply Chain'}
            </button>
          ))}
        </div>
        <div className="glass-card p-8 text-gray-300 leading-relaxed min-h-[200px]">
          {activeTab === 'contents' && (
            <ul className="list-disc pl-5 space-y-2">
              <li>1x {product.name}</li>
              <li>1x Compatible Tank/Pod</li>
              <li>2x Replacement Coils</li>
              <li>1x Type-C Cable</li>
              <li>1x User Manual</li>
            </ul>
          )}
          {activeTab === 'storage' && (
            <p>Store your device in a cool, dry place away from direct sunlight. Do not leave in a hot car. Keep out of reach of children and pets. Ensure the device is turned off when not in use or when carrying in a pocket or bag.</p>
          )}
          {activeTab === 'supply' && (
            <p>Sourced directly from authorized Voopoo distributors. Every product includes a scratch-off authenticity code that can be verified on the official Voopoo website. We guarantee 100% genuine products.</p>
          )}
        </div>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {['100% Authentic', 'Fast US Shipping', 'Secure Payments', '24/7 Support'].map((badge, i) => (
          <div key={i} className="glass text-center py-6 rounded-2xl">
            <ShieldCheck className="w-8 h-8 mx-auto mb-3 text-brand-primary" />
            <span className="font-bold text-sm">{badge}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
