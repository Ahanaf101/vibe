import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';

const Contact = () => {
  const containerRef = useRef(null);
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.stagger-item', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        // Reset success state after a while
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (error) {
      console.error("Failed to submit contact form", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div ref={containerRef} className="pt-32 pb-24 px-6 min-h-[calc(100vh-200px)] bg-slate-50">
      <div className="container mx-auto max-w-5xl text-center">
        <h1 className="stagger-item text-5xl font-extrabold text-slate-900 mb-6">Get in Touch</h1>
        <div className="stagger-item w-20 h-1 bg-orange-600 mx-auto rounded-full mb-12"></div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="stagger-item bg-white p-8 rounded-3xl flex flex-col items-center shadow-xl shadow-slate-200/50 border border-slate-100 transition-transform hover:-translate-y-2">
            <div className="bg-orange-50 p-5 rounded-full text-orange-600 mb-6">
              <MapPin size={36} />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-slate-900">Visit Us</h3>
            <p className="text-slate-500 text-center font-medium leading-relaxed">123 Culinary Boulevard<br/>Food District, NY 10012</p>
          </div>
          <div className="stagger-item bg-white p-8 rounded-3xl flex flex-col items-center shadow-xl shadow-orange-600/10 border-2 border-orange-100 transition-transform hover:-translate-y-2 transform scale-105 z-10">
            <div className="bg-orange-600 p-5 rounded-full text-white mb-6 shadow-lg shadow-orange-600/40">
              <Phone size={36} />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-slate-900">Call Us</h3>
            <p className="text-slate-500 text-center font-medium leading-relaxed">+1 (555) 123-4567<br/>Mon-Sun, 8am - 11pm</p>
          </div>
          <div className="stagger-item bg-white p-8 rounded-3xl flex flex-col items-center shadow-xl shadow-slate-200/50 border border-slate-100 transition-transform hover:-translate-y-2">
            <div className="bg-orange-50 p-5 rounded-full text-orange-600 mb-6">
              <Mail size={36} />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-slate-900">Email Us</h3>
            <p className="text-slate-500 text-center font-medium leading-relaxed">hello@savorbite.com<br/>We reply within 24 hours</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="stagger-item bg-white p-10 rounded-3xl text-left shadow-2xl shadow-slate-200/50 border border-slate-100 max-w-3xl mx-auto relative overflow-hidden">
          
          {/* Success Overlay */}
          {success && (
            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center animate-in fade-in duration-500">
              <CheckCircle2 size={64} className="text-green-500 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
              <p className="text-slate-500 font-medium">We'll get back to you shortly.</p>
            </div>
          )}

          <h2 className="text-3xl font-bold mb-8 text-slate-900">Send a Message</h2>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-700 font-bold mb-2">Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-5 py-4 rounded-xl border-2 border-slate-100 focus:outline-none focus:ring-0 focus:border-orange-500 bg-slate-50 transition-colors font-medium text-slate-800" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-2">Email</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-5 py-4 rounded-xl border-2 border-slate-100 focus:outline-none focus:ring-0 focus:border-orange-500 bg-slate-50 transition-colors font-medium text-slate-800" placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label className="block text-slate-700 font-bold mb-2">Message</label>
              <textarea required rows="5" name="message" value={formData.message} onChange={handleChange} className="w-full px-5 py-4 rounded-xl border-2 border-slate-100 focus:outline-none focus:ring-0 focus:border-orange-500 bg-slate-50 transition-colors resize-none font-medium text-slate-800" placeholder="How can we help you?"></textarea>
            </div>
            <button type="submit" disabled={isSubmitting} className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white font-bold py-5 text-lg rounded-xl transition-all shadow-xl shadow-orange-600/30 transform hover:-translate-y-1 disabled:hover:translate-y-0 h-[68px] flex justify-center items-center">
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Send Message"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
