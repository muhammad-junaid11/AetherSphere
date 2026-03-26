import Button from './Button';
import natureImage from '../assets/nature.jpg';
import { Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={natureImage} 
          alt="Cloudy Landscape" 
          className="w-full h-full object-cover brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#E2E8F0]/40"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm mb-3 animate-bounce">
          <div className="bg-[#FFA500] p-1 rounded-full">
            <Sparkles size={12} className="text-white" />
          </div>
          <span className="text-sm font-semibold text-[#2D3E50]">AI Precision insights!</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl leading-tight">
          Redefining Connections, <br /> Unlocking Growth
        </h1>

        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
          From startups to enterprises, our platform adapts to your needs—effortlessly and intelligently
        </p>

        <div className="flex justify-center">
          <Button variant="primary">Start Your Journey</Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;