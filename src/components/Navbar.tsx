import { ShoppingCart, User, Menu, Search, MapPin } from 'lucide-react';
import { Container } from './Layout';
import { useState, useEffect } from 'react';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <Container className="flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className={`text-2xl font-heading font-bold tracking-tighter ${scrolled ? 'text-primary' : 'text-white'}`}>
            Adis Grocery
          </a>
          
          <div className={`hidden md:flex items-center gap-6 text-sm font-medium ${scrolled ? 'text-primary/70' : 'text-white/80'}`}>
            <a href="#shop" className="hover:text-accent transition-colors">Shop</a>
            <a href="#farmers" className="hover:text-accent transition-colors">Farmers</a>
            <a href="#recipes" className="hover:text-accent transition-colors">Recipes</a>
            <a href="#faq" className="hover:text-accent transition-colors">Support</a>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-xs text-white backdrop-blur-sm">
            <MapPin size={14} className="text-accent" />
            <span>Delivering to <b>Central Hub</b></span>
          </div>
          
          <button className={`p-2 rounded-full transition-colors ${scrolled ? 'hover:bg-primary/5 text-primary' : 'hover:bg-white/10 text-white'}`}>
            <Search size={22} />
          </button>
          
          <button className={`p-2 rounded-full relative transition-colors ${scrolled ? 'hover:bg-primary/5 text-primary' : 'hover:bg-white/10 text-white'}`}>
            <ShoppingCart size={22} />
            <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-white text-[10px] font-bold flex items-center justify-center rounded-full">
              3
            </span>
          </button>
          
          <button className={`p-2 rounded-full transition-colors ${scrolled ? 'hover:bg-primary/5 text-primary' : 'hover:bg-white/10 text-white'}`}>
            <User size={22} />
          </button>
          
          <button className="md:hidden p-2 text-white">
            <Menu size={24} />
          </button>
        </div>
      </Container>
    </nav>
  );
};
