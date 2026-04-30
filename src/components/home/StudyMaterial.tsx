import { motion } from "motion/react";
import { STUDY_MATERIALS } from "../../constants";
import { Download, FileText, ArrowDownToLine, CheckCircle2 } from "lucide-react";

export const StudyMaterial = () => {
  return (
    <section id="study-material" className="py-24 bg-brand-surface/20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-bold text-brand-yellow uppercase tracking-[0.2em] mb-4">Free Resources</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8">Free Study Material</h3>
          <p className="text-lg text-gray-400 mb-8 max-w-lg">
            Download high-quality notes, important questions, and revision PDFs based on NCERT. Fill the form to unlock instant access.
          </p>
          
          <div className="space-y-4 mb-8">
            {["Most Important Questions", "Chapter-wise Notes", "Quick Revision Sheets"].map((point, i) => (
              <div key={i} className="flex items-center gap-3 text-gray-300">
                <div className="bg-brand-yellow/10 p-1 rounded-full">
                  <CheckCircle2 size={16} className="text-brand-yellow" />
                </div>
                <span className="font-medium">{point}</span>
              </div>
            ))}
          </div>
          
          <div className="space-y-4">
            {STUDY_MATERIALS.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-5 bg-brand-surface border border-white/5 rounded-2xl group hover:border-brand-yellow/20 transition-all">
                <div className="flex items-center gap-4">
                  <div className="bg-brand-yellow/10 p-3 rounded-xl text-brand-yellow">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-xs text-gray-500 uppercase font-bold">{item.type} • {item.size}</p>
                  </div>
                </div>
                <button className="text-gray-500 hover:text-brand-yellow transition-colors p-2">
                  <Download size={24} />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-brand-surface p-10 rounded-[3rem] border border-white/10 shadow-2xl relative"
        >
          <div className="absolute -top-6 -right-6 bg-brand-yellow text-brand-black px-6 py-3 rounded-2xl font-bold text-sm transform rotate-6 shadow-xl">
             New Updates Added!
          </div>
          
          <h4 className="text-2xl font-bold mb-2">Get Instant Access</h4>
          <p className="text-gray-400 mb-8">Fill the form below to receive free study materials directly on your email.</p>
          
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Full Name</label>
              <input 
                type="text" 
                className="w-full bg-brand-black border border-white/10 rounded-2xl p-4 focus:border-brand-yellow outline-none transition-colors"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-brand-black border border-white/10 rounded-2xl p-4 focus:border-brand-yellow outline-none transition-colors"
                placeholder="you@aspirant.com"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Phone Number</label>
              <input 
                type="tel" 
                className="w-full bg-brand-black border border-white/10 rounded-2xl p-4 focus:border-brand-yellow outline-none transition-colors"
                placeholder="+91 00000 00000"
              />
            </div>
            
            <button className="w-full bg-brand-yellow text-brand-black py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:shadow-[0_10px_30px_rgba(250,204,21,0.2)] transition-shadow">
              <ArrowDownToLine size={22} />
              Unlock Materials
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
