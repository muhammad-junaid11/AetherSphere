import { ArrowUpRight } from 'lucide-react';

const Button = ({ children, variant = 'primary' }) => {
  const baseStyles = "flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105";
  const variants = {
    primary: "bg-gradient-to-r from-[#FFB84D] to-[#FFA500] text-white shadow-lg",
    secondary: "bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]}`}>
      {children}
      <ArrowUpRight size={18} />
    </button>
  );
};

export default Button;