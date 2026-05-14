import { Pickaxe, Timer, Smile, ArrowRight, BookOpen, Star, ChevronDown, ChevronUp, ShoppingCart } from 'lucide-react';
import { Container, Section } from './Layout';
import { motion, AnimatePresence } from 'motion/react';
import { RECIPES, REVIEWS, FAQ } from '../constants';
import React, { useState } from 'react';

// --- How It Works ---
const Step: React.FC<{ icon: any, title: string, desc: string, step: string }> = ({ icon: Icon, title, desc, step }) => (
  <div className="flex flex-col items-center text-center group">
    <div className="relative mb-8">
      <div className="w-24 h-24 rounded-[2rem] bg-white border-2 border-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-500 shadow-sm group-hover:shadow-xl">
        <Icon size={32} />
      </div>
      <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold shadow-lg">
        {step}
      </div>
    </div>
    <h3 className="text-xl font-bold text-primary mb-3">{title}</h3>
    <p className="text-secondary max-w-[240px] leading-relaxed">{desc}</p>
  </div>
);

export const HowItWorks = () => (
  <Section className="bg-surface relative overflow-hidden">
    <Container>
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-4xl font-heading font-extrabold text-primary mb-4">Farm to Table in 3 Simple Steps</h2>
        <p className="text-secondary">We've eliminated the middleman to bring you maximum freshness with minimum effort.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 items-start">
        <Step 
          icon={Pickaxe} 
          step="01"
          title="Pick" 
          desc="Choose from today's harvest of seasonal organic produce and artisanal goods." 
        />
        <Step 
          icon={Timer} 
          step="02"
          title="Slot" 
          desc="Select a 60-minute delivery window that fits your busy lifestyle perfectly." 
        />
        <Step 
          icon={Smile} 
          step="03"
          title="Enjoy" 
          desc="Receive your groceries at their peak freshness and start cooking healthy meals." 
        />
      </div>
    </Container>
    
    {/* Background dashed line for desktop */}
    <div className="hidden lg:block absolute top-[45%] left-1/4 right-1/4 h-px border-t-2 border-dashed border-primary/10 -z-0" />
  </Section>
);

// --- Recipe Hub ---
export const RecipeHub = () => (
  <Section id="recipes" className="bg-primary overflow-hidden">
    <Container>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div className="max-w-xl">
          <h2 className="text-4xl font-heading font-extrabold text-white mb-4">Recipe Hub</h2>
          <p className="text-white/70">Shop the ingredients for our community's favorite meals in a single click.</p>
        </div>
        <button className="flex items-center gap-2 text-accent font-bold hover:gap-4 transition-all">
          View All Recipes <ArrowRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {RECIPES.map(recipe => (
          <motion.div 
            key={recipe.id}
            whileHover={{ y: -10 }}
            className="group relative h-[400px] rounded-[2.5rem] overflow-hidden"
          >
            <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent p-10 flex flex-col justify-end">
              <div className="flex gap-4 mb-4">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] text-white font-bold uppercase tracking-widest">{recipe.duration}</span>
                <span className="px-3 py-1 bg-accent rounded-full text-[10px] text-white font-bold uppercase tracking-widest">{recipe.difficulty}</span>
              </div>
              <h3 className="text-3xl font-heading font-bold text-white mb-6 leading-tight max-w-sm">{recipe.title}</h3>
              <div className="flex gap-3">
                <button className="flex-1 py-3 bg-white text-primary rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-accent hover:text-white transition-all">
                  <ShoppingCart size={18} />
                  Add All Ingredients
                </button>
                <button className="p-3 bg-white/10 backdrop-blur-md text-white rounded-xl hover:bg-white/20 transition-all">
                  <BookOpen size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Container>
  </Section>
);

// --- Testimonials ---
export const Testimonials = () => (
  <Section className="bg-surface overflow-hidden">
    <Container>
      <div className="text-center mb-16">
        <h2 className="text-4xl font-heading font-extrabold text-primary mb-4">From Your Neighbors</h2>
        <div className="flex justify-center gap-1 text-accent">
          {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {REVIEWS.map(review => (
          <div key={review.id} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-surface-container relative">
            <p className="text-xl text-primary leading-relaxed italic mb-8">"{review.comment}"</p>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent text-xl">
                {review.userName[0]}
              </div>
              <div>
                <h4 className="font-bold text-primary">{review.userName}</h4>
                <p className="text-sm text-secondary tracking-wide uppercase">{review.location}</p>
              </div>
            </div>
            <div className="absolute top-8 right-8 text-surface-container-highest">
               <svg width="40" height="30" viewBox="0 0 40 30" fill="currentColor">
                 <path d="M12.5 0C5.6 0 0 5.6 0 12.5V30H15V12.5H7.5C7.5 9.7 9.7 7.5 12.5 7.5V0ZM37.5 0C30.6 0 25 5.6 25 12.5V30H40V12.5H32.5C32.5 9.7 34.7 7.5 37.5 7.5V0Z" />
               </svg>
            </div>
          </div>
        ))}
      </div>
    </Container>
  </Section>
);

// --- FAQ ---
const FAQItem: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-surface-container overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-accent' : 'text-primary'}`}>{question}</span>
        {isOpen ? <ChevronUp size={20} className="text-accent" /> : <ChevronDown size={20} className="text-primary/40 group-hover:text-primary" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-secondary leading-relaxed max-w-2xl">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQSection = () => (
  <Section id="faq" className="bg-white">
    <Container>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
           <h2 className="text-4xl font-heading font-extrabold text-primary mb-6">Common Questions</h2>
           <p className="text-lg text-secondary mb-10">Everything you need to know about our local grocery model and logistics.</p>
           <button className="px-8 py-4 bg-primary text-white rounded-full font-bold hover:bg-accent transition-all shadow-lg shadow-primary/10">
              Get in Touch
           </button>
        </div>
        <div>
           {FAQ.map((item, i) => <FAQItem key={i} {...item} />)}
        </div>
      </div>
    </Container>
  </Section>
);
