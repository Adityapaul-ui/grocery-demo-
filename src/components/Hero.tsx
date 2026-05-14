import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Container } from './Layout';

export const Hero = () => {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
      {/* Background with zoom animation */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2074&auto=format&fit=crop" 
          alt="Fresh produce" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      <Container className="relative z-20 text-white">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent font-medium text-sm mb-6 backdrop-blur-md">
              Locally Grown • Carbon Neutral • AI Optimized
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-[1.1] tracking-tight">
              Adis Grocery: <br />
              <span className="text-accent underline decoration-accent/30">Freshness Found</span> <br />
              5 Miles Away.
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl font-light leading-relaxed">
              Experience the peak of seasonal flavor with produce harvested this morning and delivered to your doorstep in under an hour.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-full font-bold flex items-center justify-center gap-2 transition-all group">
                Start Your Cart
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full font-bold flex items-center justify-center gap-2 transition-all">
                <Play size={18} fill="currentColor" />
                Meet Our Farmers
              </button>
            </div>
          </motion.div>
        </div>
      </Container>
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-accent rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};
