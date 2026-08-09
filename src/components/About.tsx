import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Animate these in the background as the user scrolls
  const studentOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 0.1]);
  const developerOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 0.1]);
  const builderOpacity = useTransform(scrollYProgress, [0.6, 0.9], [0, 0.1]);
  const yParallax = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section id="about" className="relative pt-4 pb-16 px-6 md:px-12 bg-bg-primary overflow-hidden" ref={containerRef}>
      
      {/* Background Animated Roles */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: yParallax }} className="relative w-full h-full flex flex-col items-center justify-center">
          <motion.div style={{ opacity: studentOpacity }} className="absolute text-[25vw] font-black text-outline whitespace-nowrap opacity-10">STUDENT</motion.div>
          <motion.div style={{ opacity: developerOpacity }} className="absolute text-[25vw] font-black text-outline whitespace-nowrap opacity-10">DEVELOPER</motion.div>
          <motion.div style={{ opacity: builderOpacity }} className="absolute text-[25vw] font-black text-outline whitespace-nowrap opacity-10 text-black/5">BUILDER</motion.div>
        </motion.div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="border-l-4 border-solid bmw-gradient-border pl-6 mb-12">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight border-l-4 border-[var(--color-bmw-dark-blue)] pl-4 bmw-gradient-border"
          >
            ABOUT ME
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-3xl font-medium leading-tight text-text-primary/90"
          >
            I'm passionate about building real-world software, learning new technologies, and turning ideas into useful digital products.
          </motion.div>

          <div className="space-y-6 text-base md:text-lg text-text-primary/70">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Interested in software development and enjoying the process of building practical projects from scratch.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Always exploring new technologies and experimenting with modern development tools to improve my craft.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Focused on turning abstract ideas into functional applications that solve real problems.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};
