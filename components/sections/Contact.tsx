'use client';

import { motion } from 'framer-motion';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';

export function Contact() {
  return (
    <section id="contact" className="relative py-24 px-gutter bg-carbon">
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
            Let's build
            <br />
            <span className="italic text-ember">something rare.</span>
          </h2>
          <p className="text-bone-dark max-w-2xl">
            Have a project in mind? Let's collaborate and create something extraordinary together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <ContactForm />

          {/* Contact Info */}
          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
