import { Check } from 'lucide-react';
import Button from './Button';

const PricingCard = ({ title, price, features, featured = false }) => (
  <div className={`p-8 rounded-[40px] border transition-all duration-500 flex flex-col ${
    featured 
    ? 'bg-[#1A2B3C] border-[#FFA500] scale-105 shadow-2xl relative' 
    : 'bg-white border-gray-100 shadow-lg hover:border-[#FFA500]/30'
  }`}>
    {featured && (
      <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFA500] text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
        Most Popular
      </span>
    )}
    <h4 className={`text-xl font-bold mb-2 ${featured ? 'text-white' : 'text-[#1A2B3C]'}`}>{title}</h4>
    <div className="flex items-baseline gap-1 mb-8">
      <span className={`text-4xl font-bold ${featured ? 'text-white' : 'text-[#1A2B3C]'}`}>${price}</span>
      <span className={featured ? 'text-gray-400' : 'text-gray-500'}>/month</span>
    </div>
    <ul className="space-y-4 mb-10 flex-grow">
      {features.map((f, i) => (
        <li key={i} className={`flex items-center gap-3 text-sm ${featured ? 'text-gray-300' : 'text-gray-600'}`}>
          <Check size={18} className="text-[#FFA500]" />
          {f}
        </li>
      ))}
    </ul>
    <Button variant={featured ? 'primary' : 'secondary'}>
      {featured ? 'Get Started Pro' : 'Start Free Trial'}
    </Button>
  </div>
);

const Pricing = () => {
  return (
    <section className="py-24 bg-[#F8FAFC] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A2B3C] mb-4">Transparent Pricing</h2>
          <p className="text-gray-500">Choose the plan that fits your growth stage.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <PricingCard 
            title="Starter" 
            price="0" 
            features={["Up to 3 Projects", "Basic Analytics", "Community Support", "1GB Storage"]} 
          />
          <PricingCard 
            featured={true} 
            title="Professional" 
            price="49" 
            features={["Unlimited Projects", "AI Insights", "Priority Support", "Advanced Recharts", "Custom Branding"]} 
          />
          <PricingCard 
            title="Enterprise" 
            price="199" 
            features={["Dedicated Server", "Custom API Integration", "24/7 Phone Support", "Unlimited Storage", "SLA Guarantee"]} 
          />
        </div>
      </div>
    </section>
  );
};

export default Pricing;