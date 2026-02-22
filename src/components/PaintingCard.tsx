import { Link } from 'react-router-dom';
import { Painting } from '../types';
import { formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

interface PaintingCardProps {
  painting: Painting;
}

export default function PaintingCard({ painting }: PaintingCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/painting/${painting.id}`} className="block overflow-hidden bg-art-ink/5 aspect-[3/4] relative">
        <img 
          src={painting.imageUrl} 
          alt={painting.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <span className="text-white text-xs uppercase tracking-widest border border-white px-6 py-2">View Details</span>
        </div>
      </Link>
      <div className="mt-6 space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-serif">{painting.title}</h3>
          <span className="text-sm font-medium">{formatCurrency(painting.price)}</span>
        </div>
        <p className="text-xs text-art-muted uppercase tracking-wider">{painting.artist}, {painting.year}</p>
        <p className="text-[10px] text-art-muted/60 uppercase tracking-widest">{painting.medium}</p>
      </div>
    </motion.div>
  );
}
