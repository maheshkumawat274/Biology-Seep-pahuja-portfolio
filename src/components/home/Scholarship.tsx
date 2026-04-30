import { motion } from "motion/react";
import { Sparkles, Trophy, BookOpenCheck, ArrowRight } from "lucide-react";

export const Scholarship = () => {
  return (
    <section id="scholarship" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-brand-yellow to-yellow-600 rounded-[3rem] p-8 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
          {/* Abstract background */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 L100 0 L100 100 Z" fill="white" />
            </svg>
          </div>
          
          <div className="relative z-10 flex-1 text-brand-black">
            <div className="inline-flex items-center gap-2 bg-brand-black/10 px-4 py-2 rounded-full font-bold text-sm mb-6 uppercase tracking-widest">
              <Sparkles size={16} />
              Scholarship Program
            </div>
            <h3 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              NEET Scholarship Test
            </h3>
            <p className="text-xl font-medium opacity-90 mb-10 max-w-xl">
              Attempt our scholarship test and get up to 90% discount on premium courses.
            </p>
            
            <div className="flex flex-wrap gap-8 mb-10">
              <div className="flex items-center gap-3">
                <div className="bg-brand-black/10 p-3 rounded-2xl">
                  <Trophy size={24} />
                </div>
                <div>
                  <div className="font-bold">Affordable learning</div>
                  <div className="text-sm font-semibold opacity-70 italic uppercase">Rank-based rewards</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-black/10 p-3 rounded-2xl">
                  <BookOpenCheck size={24} />
                </div>
                <div>
                  <div className="font-bold">Premium Content</div>
                  <div className="text-sm font-semibold opacity-70 italic uppercase">Access granted</div>
                </div>
              </div>
            </div>
            
            <button className="bg-brand-black text-brand-yellow px-10 py-5 rounded-2xl font-bold text-xl flex items-center gap-3 hover:scale-105 transition-transform shadow-2xl">
              Attempt Free Test
              <ArrowRight size={24} />
            </button>
          </div>

          <div className="relative z-10 hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-black/20 rounded-full blur-2xl animate-pulse" />
              <img 
                src="https://picsum.photos/seed/sch/500/500" 
                alt="Scholarship" 
                className="w-80 h-80 rounded-[3rem] object-cover border-8 border-white/20 shadow-2xl transform -rotate-6"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
