'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export function Footer() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;

    // Marquee animation
    const marquee = marqueeRef.current;
    const marqueeContent = marquee.querySelector('[data-marquee-content]');

    if (marqueeContent) {
      gsap.to(marqueeContent, {
        x: -marqueeContent.clientWidth,
        duration: 20,
        repeat: -1,
        ease: 'none',
      });
    }
  }, []);

  useEffect(() => {
    if (!wordmarkRef.current) return;

    // Parallax wordmark on scroll
    import('gsap/ScrollTrigger').then(({ default: ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);

      gsap.to(wordmarkRef.current, {
        scale: 1.2,
        scrollTrigger: {
          trigger: wordmarkRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
        },
      });
    });
  }, []);

  const handleBackToTop = () => {
    if ((window as any).__lenis) {
      (window as any).__lenis.scrollTo(0, { duration: 1.4 });
    }
  };

  return (
    <footer className="relative bg-carbon border-t border-graphite">
      {/* Marquee */}
      <div
        ref={marqueeRef}
        className="overflow-hidden py-12 border-b border-graphite"
      >
        <div data-marquee-content className="flex gap-8 whitespace-nowrap">
          {[...Array(3)].map((_, i) => (
            <span
              key={i}
              className="text-4xl lg:text-5xl font-display font-bold text-bone/20"
            >
              Open to collaborations · Let's build something incredible ·
            </span>
          ))}
        </div>
      </div>

      {/* Wordmark */}
      <div className="py-24 px-gutter text-center">
        <motion.div
          ref={wordmarkRef}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-6xl lg:text-8xl font-display font-bold text-bone/10 leading-tight"
        >
          Pawan Tripathi
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="px-gutter py-8 border-t border-graphite">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-bone-dark">
          <p>© 2024 Pawan Tripathi · All rights reserved</p>

          <div className="flex items-center gap-6">
            <button
              onClick={handleBackToTop}
              className="hover:text-ember transition-colors duration-300"
            >
              Back to top ↑
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-ember rounded-full animate-pulse-subtle" />
            <p>Built with care</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
