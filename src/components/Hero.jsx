import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const title1Ref = useRef(null);
  
  const title2Ref = useRef(null);
  const title3Ref = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(title1Ref.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.1 }
    )
    .fromTo(title2Ref.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out' },
      "-=0.75"
    )
    .fromTo(title3Ref.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out' },
      "-=0.75"
    )
    .fromTo(subtitleRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      "-=0.6"
    )
    .fromTo(buttonRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      "-=0.4"
    )
    .fromTo(imgRef.current,
      { scale: 1.1, opacity: 0, rotation: 5, x: 50 },
      { scale: 1, opacity: 1, rotation: 0, x: 0, duration: 1.5, ease: 'power4.out' },
      "-=1.2"
    );

  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen bg-slate-900 flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-600/10 blur-[100px] rounded-full transform translate-x-1/3 -translate-y-1/4 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Text Content */}
          <div className="lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left z-10 w-full">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight flex flex-col items-center lg:items-start overflow-hidden">
              <div className="overflow-hidden p-1"><div ref={title1Ref}>Experience</div></div>
              <div className="overflow-hidden p-1"><div ref={title2Ref} className="text-orange-600">Extraordinary</div></div>
              <div className="overflow-hidden p-1"><div ref={title3Ref}>Flavors</div></div>
            </h1>
            <p ref={subtitleRef} className="text-lg md:text-xl text-slate-300 mb-10 max-w-lg leading-relaxed">
              Elevate your dining with our meticulously crafted dishes, delivered straight to your door with the highest standard of culinary excellence.
            </p>
            <div ref={buttonRef} className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a href="#menu" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-orange-600/30 flex items-center">
                Order Now
              </a>
              <a href="#about" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold backdrop-blur-md transition-all flex items-center">
                Our Story
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:w-1/2 relative z-10 mt-12 lg:mt-0 w-full">
            <div className="relative w-full aspect-square max-w-[600px] mx-auto">
              {/* Highlight behind image */}
              <div className="absolute inset-0 bg-orange-600 rounded-full opacity-20 blur-3xl scale-90"></div>
              
              <div ref={imgRef} className="relative w-full h-full">
                <img 
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop" 
                  alt="Delicious premium steak" 
                  className="w-full h-full object-cover rounded-full shadow-2xl border-[8px] border-slate-800/80"
                />
                
                {/* Floating badges */}
                <div className="absolute top-10 right-0 lg:right-10 bg-white p-4 rounded-2xl shadow-2xl animate-bounce" style={{animationDuration: '3.5s'}}>
                  <div className="text-orange-600 font-extrabold text-2xl">4.9★</div>
                  <div className="text-slate-600 text-sm font-semibold">Top Rated</div>
                </div>
                
                <div className="absolute bottom-10 left-0 lg:left-4 bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-2xl animate-bounce" style={{animationDuration: '4.2s', animationDelay: '1s'}}>
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 bg-green-500 rounded-full animate-ping"></div>
                    <div className="text-slate-800 font-bold text-lg">Fast Delivery</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
