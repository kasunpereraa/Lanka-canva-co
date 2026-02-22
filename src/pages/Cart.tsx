import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/utils';
import { Link, useSearchParams } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, ShieldCheck, Truck, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [searchParams] = useSearchParams();
  const [showCancel, setShowCancel] = useState(false);

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      clearCart();
    }
    if (searchParams.get('canceled') === 'true') {
      setShowCancel(true);
      const timer = setTimeout(() => setShowCancel(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [searchParams, clearCart]);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items: cart }),
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || 'Failed to create checkout session');
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      alert(error.message || 'An error occurred during checkout. Please ensure Stripe is configured.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="pt-48 pb-24 px-6 text-center max-w-2xl mx-auto">
        <h1 className="text-5xl font-serif mb-6">Your Collection is Empty</h1>
        <p className="text-art-muted mb-12">
          It seems you haven't selected any pieces for your collection yet. 
          Explore our gallery to find works that speak to you.
        </p>
        <Link 
          to="/gallery" 
          className="inline-block bg-art-ink text-white px-12 py-4 text-xs uppercase tracking-widest hover:bg-art-gold transition-colors"
        >
          Browse Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <AnimatePresence>
        {showCancel && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-8 bg-art-ink text-white px-6 py-4 flex items-center justify-between"
          >
            <span className="text-xs uppercase tracking-widest">Transaction was not completed. Your selection is still reserved.</span>
            <button onClick={() => setShowCancel(false)}><Loader2 size={14} className="rotate-45" /></button>
          </motion.div>
        )}
      </AnimatePresence>
      <h1 className="text-5xl font-serif mb-16">Your Selection</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col sm:flex-row gap-8 pb-8 border-b border-art-ink/10"
            >
              <Link to={`/painting/${item.id}`} className="w-full sm:w-40 aspect-[3/4] flex-shrink-0 bg-art-ink/5 overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <div className="flex-grow flex flex-col justify-between py-2">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif">{item.title}</h3>
                    <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                  <p className="text-sm text-art-muted italic mb-1">{item.artist}</p>
                  <p className="text-xs text-art-muted uppercase tracking-widest">{item.medium}</p>
                </div>

                <div className="flex justify-between items-center mt-6">
                  <div className="flex items-center border border-art-ink/10">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-art-ink/5 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-4 text-sm font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-art-ink/5 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-art-muted hover:text-red-600 transition-colors flex items-center gap-2 text-xs uppercase tracking-widest"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-art-ink/5 p-8 sticky top-32 space-y-8">
            <h2 className="text-2xl font-serif">Order Summary</h2>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-art-muted">Subtotal</span>
                <span>{formatCurrency(totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-art-muted">Insured Shipping</span>
                <span className="text-emerald-600 uppercase tracking-widest font-bold">Complimentary</span>
              </div>
              <div className="flex justify-between">
                <span className="text-art-muted">Estimated Tax</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="pt-4 border-t border-art-ink/10 flex justify-between text-lg font-serif">
                <span>Total</span>
                <span>{formatCurrency(totalPrice)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full bg-art-ink text-white py-5 text-xs uppercase tracking-[0.2em] font-bold hover:bg-art-gold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCheckingOut ? (
                <><Loader2 size={16} className="animate-spin" /> Processing...</>
              ) : (
                <>Proceed to Checkout <ArrowRight size={16} /></>
              )}
            </button>

            <div className="space-y-4 pt-8 border-t border-art-ink/10">
              <div className="flex gap-4 items-center text-xs text-art-muted">
                <ShieldCheck size={18} className="text-art-gold" />
                <span>Secure Art-Grade Packaging</span>
              </div>
              <div className="flex gap-4 items-center text-xs text-art-muted">
                <Truck size={18} className="text-art-gold" />
                <span>Global White-Glove Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
