import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import PaintingDetail from './pages/PaintingDetail';
import Cart from './pages/Cart';
import CuratorChat from './components/CuratorChat';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/painting/:id" element={<PaintingDetail />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          <footer className="py-12 px-6 border-t border-art-ink/10 bg-white">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
              <div>
                <h3 className="text-2xl font-serif mb-4">Lanka Canva Co.</h3>
                <p className="text-art-muted text-sm leading-relaxed">
                  A curated marketplace for the world's most exquisite fine art. 
                  Connecting discerning collectors with visionary artists.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-widest mb-4">Navigation</h4>
                <ul className="space-y-2 text-sm text-art-muted">
                  <li><a href="/" className="hover:text-art-gold transition-colors">Home</a></li>
                  <li><a href="/gallery" className="hover:text-art-gold transition-colors">Gallery</a></li>
                  <li><a href="/about" className="hover:text-art-gold transition-colors">About</a></li>
                  <li><a href="/contact" className="hover:text-art-gold transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-widest mb-4">Newsletter</h4>
                <p className="text-sm text-art-muted mb-4">Join our inner circle for exclusive previews and artist spotlights.</p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Email address" 
                    className="flex-grow bg-art-bg border border-art-ink/10 px-4 py-2 text-sm focus:outline-none focus:border-art-gold"
                  />
                  <button className="bg-art-ink text-white px-6 py-2 text-sm hover:bg-art-gold transition-colors">
                    Join
                  </button>
                </div>
              </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-art-ink/5 text-center text-xs text-art-muted">
              © {new Date().getFullYear()} Lanka Canva Co. Fine Art Marketplace. All rights reserved.
            </div>
          </footer>
          <CuratorChat />
        </div>
      </Router>
    </CartProvider>
  );
}
