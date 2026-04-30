import { motion } from "motion/react";
import { TESTIMONIALS } from "../../constants";
import { Quote } from "lucide-react";

export const Testimonials = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-yellow uppercase tracking-[0.2em] mb-4">Success Stories</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Our Hall of Fame</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-brand-surface p-8 rounded-[2.5rem] border border-white/5 relative"
            >
              <Quote size={40} className="text-brand-yellow/20 absolute top-6 right-8" />
              
              <div className="flex items-center gap-4 mb-6">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-2xl object-cover" />
                <div>
                  <h4 className="font-bold text-lg">{t.name}</h4>
                  <p className="text-brand-yellow text-sm font-bold uppercase tracking-wider">{t.rank}</p>
                </div>
              </div>
              
              <p className="text-gray-400 leading-relaxed italic">"{t.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
