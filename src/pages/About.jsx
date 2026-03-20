import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const About = () => {
  const textRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    // Only animate when component mounts
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
      );
      gsap.fromTo(imgRef.current, 
        { scale: 1.05, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.2 }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pt-32 pb-24 px-6 min-h-[calc(100vh-200px)] bg-slate-50 flex flex-col justify-center">
      <div className="container mx-auto max-w-6xl flex flex-col lg:flex-row items-center gap-16">
        <div ref={textRef} className="lg:w-1/2">
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">Our Culinary<br/><span className="text-orange-600">Journey</span></h1>
          <div className="w-20 h-2 bg-orange-600 rounded-full mb-8"></div>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            Founded with a passion for exceptional flavors, SavorBite brings the fine dining experience directly to your table. We believe that every meal should be a memorable occasion, crafted with the freshest locally-sourced ingredients and an unwavering attention to detail.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed font-medium">
            Our award-winning chefs combine traditional techniques with modern culinary innovation to create dishes that satisfy both the palate and the soul. Join us in celebrating the art of great food.
          </p>
        </div>
        <div className="lg:w-1/2 w-full">
          <div ref={imgRef} className="relative">
            <div className="absolute inset-0 bg-orange-600 rounded-3xl transform translate-x-4 translate-y-4 opacity-20"></div>
            <img 
              src="https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?q=80&w=2070&auto=format&fit=crop" 
              alt="Chef preparing food" 
              className="relative rounded-3xl shadow-2xl w-full h-auto object-cover aspect-[4/3] border-[6px] border-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
