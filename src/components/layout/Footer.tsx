import { NAV_LINKS } from "../../constants";
import { Youtube, Instagram, Twitter, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-yellow rounded-lg flex items-center justify-center font-display font-bold text-brand-black">
                S
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-white">
                SEEP<span className="text-brand-yellow">Pahuja</span>Bio
              </span>
            </a>
            <p className="text-gray-500 max-w-sm mb-6 leading-relaxed">
              Empowering the next generation of doctors with top-tier Biology education and NCERT-centric methodology.
            </p>
            <div className="flex gap-4">
              {[Instagram, Youtube, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-brand-yellow hover:border-brand-yellow transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-500 hover:text-brand-yellow transition-colors text-sm font-medium">
                    {link.label}
                  </a>
                </li>
              ))}
              <li><a href="#" className="text-gray-500 hover:text-brand-yellow transition-colors text-sm font-medium">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-sm">Our Presence</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-medium">
              <li>Kota, Rajasthan</li>
              <li>Delhi NCR</li>
              <li>Patna, Bihar</li>
              <li>Lucknow, UP</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-600 font-bold uppercase tracking-widest">
          <div>© 2026 NEET Biology Academy | All Rights Reserved</div>
          <div className="flex items-center gap-2">
            MADE WITH <Heart size={14} className="text-brand-yellow" /> FOR ASPIRANTS
          </div>
        </div>
      </div>
    </footer>
  );
};
