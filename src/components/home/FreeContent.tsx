import { motion } from "motion/react";
import { VIDEOS } from "../../constants";
import { PlayCircle, Eye, ChevronRight } from "lucide-react";

export const FreeContent = () => {
  return (
    <section className="py-24 bg-brand-surface/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-brand-yellow uppercase tracking-[0.2em] mb-4">Learn for Free</h2>
            <h3 className="text-4xl font-bold mb-4">Learn for Free</h3>
            <p className="text-gray-400">
              Access free Biology lectures, important topics, and last-minute revision videos. Stay updated with the most expected questions for NEET 2026.
            </p>
          </div>
          <a href="#" className="flex items-center gap-2 text-brand-yellow font-bold group pb-2">
            View All Lectures
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {VIDEOS.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video rounded-3xl overflow-hidden mb-4 border border-white/5">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle size={64} className="text-brand-yellow" />
                </div>
                <div className="absolute bottom-4 right-4 bg-brand-black/80 px-2 py-1 rounded text-[10px] font-bold">
                  15:42
                </div>
              </div>
              
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-bold text-lg mb-2 group-hover:text-brand-yellow transition-colors">{video.title}</h4>
                  <div className="flex items-center gap-4 text-gray-500 text-sm">
                    <span className="bg-white/5 px-2 py-0.5 rounded text-xs font-bold uppercase">{video.topic}</span>
                    <span className="flex items-center gap-1">
                      <Eye size={14} />
                      {video.views}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
