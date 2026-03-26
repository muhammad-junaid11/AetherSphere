const Footer = () => {
  return (
    <footer className="bg-[#1A2B3C] text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-[#FFA500] rounded-lg"></div>
            <span className="font-bold text-2xl tracking-tight">AetherSphere</span>
          </div>
          <p className="text-gray-400 max-w-sm leading-relaxed">
            Building the next generation of administrative interfaces and 
            tourism management solutions with precision and style.
          </p>
        </div>
        <div>
          <h5 className="font-bold mb-6">Platform</h5>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-[#FFA500] transition">Solutions</a></li>
            <li><a href="#" className="hover:text-[#FFA500] transition">Dashboard Mix</a></li>
            <li><a href="#" className="hover:text-[#FFA500] transition">API Docs</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-6">Company</h5>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-[#FFA500] transition">About Us</a></li>
            <li><a href="#" className="hover:text-[#FFA500] transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[#FFA500] transition">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 flex justify-between items-center text-xs text-gray-500 uppercase tracking-widest">
        <p>© 2026 AetherSphere. All rights Reserved.</p>
        <div className="flex gap-6">
          <span>Twitter</span>
          <span>LinkedIn</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;