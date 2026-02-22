import { useParams, Link } from 'react-router-dom';
import { paintings } from '../data/paintings';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Info, Share2, Heart } from 'lucide-react';
import { useState } from 'react';

export default function PaintingDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const painting = paintings.find(p => p.id === id);
  const [isAdded, setIsAdded] = useState(false);

  if (!painting) {
    return (
      <div className="pt-32 text-center">
        <h2 className="text-2xl font-serif">Painting not found</h2>
        <Link to="/gallery" className="text-art-gold hover:underline">Return to Gallery</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(painting);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <Link to="/gallery" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest mb-12 hover:text-art-gold transition-colors">
        <ArrowLeft size={14} /> Back to Collection
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Image Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-art-ink/5 aspect-[4/5] overflow-hidden sticky top-32"
        >
          <img 
            src={painting.imageUrl} 
            alt={painting.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Info Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-art-gold font-semibold mb-4">{painting.category}</p>
            <h1 className="text-5xl md:text-6xl font-serif mb-4">{painting.title}</h1>
            <div className="flex items-center gap-4 text-art-muted">
              <span className="text-lg font-serif italic">{painting.artist}</span>
              <span className="w-1 h-1 rounded-full bg-art-ink/20"></span>
              <span className="text-sm uppercase tracking-widest">{painting.year}</span>
            </div>
          </div>

          <div className="text-3xl font-serif">
            {formatCurrency(painting.price)}
          </div>

          <div className="space-y-6">
            <p className="text-art-muted leading-relaxed text-lg">
              {painting.description}
            </p>
            
            <div className="grid grid-cols-2 gap-8 py-8 border-y border-art-ink/10">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-art-muted mb-2">Medium</h4>
                <p className="text-sm font-medium">{painting.medium}</p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-art-muted mb-2">Dimensions</h4>
                <p className="text-sm font-medium">{painting.dimensions}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleAddToCart}
              className="flex-grow bg-art-ink text-white py-5 text-xs uppercase tracking-[0.2em] font-bold hover:bg-art-gold transition-all duration-300 flex items-center justify-center gap-2"
            >
              {isAdded ? <><Check size={16} /> Added to Collection</> : 'Acquire Piece'}
            </button>
            <button className="border border-art-ink/20 p-5 hover:bg-art-ink hover:text-white transition-all duration-300">
              <Heart size={20} strokeWidth={1.5} />
            </button>
            <button className="border border-art-ink/20 p-5 hover:bg-art-ink hover:text-white transition-all duration-300">
              <Share2 size={20} strokeWidth={1.5} />
            </button>
          </div>

          <div className="bg-art-ink/5 p-6 space-y-4">
            <div className="flex gap-4 items-start">
              <Info size={18} className="text-art-gold mt-1" />
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold mb-1">Authenticated Original</h4>
                <p className="text-xs text-art-muted leading-relaxed">
                  This is a unique, original work of art. It comes with a signed Certificate of Authenticity from the artist and Lanka Canva Co. Gallery.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recommended Section */}
      <section className="mt-32">
        <h2 className="text-3xl font-serif mb-12">You may also appreciate</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {paintings.filter(p => p.id !== id).slice(0, 4).map(p => (
            <div key={p.id} className="group">
              <Link to={`/painting/${p.id}`} className="block aspect-[3/4] overflow-hidden bg-art-ink/5 mb-4">
                <img 
                  src={p.imageUrl} 
                  alt={p.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <h4 className="font-serif">{p.title}</h4>
              <p className="text-xs text-art-muted uppercase tracking-widest">{p.artist}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
