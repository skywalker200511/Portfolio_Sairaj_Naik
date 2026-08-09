import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative flex flex-col justify-center px-6 md:px-12 overflow-hidden bg-bg-primary pt-24 pb-8 md:pt-32 md:pb-12"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,var(--color-light-grey)_0%,transparent_50%)] opacity-30" />

      {/* BMW Accents Top Left */}
      <div className="absolute top-0 left-0 w-32 h-2 flex">
        <div className="flex-1 bg-[var(--color-bmw-light-blue)]" />
        <div className="flex-1 bg-[var(--color-bmw-dark-blue)]" />
        <div className="flex-1 bg-[var(--color-bmw-red)]" />
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="z-10 container mx-auto max-w-7xl"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-16">
          <h1 
            className="text-[15vw] md:text-[10vw] lg:text-[8vw] font-black leading-[0.8] tracking-tighter"
          >
            SAIRAJ
            <br />
            NAIK
          </h1>
          
          <div className="flex flex-col gap-6 lg:max-w-xl pb-2 lg:pb-6">
            <p className="text-[var(--color-bmw-red)] font-bold tracking-widest uppercase text-sm md:text-base border-l-4 border-[var(--color-bmw-red)] pl-3">
              Computer Engineer
            </p>
            
            <p className="text-lg md:text-xl text-text-primary/80 font-medium leading-relaxed">
              I'm a passionate software engineer focused on building real-world projects, exploring new technologies, and continuously turning ideas into working software.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
