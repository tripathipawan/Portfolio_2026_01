'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  isHovered: boolean;
  onHover: () => void;
  onHoverEnd: () => void;
}

export function ServiceCard({
  number,
  title,
  description,
  capabilities,
  isHovered,
  onHover,
  onHoverEnd,
}: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePosition({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseEnter={onHover}
      onMouseLeave={onHoverEnd}
      className="relative glass rounded-lg p-8 min-h-[300px] flex flex-col justify-between cursor-pointer group overflow-hidden"
      style={{
        perspective: '1200px',
      }}
    >
      {/* Radial spotlight */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute pointer-events-none"
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(243, 117, 18, 0.2) 0%, transparent 70%)',
            transform: 'translate(-50%, -50%)',
          }}
        />
      )}

      {/* Corner brackets */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute top-4 left-4 text-ember text-lg font-mono"
      >
        ┌─
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute top-4 right-4 text-ember text-lg font-mono"
      >
        ─┐
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-4 left-4 text-ember text-lg font-mono"
      >
        └─
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-4 right-4 text-ember text-lg font-mono"
      >
        ─┘
      </motion.div>

      {/* Content */}
      <div className="relative z-10">
        <p className="text-xs font-mono text-ember mb-4">{number}</p>
        <h3 className="text-2xl font-display font-bold text-bone mb-3">
          {title}
        </h3>
        <p className="text-sm text-bone-dark mb-6 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Capabilities */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 flex flex-wrap gap-2"
      >
        {capabilities.map((cap, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-ember/10 border border-ember/30 text-xs text-ember rounded-full font-mono"
          >
            {cap}
          </span>
        ))}
      </motion.div>

      {/* Metal sheen overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 0.1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
        style={{
          transform: 'skewX(-20deg)',
        }}
      />
    </motion.div>
  );
}
