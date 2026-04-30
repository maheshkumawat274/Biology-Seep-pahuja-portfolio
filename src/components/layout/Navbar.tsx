import { motion } from "motion/react";
import { Menu, X, Youtube, Instagram, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { NAV_LINKS } from "../../constants";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-brand-black/80 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-yellow rounded-lg flex items-center justify-center font-display font-bold text-brand-black text-xl group-hover:scale-110 transition-transform">
            S
          </div>
          <span className="text-xl font-display font-bold tracking-tight">
            Seep<span className="text-brand-yellow">Pahuja</span>Bio
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-brand-yellow transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/910000000000"
            className="flex items-center gap-2 bg-brand-yellow text-brand-black px-5 py-2 rounded-full text-sm font-bold hover:shadow-[0_0_20px_rgba(250,204,21,0.3)] transition-all"
          >
            <Phone size={16} />
            Join WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-brand-surface border-b border-white/10 p-6 md:hidden flex flex-col gap-4 shadow-2xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-lg font-medium text-gray-300 hover:text-brand-yellow"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/910000000000"
            className="bg-brand-yellow text-brand-black w-full text-center py-3 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <Phone size={18} />
            Join Community
          </a>
        </motion.div>
      )}
    </nav>
  );
};
