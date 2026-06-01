'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { skillCategories } from '@/lib/data';

const skillBars = [
  { label: 'React.js', level: 95 },
  { label: 'Tailwind CSS', level: 92 },
  { label: 'JavaScript', level: 94 },
  { label: 'TypeScript', level: 88 },
  { label: 'UI/UX Design', level: 90 },
  { label: 'Framer Motion', level: 85 },
  { label: 'GSAP', level: 82 },
  { label: 'Firebase', level: 80 },
];

export function About() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [stats, setStats] = useState({
    projects: 0,
    repositories: 0,
    technologies: 0,
    lighthouse: 0,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animate counters
          gsap.to(stats, {
            projects: 75,
            repositories: 65,
            technologies: 25,
            lighthouse: 95,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
              setStats({
                projects: Math.round(stats.projects),
                repositories: Math.round(stats.repositories),
                technologies: Math.round(stats.technologies),
                lighthouse: Math.round(stats.lighthouse),
              });
            },
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative py-24 px-gutter bg-carbon">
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
            Designed end-to-end.
            <br />
            <span className="italic text-ember">Built with intention.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Portrait card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass rounded-lg p-8 flex flex-col items-center justify-center aspect-[4/5] relative group"
          >
            {/* Corner brackets */}
            <div className="absolute top-4 left-4 text-ember text-lg font-mono">┌─</div>
            <div className="absolute top-4 right-4 text-ember text-lg font-mono">─┐</div>
            <div className="absolute bottom-4 left-4 text-ember text-lg font-mono">└─</div>
            <div className="absolute bottom-4 right-4 text-ember text-lg font-mono">─┘</div>

            {/* Monogram */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-0">
                <span className="text-7xl font-display font-bold text-bone">P</span>
                <span className="text-6xl font-display font-bold italic text-ember -ml-2">T</span>
              </div>
            </div>

            {/* Metadata */}
            <div className="absolute top-8 right-8 text-xs font-mono text-bone-dark">
              <p>Profile · 001</p>
              <p>● Live</p>
            </div>

            {/* Caption */}
            <div className="absolute bottom-8 left-8 right-8 text-center text-xs font-mono text-bone-dark">
              <p>Based in Uttarakhand, India</p>
              <p>MAHGU · BCA 2025</p>
            </div>
          </motion.div>

          {/* Right: Bio + Skills */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            {/* Bio */}
            <div>
              <p className="text-base text-bone-dark leading-relaxed mb-4">
                I'm Pawan Tripathi, a passionate Frontend Developer from Uttarakhand, India, currently pursuing my BCA at MAHGU. I specialize in building responsive, pixel-perfect web applications using React.js, TypeScript, and Tailwind CSS.
              </p>
              <p className="text-base text-bone-dark leading-relaxed mb-4">
                With 70+ projects and a strong eye for UI/UX, I blend clean code with creative design to craft seamless digital experiences. Beyond coding, I run Tripathi Dev Lab — a YouTube channel where I share web dev tutorials and insights with the developer community.
              </p>
              <p className="text-base text-bone-dark leading-relaxed">
                I'm always exploring the latest in frontend tech, AI dev tools, and open-source — and I'm currently open to freelance projects and exciting opportunities.
              </p>
            </div>

            {/* Skill categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skillCategories.map((category, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <p className="text-xs font-mono text-ember mb-3">{category.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, j) => (
                      <span
                        key={j}
                        className="px-3 py-1 bg-ember/10 border border-ember/30 text-xs text-ember rounded-full font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-graphite"
            >
              <div>
                <p className="text-3xl font-display font-bold text-ember">
                  {String(stats.projects).padStart(2, '0')}+
                </p>
                <p className="text-xs font-mono text-bone-dark">Projects</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-ember">
                  {String(stats.repositories).padStart(2, '0')}+
                </p>
                <p className="text-xs font-mono text-bone-dark">Repositories</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-ember">
                  {String(stats.technologies).padStart(2, '0')}+
                </p>
                <p className="text-xs font-mono text-bone-dark">Technologies</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-ember">
                  {String(stats.lighthouse).padStart(2, '0')}
                </p>
                <p className="text-xs font-mono text-bone-dark">Lighthouse avg</p>
              </div>
            </div>

            {/* Skill bars */}
            <div className="pt-8 border-t border-graphite space-y-4">
              {skillBars.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-mono text-bone-dark">{skill.label}</p>
                    <p className="text-xs font-mono text-ember">{skill.level}%</p>
                  </div>
                  <div className="h-1 bg-graphite rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: i * 0.05 }}
                      viewport={{ once: true }}
                      className="h-full bg-gradient-to-r from-ember to-ember-light shimmer"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
