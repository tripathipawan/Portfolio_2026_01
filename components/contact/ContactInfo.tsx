'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { personal, socials } from '@/lib/data';

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="flex flex-col gap-12"
    >
      {/* Direct email */}
      <div>
        <p className="text-xs font-mono text-bone-dark mb-4">Direct</p>
        <Link
          href={`mailto:${personal.email}`}
          className="text-3xl lg:text-4xl font-display font-bold text-bone hover:text-ember transition-colors duration-300 break-all"
        >
          {personal.email}
        </Link>
      </div>

      {/* Channels */}
      <div>
        <p className="text-xs font-mono text-bone-dark mb-6">Channels</p>
        <div className="space-y-4">
          {socials.slice(0, 4).map((channel, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <span className="text-xs font-mono text-bone-dark group-hover:text-ember transition-colors duration-300">
                  {channel.name}
                </span>
                <span className="text-sm text-bone group-hover:text-ember transition-colors duration-300">
                  {channel.url.split('/').pop()}
                </span>
                <span className="text-ember opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Current status */}
      <div className="glass rounded-lg p-6">
        <p className="text-xs font-mono text-bone-dark mb-4">Currently</p>
        <div className="space-y-2">
          <p className="text-sm text-bone">
            <span className="font-mono text-ember">Working on</span> Tripathi Dev Lab
          </p>
          <p className="text-sm text-bone">
            <span className="font-mono text-ember">Role</span> Frontend Developer
          </p>
          <p className="text-sm text-bone">
            <span className="font-mono text-ember">Education</span> MAHGU · BCA
          </p>
          <p className="text-sm text-bone">
            <span className="font-mono text-ember">Status</span> {personal.status}
          </p>
        </div>
      </div>

      {/* Availability indicator */}
      <div className="flex items-center gap-3">
        <div className="w-3 h-3 bg-ember rounded-full animate-pulse-subtle" />
        <p className="text-xs font-mono text-bone-dark">Available for freelance projects</p>
      </div>
    </motion.div>
  );
}
