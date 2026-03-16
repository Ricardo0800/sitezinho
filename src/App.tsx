/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Star, ChefHat, Utensils, Facebook, MessageCircle, ChevronRight } from 'lucide-react';

export default function App() {
  const [params, setParams] = useState({
    name: 'Gourmet Kitchen',
    city: 'New York',
    type: 'Restaurant',
    phone: '1234567890',
    fb: ''
  });

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    setParams({
      name: searchParams.get('nome') || 'Gourmet Kitchen',
      city: searchParams.get('cidade') || 'New York',
      type: searchParams.get('tipo') || 'Restaurant',
      phone: searchParams.get('tel') || '1234567890',
      fb: searchParams.get('fb') || ''
    });
  }, []);

  const getMenu = (type: string) => {
    const t = type.toLowerCase();
    
    if (t.includes('pizza') || t.includes('pizzeria') || t.includes('italian')) {
      return [
        { name: 'Margherita Classica', price: '$18', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800' },
        { name: 'Pepperoni Supreme', price: '$22', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800' },
        { name: 'Truffle Mushroom', price: '$26', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800' },
        { name: 'Prosciutto e Rucola', price: '$24', img: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=800' },
      ];
    }
    
    if (t.includes('sushi') || t.includes('japanese') || t.includes('asian')) {
      return [
        { name: 'Dragon Roll', price: '$24', img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800' },
        { name: 'Spicy Tuna Crunch', price: '$18', img: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800' },
        { name: 'Salmon Nigiri Set', price: '$28', img: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&q=80&w=800' },
        { name: 'Wagyu Beef Tataki', price: '$35', img: 'https://images.unsplash.com/photo-1558056524-97698af21ff8?auto=format&fit=crop&q=80&w=800' },
      ];
    }
    
    if (t.includes('burger') || t.includes('fast food') || t.includes('american')) {
      return [
        { name: 'Classic Smash', price: '$14', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800' },
        { name: 'Double Bacon BBQ', price: '$18', img: 'https://images.unsplash.com/photo-1594212691516-436f8f6c268c?auto=format&fit=crop&q=80&w=800' },
        { name: 'Truffle Swiss Burger', price: '$20', img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800' },
        { name: 'Loaded Fries', price: '$9', img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=800' },
      ];
    }
    
    if (t.includes('cafe') || t.includes('bakery') || t.includes('coffee')) {
      return [
        { name: 'Artisan Espresso', price: '$4', img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800' },
        { name: 'Avocado Toast', price: '$12', img: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?auto=format&fit=crop&q=80&w=800' },
        { name: 'Almond Croissant', price: '$6', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800' },
        { name: 'Matcha Latte', price: '$6', img: 'https://images.unsplash.com/photo-1536514072410-5019a3c69182?auto=format&fit=crop&q=80&w=800' },
      ];
    }

    // Generic / Fine Dining
    return [
      { name: 'Pan-Seared Scallops', price: '$32', img: 'https://images.unsplash.com/photo-1626804475297-4160bfea0a49?auto=format&fit=crop&q=80&w=800' },
      { name: 'Herb-Crusted Lamb', price: '$45', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=800' },
      { name: 'Wild Mushroom Risotto', price: '$28', img: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7cf?auto=format&fit=crop&q=80&w=800' },
      { name: 'Chocolate Lava Cake', price: '$14', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800' },
    ];
  };

  const menuItems = getMenu(params.type);

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-gold selection:text-slate-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight">{params.name}</div>
          <a href={`https://wa.me/${params.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 bg-gold text-slate-900 px-5 py-2.5 rounded-full font-medium hover:bg-yellow-300 transition-colors">
            <MessageCircle size={18} />
            <span>Book a Table</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 min-h-[80vh] flex flex-col justify-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-gold text-sm font-medium mb-6 tracking-wide uppercase">
              {params.type}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[1.1]">
              The Best <span className="text-gold">{params.type}</span><br />in {params.city}
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Experience authentic flavors and top-tier service at {params.name}. 
              Crafted with passion, served with excellence.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#menu" className="w-full sm:w-auto px-8 py-4 bg-gold text-slate-900 rounded-full font-semibold hover:bg-yellow-300 transition-colors flex items-center justify-center gap-2">
                View Our Menu
                <ChevronRight size={18} />
              </a>
              <a href={`https://wa.me/${params.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white border border-white/10 rounded-full font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                <MessageCircle size={18} />
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-slate-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<ChefHat size={32} className="text-gold" />}
            title="Expert Chefs"
            description="Culinary masters dedicated to bringing you the finest flavors and innovative dishes."
            delay={0.1}
          />
          <FeatureCard 
            icon={<Utensils size={32} className="text-gold" />}
            title="Quality Ingredients"
            description="Sourced locally and globally to ensure every bite is fresh, sustainable, and delicious."
            delay={0.2}
          />
          <FeatureCard 
            icon={<Star size={32} className="text-gold" />}
            title="Cozy Atmosphere"
            description="A perfectly curated environment designed for unforgettable dining experiences."
            delay={0.3}
          />
        </div>
      </section>

      {/* Menu Preview */}
      <section id="menu" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 md:flex justify-between items-end">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Signature Dishes</h2>
              <p className="text-slate-400 max-w-xl">A glimpse into our carefully curated menu, featuring our most beloved creations.</p>
            </div>
            <a href={`https://wa.me/${params.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex items-center gap-2 text-gold hover:text-yellow-300 transition-colors font-medium mt-6 md:mt-0">
              Order Now <ChevronRight size={16} />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {menuItems.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex items-center gap-6 p-4 rounded-2xl bg-slate-800/30 border border-white/5 hover:bg-slate-800/60 transition-colors"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden shrink-0">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg md:text-xl font-semibold truncate pr-4">{item.name}</h3>
                    <span className="text-gold font-medium">{item.price}</span>
                  </div>
                  <div className="w-full border-b border-dashed border-white/10 my-3"></div>
                  <p className="text-sm text-slate-400 line-clamp-2">Prepared with the finest ingredients and our signature touch.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-32 px-6 bg-slate-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-16 text-center">What Our Guests Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Jenkins', text: `Absolutely phenomenal! The best ${params.type.toLowerCase()} I've had in ${params.city}. The service was impeccable.` },
              { name: 'Michael Chen', text: `A hidden gem in ${params.city}. Every dish was bursting with flavor. Highly recommend visiting ${params.name}.` },
              { name: 'Emma Thompson', text: `The atmosphere, the food, the staff - everything was perfect. 10/10 experience, will definitely be coming back!` }
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-slate-800/40 border border-white/5"
              >
                <div className="flex gap-1 text-gold mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">"{review.text}"</p>
                <div className="font-medium">{review.name}</div>
                <div className="text-sm text-slate-500">Local Guide</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold tracking-tight mb-2">{params.name}</div>
            <p className="text-slate-400">The premier {params.type.toLowerCase()} destination in {params.city}.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 md:gap-12 text-slate-300">
            <div className="flex items-center gap-3">
              <MapPin size={20} className="text-gold" />
              <span>{params.city}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={20} className="text-gold" />
              <span>{params.phone}</span>
            </div>
          </div>
          
          <div className="flex gap-4">
            {params.fb && (
              <a href={params.fb} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 hover:text-gold transition-colors">
                <Facebook size={20} />
              </a>
            )}
            <a href={`https://wa.me/${params.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 hover:text-gold transition-colors">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {params.name}. All rights reserved.
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={`https://wa.me/${params.phone.replace(/\D/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="p-8 rounded-3xl bg-slate-800/40 border border-white/5 hover:bg-slate-800/60 transition-colors"
    >
      <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}
