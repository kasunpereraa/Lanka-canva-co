import { Link, useSearchParams } from 'react-router-dom';
import { paintings } from '../data/paintings';
import PaintingCard from '../components/PaintingCard';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const featuredPainting = paintings[0];
  const recentPaintings = paintings.slice(1, 5);
  const [searchParams] = useSearchParams();
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      setShowSuccess(true);
      const timer = setTimeout(() => setShowSuccess(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  return (
    <div className="space-y-24 pb-24">
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] bg-emerald-600 text-white px-8 py-4 shadow-2xl flex items-center gap-3"
          >
            <CheckCircle2 size={20} />
            <span className="text-sm font-medium uppercase tracking-widest">Acquisition Successful. Welcome to the collection.</span>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/hero/1920/1080?blur=2" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-art-bg"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs uppercase tracking-[0.4em] text-art-gold font-semibold mb-6"
            >
              Curated Fine Art Marketplace
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-serif leading-[0.9] mb-8"
            >
              Art that <br />
              <span className="serif-italic">Resonates</span> with <br />
              the Soul.
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-6 items-center"
            >
              <Link 
                to="/gallery" 
                className="bg-art-ink text-white px-10 py-4 text-xs uppercase tracking-widest hover:bg-art-gold transition-all duration-300"
              >
                Explore Collection
              </Link>
              <Link 
                to="/artists" 
                className="text-xs uppercase tracking-widest border-b border-art-ink pb-1 hover:text-art-gold hover:border-art-gold transition-colors"
              >
                Meet the Artists
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Floating Featured Item */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block w-1/3 pr-24"
        >
          <div className="relative group">
            <img 
              src={featuredPainting.imageUrl} 
              alt={featuredPainting.title} 
              className="w-full shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-12 -left-12 bg-white p-8 shadow-xl max-w-xs">
              <p className="text-[10px] uppercase tracking-widest text-art-muted mb-2">Featured Work</p>
              <h3 className="text-xl font-serif mb-1">{featuredPainting.title}</h3>
              <p className="text-xs text-art-muted mb-4">{featuredPainting.artist}</p>
              <Link to={`/painting/${featuredPainting.id}`} className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:text-art-gold transition-colors">
                View Piece <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Curated Selection */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif mb-2">New Acquisitions</h2>
            <p className="text-art-muted text-sm">Discover our latest additions from around the globe.</p>
          </div>
          <Link to="/gallery" className="text-xs uppercase tracking-widest font-semibold hover:text-art-gold transition-colors">
            View All Works
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {recentPaintings.map(painting => (
            <PaintingCard key={painting.id} painting={painting} />
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-art-ink text-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="relative aspect-square overflow-hidden">
            <img 
              src="https://picsum.photos/seed/studio/1000/1000" 
              alt="Artist Studio" 
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-8">
            <h2 className="text-5xl font-serif leading-tight">
              The Art of <br />
              <span className="serif-italic">Curation</span>
            </h2>
            <p className="text-gray-400 leading-relaxed">
              At Lanka Canva Co., we believe that art is more than just decoration—it's a dialogue. 
              Our team of expert curators travels the world to find pieces that challenge, 
              inspire, and transform spaces. Every painting in our collection is hand-selected 
              for its technical mastery and emotional depth.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <h4 className="text-3xl font-serif text-art-gold mb-2">500+</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-500">Original Works</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-art-gold mb-2">120+</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-500">Global Artists</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-serif mb-12 text-center">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Abstract', img: 'https://picsum.photos/seed/cat1/800/600' },
            { name: 'Landscape', img: 'https://picsum.photos/seed/cat2/800/600' },
            { name: 'Portrait', img: 'https://picsum.photos/seed/cat3/800/600' },
          ].map((cat, i) => (
            <Link 
              key={cat.name} 
              to={`/gallery?category=${cat.name}`}
              className="relative h-80 group overflow-hidden"
            >
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h3 className="text-white text-3xl font-serif tracking-widest uppercase">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
