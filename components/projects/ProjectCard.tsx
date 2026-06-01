'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ProceduralPattern } from '@/components/projects/ProceduralPattern';

interface ProjectCardProps {
  index: string;
  year: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  url: string;
  pattern: 'grid' | 'lines' | 'circles' | 'mesh';
  accentColor: string;
}

export function ProjectCard({
  index,
  year,
  category,
  title,
  description,
  tags,
  url,
  pattern,
  accentColor,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link href={url} target="_blank" rel="noopener noreferrer">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        data-cursor="view"
        className="relative glass rounded-lg overflow-hidden h-[58vh] min-h-[440px] max-h-[600px] flex flex-col cursor-pointer group"
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-20">
          <ProceduralPattern type={pattern} color={accentColor} />
        </div>

        {/* Corner brackets */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-4 left-4 text-ember text-lg font-mono z-10"
        >
          ┌─
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-4 right-4 text-ember text-lg font-mono z-10"
        >
          ─┐
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-4 left-4 text-ember text-lg font-mono z-10"
        >
          └─
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-4 right-4 text-ember text-lg font-mono z-10"
        >
          ─┘
        </motion.div>

        {/* Content */}
        <div className="relative z-20 p-8 flex flex-col h-full justify-between">
          {/* Top section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-xs font-mono text-ember">{index}</p>
              <p className="text-xs font-mono text-bone-dark">{year}</p>
            </div>

            <p className="text-xs font-mono text-bone-dark mb-3">{category}</p>

            <h3 className="text-3xl lg:text-4xl font-display font-bold text-bone mb-4">
              {title}
            </h3>

            <p className="text-sm text-bone-dark leading-relaxed max-w-md">
              {description}
            </p>
          </div>

          {/* Bottom section */}
          <div>
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-ember/10 border border-ember/30 text-xs text-ember rounded-full font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 text-ember font-mono text-sm"
            >
              <span>Live project</span>
              <span>→</span>
            </motion.div>
          </div>
        </div>

        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.05 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-ember pointer-events-none"
        />
      </motion.div>
    </Link>
  );
}
