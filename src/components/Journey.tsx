import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile } from '../data/profile';

export const Journey = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="py-20 px-6 md:px-12 bg-bg-primary text-text-primary" ref={containerRef}>
      <div className="container mx-auto max-w-6xl">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-16 tracking-tight inline-block border-b-4 border-solid bmw-gradient-border pb-2"
        >
          MY JOURNEY
        </motion.h2>

        <div className="relative flex flex-col md:flex-row justify-between gap-12 md:gap-0">
          {/* Animated Connecting Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-light-grey hidden md:block">
            <motion.div 
              style={{ height: lineHeight }} 
              className="w-full bg-[var(--color-bmw-light-blue)] origin-top"
            />
          </div>

          <div className="flex flex-col w-full gap-16">
            {profile.education.map((edu, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.1 }}
                  className={`flex flex-col md:flex-row w-full items-start md:items-center ${isEven ? 'md:justify-start' : 'md:justify-end'}`}
                >
                  <div className={`w-full md:w-[45%] p-8 bg-off-white rounded-xl shadow-sm border border-light-grey relative group hover:shadow-md transition-all`}>
                    <div className="text-[var(--color-bmw-dark-blue)] text-6xl md:text-8xl font-black mb-4 opacity-10 group-hover:opacity-20 group-hover:-translate-y-2 transition-all duration-500 absolute -top-8 -right-4 md:-right-8 select-none">
                      0{index + 1}
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-bold mb-2 relative z-10">{edu.institution}</h3>
                    {edu.location && <p className="text-text-primary/60 mb-4 relative z-10">{edu.location}</p>}
                    
                    <div className="mt-8 pt-6 border-t border-light-grey relative z-10">
                      <p className="text-sm uppercase tracking-widest text-text-primary/50 mb-2">{edu.qualification}</p>
                      <p className="text-4xl font-light text-accent">
                        {edu.score || edu.cgpa}
                        <span className="text-base text-text-primary ml-2">{edu.semester || 'Score'}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Education Statistics Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-light-grey text-center relative"
        >
          <div className="absolute top-0 left-0 w-full h-1 flex">
             <div className="flex-1 bg-[var(--color-bmw-light-blue)]" />
             <div className="flex-1 bg-[var(--color-bmw-dark-blue)]" />
             <div className="flex-1 bg-[var(--color-bmw-red)]" />
          </div>

          <div>
            <div className="text-3xl md:text-5xl font-black text-[var(--color-bmw-light-blue)] mb-2">87%</div>
            <div className="text-xs tracking-widest uppercase text-text-primary/50">10TH STANDARD</div>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-black text-[var(--color-bmw-dark-blue)] mb-2">83.06%</div>
            <div className="text-xs tracking-widest uppercase text-text-primary/50">DIPLOMA</div>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-black text-[var(--color-bmw-red)] mb-2">8.62</div>
            <div className="text-xs tracking-widest uppercase text-text-primary/50">CURRENT CGPA</div>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-black text-[var(--color-bmw-dark-blue)] mb-2">7TH</div>
            <div className="text-xs tracking-widest uppercase text-text-primary/50">SEMESTER</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
