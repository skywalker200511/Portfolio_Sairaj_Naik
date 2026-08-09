import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';

const categories = [
  { title: "LANGUAGES", key: "languages" },
  { title: "DEVELOPMENT", key: "development" },
  { title: "DATABASE & BACKEND", key: "database" },
  { title: "DEPLOYMENT", key: "deployment" },
  { title: "TOOLS", key: "tools" }
] as const;

export const Technologies = () => {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const getTechDetails = (tech: string) => {
    switch(tech) {
      case 'React': return 'Frontend library for building user interfaces with component-based architecture.';
      case 'Python': return 'Versatile language used for backend logic, scripting, and automation.';
      case 'Supabase': return 'Open source Firebase alternative providing Postgres database and authentication.';
      case 'Firebase': return 'Comprehensive app development platform by Google.';
      default: return '';
    }
  };

  return (
    <section id="technologies" className="py-20 px-6 md:px-12 bg-bg-primary text-text-primary overflow-hidden relative">
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-16 tracking-tight border-l-4 border-[var(--color-bmw-dark-blue)] pl-4"
        >
          TECHNOLOGIES
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Tech List */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {categories.map((cat, i) => (
              <motion.div 
                key={cat.key}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group border-l-4 border-transparent hover:border-[var(--color-bmw-light-blue)] pl-6 py-2 transition-all duration-300 relative"
              >
                {/* Decorative horizontal line */}
                <div className="absolute top-1/2 left-0 w-4 h-[1px] bg-[var(--color-bmw-light-blue)] opacity-0 group-hover:opacity-100 transition-opacity -translate-x-full" />
                
                <h3 className="text-xs font-black tracking-widest uppercase mb-4 text-[var(--color-bmw-red)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-bmw-red)] hidden group-hover:block" />
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-4 items-center border-b border-light-grey pb-8 group-hover:border-[var(--color-bmw-dark-blue)] transition-colors">
                  {profile.skills[cat.key].map(tech => (
                    <div 
                      key={tech}
                      className="relative"
                      onMouseEnter={() => setHoveredTech(tech)}
                      onMouseLeave={() => setHoveredTech(null)}
                    >
                      <span className={`text-2xl md:text-3xl font-black transition-all duration-300 cursor-pointer ${
                        hoveredTech === tech 
                          ? 'text-[var(--color-bmw-red)] scale-110 inline-block bg-white px-2 py-1 rounded shadow-sm border border-light-grey z-10 relative' 
                          : hoveredTech 
                            ? 'text-text-primary/20 blur-[1px]' 
                            : 'text-[var(--color-bmw-dark-blue)] hover:text-[var(--color-bmw-light-blue)]'
                      }`}>
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dynamic Information Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-1/3 h-fit">
            <motion.div 
              animate={{ opacity: hoveredTech ? 1 : 0, y: hoveredTech ? 0 : 10 }}
              className="p-6 bg-off-white rounded-xl shadow-sm border border-light-grey min-h-[220px] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bmw-gradient-bg" />
              {hoveredTech && (
                <>
                  <h4 className="text-2xl font-black text-[var(--color-bmw-dark-blue)] mb-3 mt-2">{hoveredTech}</h4>
                  <p className="text-text-primary/70 text-base leading-relaxed font-medium">
                    {getTechDetails(hoveredTech) || `Core technology utilized in Sairaj's development workflow for building scalable software solutions.`}
                  </p>
                  
                  <div className="mt-6 flex gap-2">
                    <div className="h-1 flex-1 bg-light-grey rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="h-full w-1/3 bg-[var(--color-bmw-red)]"
                      />
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
