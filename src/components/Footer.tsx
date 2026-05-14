import { Instagram, Twitter, Facebook, ArrowRight, Mail } from 'lucide-react';
import { Container } from './Layout';

export const Footer = () => {
  return (
    <footer className="bg-surface py-20 border-t border-surface-container">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <a href="#" className="text-2xl font-heading font-bold text-primary mb-6 block tracking-tighter">
              Adis Grocery
            </a>
            <p className="text-secondary leading-relaxed mb-8 max-w-xs">
              Bringing the local farmers market experience directly to your doorstep. Transparent, sustainable, and always fresh.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-surface-container-highest flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-primary uppercase tracking-widest text-xs mb-6 px-1">Shop</h4>
            <ul className="space-y-4 text-secondary text-sm">
              <li><a href="#" className="hover:text-accent transition-colors">Seasonal Produce</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Artisanal Bakery</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Local Dairy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Pantry Staples</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-primary uppercase tracking-widest text-xs mb-6 px-1">Community</h4>
            <ul className="space-y-4 text-secondary text-sm">
              <li><a href="#" className="hover:text-accent transition-colors">Meet the Farmers</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Our Sustainability</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Recipe Archive</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Neighbor Stories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-primary uppercase tracking-widest text-xs mb-6 px-1 italic">The Weekly Freshness</h4>
            <p className="text-sm text-secondary mb-6">Get seasonal alerts and exclusive farmer spotlights delivered to your inbox.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="email@example.com"
                className="w-full bg-white border border-surface-container rounded-full px-6 py-4 text-sm focus:outline-none focus:border-accent transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-primary text-white rounded-full hover:bg-accent transition-all flex items-center justify-center">
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-surface-container flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase font-bold tracking-widest text-secondary/60">
          <p>© 2024 Adis Grocery. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Delivery Zones</a>
          </div>
        </div>
      </Container>
    </footer>
  );
};
