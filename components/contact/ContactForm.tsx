'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const projectTypes = [
  'UI/UX Design',
  'Front-end',
  'GenAI Integration',
  'Web Developer',
  'Data Analysis',
  'Other',
];

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
    projectType: 'UI/UX Design',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleProjectTypeChange = (type: string) => {
    setFormData((prev) => ({ ...prev, projectType: type }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1400));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        budget: '',
        message: '',
        projectType: 'UI/UX Design',
      });
    }, 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div className="relative">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className="w-full bg-transparent border-b border-graphite text-bone placeholder-bone-dark/50 focus:outline-none focus:border-ember transition-colors duration-300 pb-3 text-sm"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
            className="w-full bg-transparent border-b border-graphite text-bone placeholder-bone-dark/50 focus:outline-none focus:border-ember transition-colors duration-300 pb-3 text-sm"
          />
        </div>

        {/* Company */}
        <div className="relative">
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company (optional)"
            className="w-full bg-transparent border-b border-graphite text-bone placeholder-bone-dark/50 focus:outline-none focus:border-ember transition-colors duration-300 pb-3 text-sm"
          />
        </div>

        {/* Budget */}
        <div className="relative">
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-graphite text-bone placeholder-bone-dark/50 focus:outline-none focus:border-ember transition-colors duration-300 pb-3 text-sm appearance-none cursor-pointer"
          >
            <option value="" disabled>
              Budget range
            </option>
            <option value="<5k">Less than $5k</option>
            <option value="5k-10k">$5k - $10k</option>
            <option value="10k-25k">$10k - $25k</option>
            <option value="25k+">$25k+</option>
          </select>
        </div>

        {/* Project Type */}
        <div>
          <p className="text-xs font-mono text-bone-dark mb-3">Project type</p>
          <div className="flex flex-wrap gap-2">
            {projectTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => handleProjectTypeChange(type)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all duration-300 ${
                  formData.projectType === type
                    ? 'bg-ember text-carbon border border-ember'
                    : 'border border-graphite text-bone-dark hover:border-ember'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Message */}
        <div className="relative">
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about your project..."
            required
            rows={4}
            className="w-full bg-transparent border-b border-graphite text-bone placeholder-bone-dark/50 focus:outline-none focus:border-ember transition-colors duration-300 pb-3 text-sm resize-none"
          />
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting || isSubmitted}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-8 px-8 py-3 bg-ember text-carbon font-mono text-sm font-semibold rounded-full hover:bg-ember-light transition-all duration-300 disabled:opacity-50 relative overflow-hidden magnetic-btn"
        >
          {isSubmitted ? (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center gap-2"
            >
              <span>✓</span> Message sent!
            </motion.span>
          ) : isSubmitting ? (
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity }}
              className="inline-block"
            >
              ⟳
            </motion.span>
          ) : (
            'Send message'
          )}
        </motion.button>

        {/* Disclaimer */}
        <p className="text-xs font-mono text-bone-dark/50 text-center">
          I'll get back to you within 24 hours
        </p>
      </form>
    </motion.div>
  );
}
