import { motion } from "motion/react";
import { CheckCircle2, GraduationCap, Clock, Award } from "lucide-react";

export const About = () => {
  const stats = [
    { icon: GraduationCap, label: "Experience", value: "8+ Years" },
    { icon: Award, label: "Selection", value: "2500+ Medical" },
    { icon: Clock, label: "Live Classes", value: "1000+ Hours" },
  ];

  return (
    <section id="about" className="py-24 bg-brand-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-brand-yellow/10 rounded-[2rem] blur-xl opacity-50 group-hover:opacity-100 transition-opacity" />
              <img
                src="/imgs/about.png"
                alt="About Educator"
                className="relative rounded-3xl border border-white/10 shadow-2xl w-full grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <h2 className="text-sm font-bold text-brand-yellow uppercase tracking-[0.2em] mb-4">Meet Your Mentor</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Meet Your Biology Mentor</h3>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              I am a dedicated NEET Biology educator helping students build strong conceptual clarity with a focus on NCERT. My teaching approach is simple, structured, and completely exam-oriented.
            </p>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              With years of experience in guiding NEET aspirants, I have helped thousands of students improve their scores and achieve top ranks. My goal is to make Biology easy, interesting, and scoring for every student.
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mb-10 text-center">
              {stats.map((stat, i) => (
                <div key={i} className="p-4 bg-brand-black/50 border border-white/5 rounded-2xl">
                  <stat.icon className="mx-auto mb-3 text-brand-yellow" size={24} />
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-xs text-gray-500 uppercase font-bold mt-1 tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            <ul className="space-y-4">
              {[
                "Ex-Aakash Faculty member",
                "Creator of 'Bio-Tricks' methodology",
                "Mentored Top 100 AIR Rankers",
                "Proven record in 2024 & 2025 NEET batches",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-brand-yellow" size={20} />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
