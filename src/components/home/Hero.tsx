import { motion } from "motion/react";
import { ArrowRight, Trophy, BookOpen, Users } from "lucide-react";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-yellow/5 -skew-x-12 transform origin-top translate-x-20 -z-10" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-yellow/10 rounded-full blur-[120px] -z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/20 px-4 py-2 rounded-full text-brand-yellow text-sm font-bold mb-6">
            <Trophy size={16} />
            India's Most Trusted Biology Educator
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
            Crack NEET Biology with <br />
            <span className="text-brand-yellow">Conceptual Clarity</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
            Trusted by 18,000+ students | NCERT-based preparation for guaranteed results.
            Master Biology with simplified concepts, most expected questions, and exam-oriented strategies.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#courses"
              className="bg-brand-yellow text-brand-black px-8 py-4 rounded-2xl font-bold flex items-center gap-2 group hover:scale-105 transition-all text-lg shadow-[0_10px_30px_rgba(250,204,21,0.2)]"
            >
              Start Learning
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#scholarship"
              className="bg-brand-surface border border-white/10 px-8 py-4 rounded-2xl font-bold hover:bg-white/5 transition-all text-lg"
            >
              Join Scholarship Test
            </a>
          </div>

          <div className="mt-12 flex gap-8 items-center border-t border-white/5 pt-8">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`}
                  alt="Student"
                  className="w-12 h-12 rounded-full border-4 border-brand-black"
                />
              ))}
            </div>
            <div>
              <div className="text-2xl font-bold">18K+</div>
              <div className="text-sm text-gray-500 uppercase tracking-widest font-semibold">Enrolled Students</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative py-3"
        >
          <div className="relative z-10 rounded-[3rem] overflow-hidden border-8 border-brand-surface shadow-2xl">
            <img
              src="/imgs/home.png"
              alt="Educator"
              className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          
          {/* Floating Cards */}
          <div className="absolute -left-6 sm:-left-12 top-7 md:top-1/4 glass p-2 sm:p-6 rounded-3xl z-20 shadow-xl animate-bounce-slow">
            <div className="flex items-center gap-4">
              <div className="bg-brand-yellow/20 p-3 rounded-2xl text-brand-yellow">
                <BookOpen size={20} />
              </div>
              <div>
                <div className="font-bold text-md sm:text-xl">500+</div>
                <div className="text-sm sm:text-xs text-gray-400 capitalize">Video Lectures</div>
              </div>
            </div>
          </div>

          <div className="absolute -right-5 sm:-right-8 bottom-10 sm:bottom-1/4 bg-brand-yellow p-3 sm:p-6 rounded-3xl z-20 shadow-xl transform rotate-3">
            <div className="flex items-center gap-4 text-brand-black">
              <Users size={20} />
              <div>
                <div className="font-bold text-md sm:text-xl">99.2%</div>
                <div className="text-sm sm:text-xs font-semibold opacity-70 capitalize">Success Rate</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
