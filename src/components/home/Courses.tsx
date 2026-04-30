import { motion } from "motion/react";
import { COURSES } from "../../constants";
import { Check, Star, ShoppingCart } from "lucide-react";

export const Courses = () => {
  return (
    <section id="courses" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-yellow uppercase tracking-[0.2em] mb-4">Course Offerings</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Choose Your Path to Success</h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Scientifically designed programs ranging from comprehensive year-long courses to intensive crash courses for immediate NEET success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {COURSES.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-brand-surface border border-white/5 rounded-3xl overflow-hidden hover:border-brand-yellow/30 transition-colors group flex flex-col h-full"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-brand-yellow text-brand-black text-[10px] uppercase font-bold px-3 py-1 rounded-full shadow-lg">
                    {course.tag}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-1 text-brand-yellow mb-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} fill="currentColor" />
                  ))}
                  <span className="text-xs text-gray-500 ml-1 font-bold">(250+)</span>
                </div>
                <h4 className="text-xl font-bold mb-3 leading-tight group-hover:text-brand-yellow transition-colors">
                  {course.title}
                </h4>
                <p className="text-gray-400 text-sm mb-6 flex-grow">
                  {course.description}
                </p>
                
                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-2xl font-bold text-brand-yellow">{course.price}</div>
                    <div className="text-xs text-gray-500 line-through">₹19,999</div>
                  </div>
                  <button className="w-full bg-white/5 border border-white/10 hover:bg-brand-yellow hover:text-brand-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all">
                    <ShoppingCart size={18} />
                    Enroll Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
