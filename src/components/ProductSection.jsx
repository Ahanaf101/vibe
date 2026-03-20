import React, { useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProductSection = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load menu. Please make sure the server is running.');
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (loading || products.length === 0) return;
    
    // Ensure accurate ref length for gsap targeting
    cardsRef.current = cardsRef.current.slice(0, products.length);
    
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(card, 
          { y: 100, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 0.8, 
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [loading, products]);

  return (
    <section id="menu" ref={sectionRef} className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Our Signature Menu</h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Discover a symphony of flavors crafted by our award-winning chefs using only the finest ingredients.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-500 py-10 font-bold text-xl">{error}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product, idx) => (
              <div 
                key={product.id} 
                ref={el => cardsRef.current[idx] = el}
                className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 group border border-slate-100 transition-transform duration-300 hover:-translate-y-2 flex flex-col h-full"
              >
                <div className="relative h-64 shrink-0 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold text-slate-800 shadow-sm">
                    {product.category}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <h3 className="text-2xl font-bold text-slate-900 leading-tight">{product.name}</h3>
                    <span className="text-2xl font-extrabold text-orange-600">${product.price}</span>
                  </div>
                  <p className="text-slate-500 mb-8 flex-1 leading-relaxed">{product.description}</p>
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <button 
                      onClick={() => onAddToCart(product)}
                      className="w-full py-4 rounded-xl font-bold text-slate-900 bg-slate-100 hover:bg-orange-600 hover:text-white transition-all flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-orange-600/20"
                    >
                      <Plus size={20} className="transition-transform group-hover:rotate-90" />
                      Add to Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
