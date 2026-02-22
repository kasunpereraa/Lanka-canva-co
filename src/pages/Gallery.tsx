import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { paintings } from '../data/paintings';
import PaintingCard from '../components/PaintingCard';
import { motion } from 'motion/react';
import { SlidersHorizontal } from 'lucide-react';

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const [filteredPaintings, setFilteredPaintings] = useState(paintings);
  const [activeCategory, setActiveCategory] = useState(categoryFilter || 'All');

  const categories = ['All', 'Abstract', 'Landscape', 'Portrait', 'Still Life', 'Modern'];

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  useEffect(() => {
    const cat = searchParams.get('category') || 'All';
    setActiveCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredPaintings(paintings);
    } else {
      setFilteredPaintings(paintings.filter(p => p.category === activeCategory));
    }
  }, [activeCategory]);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <header className="mb-16 text-center">
        <h1 className="text-5xl font-serif mb-4">The Collection</h1>
        <p className="text-art-muted max-w-2xl mx-auto">
          Explore our meticulously curated selection of original paintings, 
          ranging from contemporary abstract works to classical landscapes.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-6 text-xs uppercase tracking-widest font-bold">
              <SlidersHorizontal size={14} /> Filters
            </div>
            <div className="space-y-3">
              <h4 className="text-sm font-semibold mb-4">Categories</h4>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`block text-sm transition-colors ${
                    activeCategory === cat ? 'text-art-gold font-medium' : 'text-art-muted hover:text-art-ink'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="pt-8 border-t border-art-ink/10">
            <h4 className="text-sm font-semibold mb-4">Price Range</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-art-muted">
                <input type="checkbox" className="rounded-none accent-art-gold" /> Under $2,000
              </label>
              <label className="flex items-center gap-2 text-sm text-art-muted">
                <input type="checkbox" className="rounded-none accent-art-gold" /> $2,000 - $5,000
              </label>
              <label className="flex items-center gap-2 text-sm text-art-muted">
                <input type="checkbox" className="rounded-none accent-art-gold" /> $5,000+
              </label>
            </div>
          </div>
        </aside>

        {/* Main Grid */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-8 text-xs uppercase tracking-widest text-art-muted">
            <span>Showing {filteredPaintings.length} results</span>
            <select className="bg-transparent border-none focus:ring-0 cursor-pointer">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {filteredPaintings.map((painting, i) => (
              <motion.div
                key={painting.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <PaintingCard painting={painting} />
              </motion.div>
            ))}
          </div>

          {filteredPaintings.length === 0 && (
            <div className="text-center py-24 border border-dashed border-art-ink/10">
              <p className="text-art-muted">No paintings found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
