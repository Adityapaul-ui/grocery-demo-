import { Truck, Map, ShieldCheck, Zap } from 'lucide-react';
import { Container } from './Layout';
import { motion } from 'motion/react';

const TrustItem = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="flex items-center gap-4 group">
    <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-all duration-300">
      <Icon size={24} />
    </div>
    <div>
      <h4 className="font-bold text-sm text-primary">{title}</h4>
      <p className="text-xs text-secondary">{desc}</p>
    </div>
  </div>
);

export const TrustBar = () => {
  return (
    <div className="bg-white border-b border-surface-container py-8 relative z-30 -mt-8 mx-4 rounded-2xl shadow-xl shadow-primary/5">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <TrustItem 
            icon={Truck} 
            title="60-Min Delivery" 
            desc="AI-optimized routing for speed." 
          />
          <TrustItem 
            icon={Map} 
            title="Locally Sourced" 
            desc="Everything from within 50 miles." 
          />
          <TrustItem 
            icon={ShieldCheck} 
            title="Organic Standards" 
            desc="Beyond USDA certification levels." 
          />
          <TrustItem 
            icon={Zap} 
            title="Real-time Sync" 
            desc="Inventory matches local POS exactly." 
          />
        </div>
      </Container>
    </div>
  );
};
