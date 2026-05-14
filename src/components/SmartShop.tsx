import { motion } from 'motion/react';
import { Container, Section } from './Layout';
import { PRODUCTS } from '../constants';
import { ShoppingCart, Heart, MapPin, Info } from 'lucide-react';
import React, { useState } from 'react';

const ProductCard: React.FC<{ product: typeof PRODUCTS[0] }> = ({ product }) => {
  const [showGPS, setShowGPS] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-3xl overflow-hidden border border-surface-container hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
    >
      <div className="relative aspect-square overflow-hidden bg-surface-container">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.tags.map(tag => (
            <span key={tag} className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-primary shadow-sm">
              {tag}
            </span>
          ))}
        </div>

        <button className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm text-primary/40 hover:text-red-500 transition-colors shadow-sm">
          <Heart size={18} />
        </button>

        {/* GPS Overlay Toggle */}
        <button 
          onClick={() => setShowGPS(!showGPS)}
          className={`absolute bottom-4 left-4 p-2 rounded-full backdrop-blur-md transition-all shadow-lg flex items-center gap-2 overflow-hidden max-w-[40px] hover:max-w-[200px] ${showGPS ? 'bg-accent text-white max-w-[200px]' : 'bg-white/80 text-primary'}`}
        >
          <MapPin size={18} />
          <span className="whitespace-nowrap text-xs font-bold pr-2">Farm-to-Cart GPS</span>
        </button>

        {/* GPS Info Pane */}
        {showGPS && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute inset-x-0 bottom-0 top-0 bg-primary/90 backdrop-blur-sm p-6 text-white flex flex-col justify-end"
          >
            <div className="flex items-center gap-2 text-accent mb-2">
              <MapPin size={16} />
              <span className="text-xs font-bold uppercase">{product.farm.distance} Miles Away</span>
            </div>
            <h4 className="text-xl font-bold mb-1">{product.farm.name}</h4>
            <p className="text-xs text-white/70 mb-4">{product.farm.location}</p>
            <div className="aspect-video w-full bg-white/10 rounded-xl overflow-hidden mb-4 relative">
               {/* Mock Map View */}
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-accent/20 rounded-full animate-ping" />
                  <MapPin size={24} className="text-accent relative z-10" />
               </div>
               <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover opacity-30" alt="Map" />
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); setShowGPS(false); }}
              className="text-xs font-bold underline decoration-white/20 hover:text-accent"
            >
              Close Map
            </button>
          </motion.div>
        )}
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
             <p className="text-xs text-secondary font-medium mb-1">{product.category}</p>
             <h3 className="font-heading font-bold text-primary group-hover:text-accent transition-colors">
               {product.name}
             </h3>
          </div>
          <div className="text-right">
             <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
             <p className="text-[10px] text-secondary uppercase font-bold">per {product.unit}</p>
          </div>
        </div>

        <button className="w-full mt-6 py-3 bg-primary-container text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary transition-all active:scale-95 group/btn">
          <ShoppingCart size={18} className="group-hover/btn:-translate-y-0.5 transition-transform" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export const SmartShop = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Vegetables', 'Fruit', 'Dairy', 'Bakery'];

  return (
    <Section id="shop" className="bg-white">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <h2 className="text-4xl font-heading font-extrabold text-primary mb-2">Smart Shop</h2>
            <p className="text-lg text-secondary">The freshest picks available today, synchronized with local growers.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${filter === cat ? 'bg-primary text-white shadow-lg' : 'bg-surface-container text-primary hover:bg-surface-container-high'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.filter(p => filter === 'All' || p.category === filter).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {/* AI Reorder Engine Promo */}
        <div className="mt-16 bg-primary-container rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
               <Info size={32} className="text-white" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">Predictive AI Reorder Engine</h3>
              <p className="text-white/70 max-w-xl">Our AI tracks your pantry usage based on previous orders and syncs with harvest schedules to suggest your perfect cart before you even know you're low.</p>
            </div>
            <button className="px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-full font-bold transition-all whitespace-nowrap">
              View Auto-Suggestions
            </button>
          </div>
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>
      </Container>
    </Section>
  );
};
