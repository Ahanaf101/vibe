import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';

const Navbar = ({ cartCount, onOpenCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const shouldBeSolid = isScrolled || !isHome;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${shouldBeSolid ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold tracking-tighter shrink-0 cursor-pointer flex items-center">
          <span className="text-orange-600">Savor</span>
          <span className={shouldBeSolid ? 'text-slate-900' : 'text-white'}>Bite</span>
        </Link>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center space-x-10 font-bold ${shouldBeSolid ? 'text-slate-700' : 'text-white/90'}`}>
          <Link to="/" className="hover:text-orange-600 transition-colors">Home</Link>
          <Link to="/menu" className="hover:text-orange-600 transition-colors">Menu</Link>
          <Link to="/about" className="hover:text-orange-600 transition-colors">About</Link>
          <Link to="/contact" className="hover:text-orange-600 transition-colors">Contact</Link>
        </div>

        {/* Actions & Mobile Toggle */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={onOpenCart}
            className={`relative p-2 rounded-full transition-colors ${shouldBeSolid ? 'hover:bg-slate-100 text-slate-800' : 'hover:bg-white/20 text-white'}`}
          >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-orange-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1 -translate-y-1 shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            className={`md:hidden p-2 rounded-full transition-colors ${shouldBeSolid ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/20'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col space-y-6 text-slate-800 font-bold border-t border-slate-100">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-orange-600 transition-colors text-lg">Home</Link>
          <Link to="/menu" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-orange-600 transition-colors text-lg">Menu</Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-orange-600 transition-colors text-lg">About</Link>
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-orange-600 transition-colors text-lg">Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
