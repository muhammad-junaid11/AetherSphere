import { LayoutDashboard, ShieldCheck, Zap, BarChart3, Users, Globe } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="group p-8 bg-white border border-gray-100 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
    <div className="w-14 h-14 bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="text-[#FFA500]" size={28} />
    </div>
    <h3 className="text-xl font-bold text-[#1A2B3C] mb-3">{title}</h3>
    <p className="text-gray-500 leading-relaxed">
      {description}
    </p>
  </div>
);

const Features = () => {
  const features = [
    {
      icon: LayoutDashboard,
      title: "Custom Dashboards",
      description: "Tailor your administrative views with modular components built for high-performance tourism and resort management."
    },
    {
      icon: Zap,
      title: "Real-time Insights",
      description: "Harness the power of AI to get instant updates on user growth and platform performance metrics."
    },
    {
      icon: ShieldCheck,
      title: "Enterprise Security",
      description: "Bank-grade encryption ensures your data remains private and protected across every connection point."
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Visualize complex data patterns with integrated chart systems designed for clarity and precision."
    },
    {
      icon: Users,
      title: "Client Collaboration",
      description: "Seamlessly bridge the gap between your development team and client requirements with integrated tools."
    },
    {
      icon: Globe,
      title: "Global Scalability",
      description: "Deploy your web applications with a structure ready to handle enterprise-level traffic worldwide."
    }
  ];

  return (
    <section className="py-24 bg-[#FAFAFA] px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-[#FFA500] font-bold tracking-widest uppercase text-sm mb-4">Core Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-[#1A2B3C] mb-6">
            Everything you need to <br className="hidden md:block" /> scale your digital presence
          </h3>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Our platform provides the foundational blocks for modern web applications, 
            blending aesthetic UI with robust technical performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;