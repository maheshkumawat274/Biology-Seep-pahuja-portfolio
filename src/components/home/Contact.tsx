import { motion } from "motion/react";
import { Mail, MapPin, Send, Instagram, Youtube, Phone } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-brand-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-brand-yellow uppercase tracking-[0.2em] mb-4">Contact Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8">Let’s Resolve Your Doubts</h3>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed max-w-lg">
              Have questions about courses, schedules, or study materials? Our team is available 24/7 to help you start your journey.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow">
                  <Mail size={28} />
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase font-bold tracking-widest mb-1">Email Support</div>
                  <div className="text-xl font-bold">support@neetbiopro.com</div>
                </div>
              </div>
              <div className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow">
                  <Phone size={28} />
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase font-bold tracking-widest mb-1">WhatsApp/Call</div>
                  <div className="text-xl font-bold">+91 999 888 7777</div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              {[
                { icon: Instagram, href: "#", color: "hover:bg-pink-600" },
                { icon: Youtube, href: "#", color: "hover:bg-red-600" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className={`w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white transition-all ${social.color}`}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-black p-8 md:p-12 rounded-[3rem] border border-white/5"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-brand-surface border border-white/5 rounded-2xl p-4 focus:border-brand-yellow outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-brand-surface border border-white/5 rounded-2xl p-4 focus:border-brand-yellow outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                 <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Phone</label>
                <input 
                  type="tel" 
                  className="w-full bg-brand-surface border border-white/5 rounded-2xl p-4 focus:border-brand-yellow outline-none transition-colors"
                  placeholder="+91 00000 00000"
                />
              </div>
              <div>
                 <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-brand-surface border border-white/5 rounded-2xl p-4 focus:border-brand-yellow outline-none transition-colors resize-none"
                  placeholder="Tell us about your preparation goals..."
                />
              </div>
              
              <button className="w-full bg-brand-yellow text-brand-black py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:shadow-[0_10px_30px_rgba(250,204,21,0.2)] transition-shadow">
                Send Message
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
