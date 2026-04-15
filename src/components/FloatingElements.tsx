import React, { useState } from 'react';
import { MessageCircle, ShoppingBag, X, Send, Apple, Bitcoin, DollarSign } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { cn } from '../lib/utils';

export function FloatingElements() {
  const { items, totalItems, totalPrice, removeItem, clearOrder } = useOrder();
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [shipping, setShipping] = useState('standard');
  const [payment, setPayment] = useState('apple_cash');

  const WHATSAPP_NUMBER = "18437320661";

  const shippingCost = shipping === 'priority' ? 15 : 0;
  const grandTotal = totalPrice + shippingCost;
  const isMinOrderMet = grandTotal >= 100;

  const handleWhatsAppOrder = () => {
    if (items.length === 0 || !isMinOrderMet) return;
    
    let message = "Hi, I'd like to place an order:\n\n";
    items.forEach(item => {
      message += `- ${item.qty}x ${item.name} (${item.variant}) - $${(item.price * item.qty).toFixed(2)}\n`;
    });
    message += `\nSubtotal: $${totalPrice.toFixed(2)}`;
    message += `\nShipping: $${shippingCost.toFixed(2)} (${shipping === 'priority' ? 'Priority' : 'Standard'})`;
    message += `\nGrand Total: $${grandTotal.toFixed(2)}\n`;
    
    message += `\n*Delivery Information:*\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nAddress: ${address}\n`;
    message += `\n*Payment Method:* ${payment.replace('_', ' ').toUpperCase()}\n`;
    
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleEmailOrder = () => {
    if (items.length === 0 || !isMinOrderMet) return;
    
    let body = "Hi, I'd like to place an order:\n\n";
    items.forEach(item => {
      body += `- ${item.qty}x ${item.name} (${item.variant}) - $${(item.price * item.qty).toFixed(2)}\n`;
    });
    body += `\nSubtotal: $${totalPrice.toFixed(2)}`;
    body += `\nShipping: $${shippingCost.toFixed(2)} (${shipping === 'priority' ? 'Priority' : 'Standard'})`;
    body += `\nGrand Total: $${grandTotal.toFixed(2)}\n`;
    
    body += `\nDelivery Information:\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nAddress: ${address}\n`;
    body += `\nPayment Method: ${payment.replace('_', ' ').toUpperCase()}\n`;
    body += `\nI understand the payment information will be emailed to me shortly.`;
    
    const url = `mailto:sales@voopoovapes.com?subject=New Order from ${name}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* WhatsApp Float */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white px-4 py-3 rounded-full flex items-center gap-2 shadow-lg hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden md:inline font-bold">Chat with us</span>
      </a>

      {/* Order Builder Toggle */}
      {totalItems > 0 && !isOrderOpen && (
        <button
          onClick={() => setIsOrderOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-brand-accent text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-lg hover:scale-105 transition-transform border border-brand-accent/50"
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="font-bold">{totalItems} items</span>
          <span className="bg-white/20 px-2 py-1 rounded text-sm">${totalPrice.toFixed(2)}</span>
        </button>
      )}

      {/* Order Builder Panel */}
      <div
        className={cn(
          "fixed bottom-0 right-0 md:bottom-6 md:right-6 w-full md:w-[450px] bg-brand-bg border border-[#FF8A00] md:rounded-2xl shadow-2xl z-50 transition-transform duration-300 ease-in-out flex flex-col max-h-[85vh]",
          isOrderOpen ? "translate-y-0" : "translate-y-[150%]"
        )}
      >
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5 md:rounded-t-2xl shrink-0">
          <h3 className="font-heading font-bold text-lg flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#FF8A00]" />
            Your Order
          </h3>
          <button onClick={() => setIsOrderOpen(false)} className="p-1 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {items.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Your order is empty</p>
          ) : (
            <>
              {/* Items List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.key} className="flex items-center justify-between bg-white/5 p-3 rounded-xl">
                    <div>
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-xs text-gray-400">{item.variant}</p>
                      <p className="text-brand-primary text-sm mt-1">${item.price.toFixed(2)} x {item.qty}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.key)}
                      className="text-gray-500 hover:text-red-500 p-2"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Delivery Info */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-brand-primary border-b border-white/10 pb-1">Delivery Information</h4>
                <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm focus:outline-none focus:border-brand-primary transition-colors" />
                <input type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm focus:outline-none focus:border-brand-primary transition-colors" />
                <input type="tel" placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm focus:outline-none focus:border-brand-primary transition-colors" />
                <textarea placeholder="Full Delivery Address" value={address} onChange={e => setAddress(e.target.value)} className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm min-h-[60px] focus:outline-none focus:border-brand-primary transition-colors" />
              </div>

              {/* Shipping Options */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-brand-primary border-b border-white/10 pb-1">Shipping Method</h4>
                <label className="flex items-center gap-3 p-3 border border-white/10 rounded cursor-pointer hover:bg-white/5 transition-colors">
                  <input type="radio" name="shipping" value="standard" checked={shipping === 'standard'} onChange={() => setShipping('standard')} className="accent-brand-primary w-4 h-4" />
                  <div className="flex-1 text-sm">
                    <p className="font-bold">Standard Shipping</p>
                    <p className="text-gray-400 text-xs">3-5 Business Days</p>
                  </div>
                  <span className="text-sm font-bold">Free</span>
                </label>
                <label className="flex items-center gap-3 p-3 border border-white/10 rounded cursor-pointer hover:bg-white/5 transition-colors">
                  <input type="radio" name="shipping" value="priority" checked={shipping === 'priority'} onChange={() => setShipping('priority')} className="accent-brand-primary w-4 h-4" />
                  <div className="flex-1 text-sm">
                    <p className="font-bold">Priority Shipping</p>
                    <p className="text-gray-400 text-xs">1-2 Business Days</p>
                  </div>
                  <span className="text-sm font-bold">$15.00</span>
                </label>
              </div>

              {/* Payment Options */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-brand-primary border-b border-white/10 pb-1">Payment Method</h4>
                
                <label className="flex flex-col gap-2 p-3 border border-white/10 rounded cursor-pointer hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" value="apple_cash" checked={payment === 'apple_cash'} onChange={() => setPayment('apple_cash')} className="accent-brand-primary w-4 h-4" />
                    <Apple className="w-5 h-5" />
                    <span className="font-bold text-sm">Apple Cash</span>
                  </div>
                  {payment === 'apple_cash' && (
                    <p className="text-xs text-brand-secondary ml-8">This payment information will be emailed to you shortly after receiving your order request.</p>
                  )}
                </label>

                <label className="flex flex-col gap-2 p-3 border border-white/10 rounded cursor-pointer hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" value="chime" checked={payment === 'chime'} onChange={() => setPayment('chime')} className="accent-brand-primary w-4 h-4" />
                    <DollarSign className="w-5 h-5 text-green-400" />
                    <span className="font-bold text-sm">Chime</span>
                  </div>
                  {payment === 'chime' && (
                    <p className="text-xs text-brand-secondary ml-8">This payment information will be emailed to you shortly after receiving your order request.</p>
                  )}
                </label>

                <label className="flex flex-col gap-2 p-3 border border-white/10 rounded cursor-pointer hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" value="crypto" checked={payment === 'crypto'} onChange={() => setPayment('crypto')} className="accent-brand-primary w-4 h-4" />
                    <Bitcoin className="w-5 h-5 text-orange-400" />
                    <span className="font-bold text-sm">Cryptocurrency</span>
                  </div>
                  {payment === 'crypto' && (
                    <p className="text-xs text-brand-secondary ml-8">This payment information will be emailed to you shortly after receiving your order request.</p>
                  )}
                </label>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-white/10 bg-white/5 md:rounded-b-2xl shrink-0">
            <div className="flex justify-between items-center mb-1 text-sm">
              <span className="text-gray-400">Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center mb-3 text-sm">
              <span className="text-gray-400">Shipping</span>
              <span>${shippingCost.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-400">Grand Total</span>
              <span className="font-bold text-xl text-brand-primary">${grandTotal.toFixed(2)}</span>
            </div>

            {!isMinOrderMet && (
              <p className="text-red-400 text-xs text-center mb-3 font-bold">
                Minimum order amount is $100.00. Please add more items.
              </p>
            )}

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleWhatsAppOrder}
                disabled={!isMinOrderMet || !name || !email || !phone || !address}
                className="bg-[#25D366] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#20b958] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </button>
              <button
                onClick={handleEmailOrder}
                disabled={!isMinOrderMet || !name || !email || !phone || !address}
                className="bg-brand-accent text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
                Email
              </button>
            </div>
            <button
              onClick={clearOrder}
              className="w-full text-center text-sm text-gray-500 hover:text-white mt-4"
            >
              Clear Order
            </button>
          </div>
        )}
      </div>
    </>
  );
}
