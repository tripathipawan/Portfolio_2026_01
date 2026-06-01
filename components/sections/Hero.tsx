'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { HeroVideo } from '@/components/hero/HeroVideo';
import { AmbientParticles } from '@/components/hero/AmbientParticles';

export function Hero() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const chars = textRef.current.querySelectorAll('.char');
    gsap.fromTo(
      chars,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.03,
        ease: 'power2.out',
      }
    );
  }, []);

  const handleScroll = (target: string) => {
    const element = document.querySelector(target);
    if (element && (window as any).__lenis) {
      (window as any).__lenis.scrollTo(element, { duration: 1.4 });
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-carbon pt-20 lg:pt-24">
      {/* Metadata strip */}
      <div className="absolute top-20 lg:top-24 left-gutter right-gutter text-xs font-mono text-bone-dark overflow-hidden">
        <p className="truncate">Pawan Tripathi · Portfolio | 2025 Index | Designed · Built · Shipped</p>
      </div>

      <div className="max-w-7xl mx-auto px-gutter py-12 lg:py-20 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6 lg:gap-8 order-2 lg:order-1"
          >
            {/* Eyebrow */}
            <p className="text-xs lg:text-sm font-mono text-ember">
              — Frontend Developer & React Specialist
            </p>

            {/* Headline */}
            <div ref={textRef} className="overflow-hidden">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-tight">
                <span className="text-bone">
                  {'Crafting '.split('').map((char, i) => (
                    <span key={i} className="char inline-block">
                      {char}
                    </span>
                  ))}
                </span>
                <br />
                <span className="text-bone italic">
                  {'Pixel-Perfect '.split('').map((char, i) => (
                    <span key={i} className="char inline-block">
                      {char}
                    </span>
                  ))}
                </span>
                <span className="text-bone">
                  {'Experiences.'.split('').map((char, i) => (
                    <span key={i} className="char inline-block">
                      {char}
                    </span>
                  ))}
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-sm lg:text-lg text-bone-dark max-w-md leading-relaxed">
              Passionate Frontend Developer from Uttarakhand, India. I blend clean code with creative design — turning complex ideas into seamless digital experiences. BCA student at MAHGU with 75+ projects and expertise in React.js, TypeScript, and Tailwind CSS.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 lg:pt-4">
              <button
                onClick={() => handleScroll('#projects')}
                className="px-6 lg:px-8 py-2.5 lg:py-3 bg-ember text-carbon font-mono text-xs lg:text-sm font-semibold rounded-full hover:bg-ember-light transition-all duration-300 magnetic-btn w-full sm:w-auto"
              >
                View Projects
              </button>
              <button
                onClick={() => handleScroll('#contact')}
                className="px-6 lg:px-8 py-2.5 lg:py-3 border border-bone text-bone font-mono text-xs lg:text-sm hover:bg-bone hover:text-carbon transition-all duration-300 rounded-full w-full sm:w-auto"
              >
                Contact Me
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-6 lg:gap-8 pt-6 lg:pt-8 border-t border-graphite">
              <div>
                <p className="text-xl lg:text-2xl font-display font-bold text-ember">75+</p>
                <p className="text-xs font-mono text-bone-dark">Projects</p>
              </div>
              <div>
                <p className="text-xl lg:text-2xl font-display font-bold text-ember">65+</p>
                <p className="text-xs font-mono text-bone-dark">Repositories</p>
              </div>
              <div>
                <p className="text-xl lg:text-2xl font-display font-bold text-ember">25+</p>
                <p className="text-xs font-mono text-bone-dark">Technologies</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Video + Particles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-64 sm:h-80 lg:h-full lg:min-h-[500px] order-1 lg:order-2"
          >
            <HeroVideo />
            <AmbientParticles />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 text-center"
      >
        <p className="text-xs font-mono text-bone-dark mb-2 hidden sm:block">Scroll to explore</p>
        <div className="w-5 h-8 lg:w-6 lg:h-10 border border-bone rounded-full flex items-start justify-center p-1.5 lg:p-2">
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-0.5 lg:w-1 h-1.5 lg:h-2 bg-bone rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
