/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { FarmerSection } from './components/FarmerSection';
import { SmartShop } from './components/SmartShop';
import { HowItWorks, RecipeHub, Testimonials, FAQSection } from './components/Sections';
import { Footer } from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, List } from 'lucide-react';

export default function App() {
  const [aisleView, setAisleView] = useState(false);

  return (
    <div className="relative min-h-screen bg-surface">
      <Navbar />
      
      <main>
        <Hero />
        <TrustBar />
        
        {/* Farmer Section */}
        <FarmerSection />
        
        {/* Unique Feature: Aisle View Toggle */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-primary/90 backdrop-blur-xl border border-white/20 p-2 rounded-2xl shadow-2xl flex items-center gap-2">
          <button 
            onClick={() => setAisleView(false)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${!aisleView ? 'bg-accent text-white shadow-lg' : 'text-white/60 hover:text-white'}`}
          >
            <LayoutGrid size={18} />
            Smart Grid
          </button>
          <button 
            onClick={() => setAisleView(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${aisleView ? 'bg-accent text-white shadow-lg' : 'text-white/60 hover:text-white'}`}
          >
            <List size={18} />
            Aisle View
          </button>
        </div>

        <div className={`transition-all duration-700 ${aisleView ? 'grayscale-0' : ''}`}>
          <SmartShop />
        </div>

        <HowItWorks />
        <RecipeHub />
        <Testimonials />
        <FAQSection />
      </main>

      <Footer />

      {/* Aisle View Visual Overlay (if active) */}
      <AnimatePresence>
        {aisleView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 pointer-events-none border-[20px] border-accent/20"
          >
            <div className="absolute top-10 right-10 flex gap-4 pointer-events-auto">
               <div className="bg-white px-6 py-3 rounded-2xl shadow-xl border border-surface-container flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">Live POS Sync: Active</span>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
