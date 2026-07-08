import { motion } from 'framer-motion';
import { Star, GitFork, Activity } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';

const GithubSection = () => {
  return (
    <section id="github" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-poppins mb-4">
            Open Source <span className="gradient-text">Contributions</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* GitHub Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 flex flex-col gap-6"
          >
            <div className="glass-card p-6 flex-grow flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Github size={40} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">@roveenas</h3>
              <p className="text-[var(--text-secondary)] text-sm mb-6">Building the future with code.</p>
              
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="bg-[var(--bg-color)] p-4 rounded-xl text-center shadow-inner border border-[var(--card-border)]">
                  <p className="text-2xl font-bold text-[var(--text-primary)]">30+</p>
                  <p className="text-xs text-[var(--text-secondary)]">Repositories</p>
                </div>
                <div className="bg-[var(--bg-color)] p-4 rounded-xl text-center shadow-inner border border-[var(--card-border)]">
                  <p className="text-2xl font-bold text-[var(--text-primary)]">500+</p>
                  <p className="text-xs text-[var(--text-secondary)]">Contributions</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* GitHub Graph & Pinned */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Contribution Graph Placeholder */}
            <div className="glass-card p-6">
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <Activity size={18} className="text-accent" />
                Contribution Graph
              </h4>
              <div className="w-full bg-[var(--bg-color)] rounded-xl border border-[var(--card-border)] p-4 flex flex-col items-center justify-center h-48 opacity-80 overflow-hidden relative">
                {/* Simulated Graph Using Grid */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-[var(--text-secondary)] font-medium z-10 bg-[var(--bg-color)]/80 px-4 py-2 rounded-lg backdrop-blur-sm">
                    GitHub Contribution Graph
                  </p>
                </div>
                <div className="flex gap-1 w-full justify-between opacity-30">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      {Array.from({ length: 7 }).map((_, j) => (
                        <div 
                          key={`${i}-${j}`} 
                          className={`w-3 h-3 rounded-sm ${Math.random() > 0.6 ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700'}`}
                        ></div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pinned Repos */}
            <div className="grid sm:grid-cols-2 gap-6">
              {[1, 2].map((idx) => (
                <div key={idx} className="glass-card p-5 hover:border-primary/50 transition-colors">
                  <h4 className="font-semibold text-lg mb-2 flex items-center gap-2 text-[var(--text-primary)]">
                    <Github size={18} />
                    Project-Name-{idx}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] mb-4 h-10 overflow-hidden">
                    An awesome open source project demonstrating modern full stack capabilities.
                  </p>
                  <div className="flex justify-between items-center text-xs text-[var(--text-secondary)]">
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1"><Star size={14} /> 12</span>
                      <span className="flex items-center gap-1"><GitFork size={14} /> 4</span>
                    </div>
                    <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default GithubSection;
