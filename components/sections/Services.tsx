'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ServiceCard } from '@/components/services/ServiceCard';

const services = [
  {
    number: '01',
    title: 'Frontend Development',
    description: 'Building responsive, high-performance web applications with React.js, TypeScript, and Tailwind CSS',
    capabilities: ['React.js', 'TypeScript', 'Tailwind CSS', 'Performance'],
  },
  {
    number: '02',
    title: 'UI/UX Design',
    description: 'Designing clean, intuitive interfaces that prioritize user flow, hierarchy, and visual clarity',
    capabilities: ['Figma', 'Prototyping', 'Design Systems', 'User Research'],
  },
  {
    number: '03',
    title: 'Animation & Interactions',
    description: 'Creating smooth, engaging animations using Framer Motion, GSAP, and advanced CSS techniques',
    capabilities: ['Framer Motion', 'GSAP', 'CSS Animations', 'Micro-interactions'],
  },
  {
    number: '04',
    title: 'Responsive Web Design',
    description: 'Crafting pixel-perfect, fully responsive designs that work seamlessly across all devices',
    capabilities: ['Mobile-First', 'Responsive Design', 'Cross-browser', 'Accessibility'],
  },
  {
    number: '05',
    title: 'Web Performance',
    description: 'Optimizing web applications for speed, efficiency, and excellent user experience',
    capabilities: ['Performance', 'Optimization', 'SEO', 'Core Web Vitals'],
  },
];

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-24 px-gutter bg-carbon">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-bone mb-4">
            Services & Expertise
          </h2>
          <p className="text-bone-dark max-w-2xl">
            A comprehensive suite of digital services tailored to bring your vision to life.
          </p>
        </motion.div>

        {/* Services grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              {...service}
              isHovered={hoveredIndex === index}
              onHover={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            />
          ))}

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: services.length * 0.05 }}
            viewport={{ once: true }}
            className="glass rounded-lg p-8 flex flex-col items-center justify-center min-h-[300px] cursor-pointer hover:border-ember transition-all duration-300 group"
          >
            <div className="text-center">
              <p className="text-4xl font-display font-bold text-ember mb-4">?</p>
              <h3 className="text-xl font-display font-bold text-bone mb-2">
                Have something else in mind?
              </h3>
              <p className="text-sm text-bone-dark mb-6">
                Let's discuss your unique project needs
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
                Get in touch →
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
