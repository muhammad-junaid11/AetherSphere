import { ChevronDown } from 'lucide-react';
import Button from './Button';

const Navbar = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50">
      <div className="bg-[#B0BCC3]/60 backdrop-blur-xl border border-white/30 rounded-full px-8 py-3 flex items-center justify-between shadow-2xl">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FFA500] rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-full"></div>
          </div>
          <span className="font-bold text-[#2D3E50] text-lg tracking-tight">AetherSphere</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-[#2D3E50] font-medium">
          <a href="#" className="hover:text-black transition">Product</a>
          <a href="#" className="flex items-center gap-1 hover:text-black transition">
            Learn <ChevronDown size={16} />
          </a>
          <a href="#" className="hover:text-black transition">Support</a>
          <a href="#" className="hover:text-black transition">Use Cases</a>
        </div>

        {/* Action */}
        <Button variant="primary">Get Started</Button>
      </div>
    </nav>
  );
};

export default Navbar;