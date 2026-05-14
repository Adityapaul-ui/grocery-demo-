import { motion } from 'motion/react';
import { Container, Section } from './Layout';
import { FARMERS } from '../constants';
import { ArrowRight, MapPin } from 'lucide-react';

export const FarmerSection = () => {
  return (
    <Section id="farmers" className="bg-surface overflow-hidden">
      <Container>
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="relative z-10 w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src={FARMERS[0].image} 
                alt={FARMERS[0].name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                <div className="flex items-center gap-2 text-accent mb-2">
                  <MapPin size={16} />
                  <span className="text-sm font-bold uppercase tracking-widest">{FARMERS[0].distance} Miles Away</span>
                </div>
                <h3 className="text-3xl font-heading font-bold">{FARMERS[0].name}</h3>
                <p className="text-white/80">{FARMERS[0].farmName}</p>
              </div>
            </div>
            
            {/* Organic shape accent */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-0" />
          </motion.div>

          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h4 className="text-accent font-bold uppercase tracking-[0.2em] text-sm mb-4">The Faces Behind The Food</h4>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6 leading-tight">
                Rooted in our Community.
              </h2>
              <p className="text-lg text-secondary leading-relaxed mb-8">
                {FARMERS[0].bio}
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-10">
                <div className="border-l-2 border-primary/10 pl-6">
                  <span className="block text-3xl font-bold text-primary mb-1">100%</span>
                  <span className="text-sm text-secondary uppercase tracking-wider">Traceable</span>
                </div>
                <div className="border-l-2 border-primary/10 pl-6">
                  <span className="block text-3xl font-bold text-primary mb-1">0</span>
                  <span className="text-sm text-secondary uppercase tracking-wider">Pesticides</span>
                </div>
              </div>

              <button className="px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full font-bold flex items-center gap-2 transition-all group">
                Explore All Producers
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
};
