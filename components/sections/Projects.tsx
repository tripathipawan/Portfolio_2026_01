'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { projects } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollContainerRef.current || !containerRef.current) return;

    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Only apply horizontal scroll on desktop
    if (window.innerWidth < 1024) return;

    const scrollWidth = scrollContainerRef.current.scrollWidth;
    const clientWidth = scrollContainerRef.current.clientWidth;

    gsap.to(scrollContainerRef.current, {
      x: -(scrollWidth - clientWidth),
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
        markers: false,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative py-24 px-gutter bg-carbon overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header - in normal flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-bone mb-4">
            Featured Work
          </h2>
          <p className="text-bone-dark max-w-2xl">
            A selection of projects that showcase my approach to design, development, and problem-solving.
          </p>
        </motion.div>

        {/* Horizontal scroll container */}
        <div className="overflow-hidden">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 lg:gap-8 pb-8"
            style={{ width: 'fit-content' }}
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full lg:w-[calc(100vw-12rem)] max-w-2xl"
              >
                <ProjectCard
                  index={String(index + 1).padStart(2, '0')}
                  year={project.id.toString()}
                  category={project.emoji}
                  title={project.title}
                  description={project.desc}
                  tags={project.tech}
                  url={project.live}
                  pattern="grid"
                  accentColor={project.color}
                />
              </div>
            ))}

            {/* End CTA card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: projects.length * 0.05 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-full lg:w-[calc(100vw-12rem)] max-w-2xl glass rounded-lg p-12 flex flex-col items-center justify-center min-h-[440px] cursor-pointer hover:border-ember transition-all duration-300"
            >
              <div className="text-center">
                <p className="text-5xl font-display font-bold text-ember mb-4">↗</p>
                <h3 className="text-2xl font-display font-bold text-bone mb-2">
                  More on the way
                </h3>
                <p className="text-sm text-bone-dark mb-6">
                  Currently working on exciting new projects
                </p>
                <button
                  onClick={() => {
                    const element = document.querySelector('#contact');
                    if (element && (window as any).__lenis) {
                      (window as any).__lenis.scrollTo(element, { duration: 1.4 });
                    }
                  }}
                  className="px-6 py-2 border border-ember text-ember hover:bg-ember hover:text-carbon transition-all duration-300 rounded-full text-sm font-mono"
                >
                  Collaborate →
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
