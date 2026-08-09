import { motion } from 'framer-motion';
import { profile } from '../data/profile';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-bg-primary text-text-primary relative overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="mb-16 md:mb-32 max-w-4xl border-l-8 border-solid bmw-gradient-border pl-6">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-[7vw] font-black leading-[0.85] tracking-tighter mb-6 text-[var(--color-bmw-dark-blue)]"
          >
            LET'S BUILD<br/>SOMETHING.
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-text-primary/70 font-bold"
          >
            Have an idea, project, internship opportunity, or simply want to connect?
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          <div>
            <h3 className="text-3xl font-black tracking-tight mb-2 uppercase">{profile.name}</h3>
            
            <div className="flex items-center gap-2 text-text-primary/60 mb-6 font-bold">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-bmw-red)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--color-bmw-red)]"></span>
              </span>
              <span className="font-bold tracking-wide">{profile.location}</span>
            </div>

            <a 
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-4 text-2xl md:text-3xl font-black hover:text-[var(--color-bmw-light-blue)] transition-colors"
            >
              {profile.email}
              <span className="transform transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 opacity-0 group-hover:opacity-100 text-[var(--color-bmw-red)]">
                ↗
              </span>
            </a>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            <a 
              href={profile.links.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg font-black tracking-widest uppercase hover:text-[var(--color-bmw-light-blue)] transition-colors flex items-center gap-2 group"
            >
              GitHub
              <span className="transform transition-transform group-hover:translate-x-1 text-[var(--color-bmw-red)]">→</span>
            </a>
            
            <a 
              href={profile.links.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg font-black tracking-widest uppercase hover:text-[var(--color-bmw-light-blue)] transition-colors flex items-center gap-2 group"
            >
              LinkedIn
              <span className="transform transition-transform group-hover:translate-x-1 text-[var(--color-bmw-red)]">→</span>
            </a>
          </div>
        </div>

      </div>

      {/* Abstract Background Elements - optimized for performance */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[var(--color-bmw-light-blue)]/5 rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-[var(--color-bmw-red)]/5 rounded-full pointer-events-none transform -translate-x-1/3 translate-y-1/3" />
    </section>
  );
};
