import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../data/profile';

export const Projects = () => {
  // Default to the first project to avoid empty states
  const [activeProject, setActiveProject] = useState<string>(profile.projects[0].id);

  const activeData = profile.projects.find(p => p.id === activeProject) || profile.projects[0];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-bg-primary min-h-[90vh] flex flex-col justify-center">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight border-l-4 border-[var(--color-bmw-red)] pl-4"
          >
            SELECTED WORK
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Project List */}
          <div className="lg:col-span-5 flex flex-col border-t border-light-grey">
            {profile.projects.map((project) => {
              const isActive = activeProject === project.id;
              
              return (
                <div 
                  key={project.id}
                  className={`py-8 border-b border-light-grey cursor-pointer transition-all duration-300 group ${isActive ? 'pl-4 border-l-4 border-l-[var(--color-bmw-dark-blue)] bg-black/5' : 'hover:bg-black/5'}`}
                  onClick={() => setActiveProject(project.id)}
                  onMouseEnter={() => setActiveProject(project.id)}
                >
                  <div className="flex items-center gap-6">
                    <span className={`text-xl font-bold transition-colors ${isActive ? 'text-[var(--color-bmw-light-blue)]' : 'text-text-primary/30'}`}>
                      {project.id}
                    </span>
                    <div>
                      <h3 className={`text-3xl font-black uppercase tracking-tighter transition-all duration-300 ${isActive ? 'text-[var(--color-bmw-dark-blue)] translate-x-2' : ''}`}>
                        {project.title}
                      </h3>
                      <p className="text-sm font-bold tracking-widest text-text-primary/50 mt-1">
                        {project.category}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Project Preview Drawer/Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-white bmw-container-border rounded-xl p-8 flex flex-col h-full"
              >
                {/* Visual Preview Image */}
                <div className="w-full aspect-video bg-light-grey rounded-lg mb-8 overflow-hidden shadow-inner border border-black/5">
                  <img 
                    src={activeData.id === '01' ? '/mediscan.png' : '/raksha.jpeg'} 
                    alt={`${activeData.title} Preview`}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      // Fallback if image isn't placed yet
                      (e.target as HTMLImageElement).style.display = 'none';
                      (e.target as HTMLImageElement).parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-light-grey"><p class="text-text-primary/40 font-bold uppercase tracking-widest text-xl">Place ${activeData.id === '01' ? 'mediscan.png' : 'raksha.jpeg'} in public folder</p></div>`;
                    }}
                  />
                </div>

                {/* Project Details */}
                <div className="flex flex-col flex-grow">
                  <p className="text-lg text-text-primary/80 leading-relaxed mb-8 font-medium">
                    {activeData.description}
                  </p>

                  <div className="grid grid-cols-2 gap-6 mb-auto">
                    <div>
                      <h5 className="text-xs font-bold tracking-widest uppercase mb-3 text-[var(--color-bmw-red)]">FEATURES</h5>
                      <ul className="space-y-1.5">
                        {activeData.features.map(feature => (
                          <li key={feature} className="text-sm font-bold text-text-primary/90 flex items-start gap-2">
                            <span className="text-[var(--color-bmw-light-blue)]">•</span> {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-xs font-bold tracking-widest uppercase mb-3 text-[var(--color-bmw-red)]">TECHNOLOGIES</h5>
                      <ul className="space-y-1.5">
                        {activeData.technologies.map(tech => (
                          <li key={tech} className="text-sm font-bold text-text-primary/90">{tech}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {activeData.disclaimer && (
                    <div className="p-3 mt-8 bg-[var(--color-bmw-red)]/10 border-l-4 border-[var(--color-bmw-red)] rounded-r-md">
                      <p className="text-xs text-[var(--color-bmw-dark-blue)] font-bold">
                        {activeData.disclaimer}
                      </p>
                    </div>
                  )}

                  <div className="mt-8 pt-6 border-t border-light-grey">
                    <a href={activeData.link} className="inline-flex items-center gap-2 text-sm font-black tracking-widest uppercase text-[var(--color-bmw-dark-blue)] hover:text-[var(--color-bmw-red)] transition-colors w-fit group/btn">
                      VIEW PROJECT
                      <span className="transform transition-transform group-hover/btn:translate-x-1">→</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
