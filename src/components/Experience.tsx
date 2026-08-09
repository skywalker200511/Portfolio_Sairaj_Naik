import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../data/profile';

export const Experience = () => {
  const [isHovered, setIsHovered] = useState(false);
  const exp = profile.experience[0]; 

  return (
    <section id="experience" className="py-20 px-6 md:px-12 bg-bg-primary">
      <div className="container mx-auto max-w-6xl">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-12 tracking-tight"
        >
          EXPERIENCE
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-y border-text-primary/10 cursor-pointer overflow-hidden relative group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Subtle hover gradient behind */}
          <div className="absolute inset-0 bg-off-white transform -translate-y-full transition-transform duration-500 group-hover:translate-y-0 -z-10" />

          {/* Normal State */}
          <div className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter transition-colors duration-300 group-hover:text-[var(--color-bmw-dark-blue)]">
              {exp.company}
            </h3>
            <p className="text-xl md:text-2xl font-medium text-text-primary/60">
              {exp.role}
            </p>
          </div>

          {/* Drawer State */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                className="overflow-hidden"
              >
                <div className="pb-8 grid grid-cols-1 md:grid-cols-3 gap-12 border-t-2 border-[var(--color-bmw-light-blue)] pt-8 mt-2 bmw-container-border rounded-xl p-6 bg-white mb-6">
                  <div>
                    <h4 className="text-sm font-bold tracking-widest uppercase mb-4 text-[var(--color-bmw-red)]">ROLE</h4>
                    <p className="text-lg font-medium">{exp.role}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-bold tracking-widest uppercase mb-4 text-[var(--color-bmw-red)]">TECHNOLOGIES</h4>
                    <ul className="flex flex-wrap gap-2">
                      {exp.technologies.map(tech => (
                        <li key={tech} className="px-3 py-1 bg-text-primary/5 rounded-full text-sm font-bold text-text-primary">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold tracking-widest uppercase mb-4 text-[var(--color-bmw-red)]">EXPERIENCE</h4>
                    <ul className="space-y-2 text-text-primary/80 font-medium">
                      <li>• Project-based development</li>
                      <li>• Practical software development</li>
                      <li>• Application development workflows</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
