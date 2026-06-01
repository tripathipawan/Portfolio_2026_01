'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const navItems = [
  { label: 'Work', href: '#projects', number: '01' },
  { label: 'Services', href: '#services', number: '02' },
  { label: 'About', href: '#about', number: '03' },
  { label: 'Contact', href: '#contact', number: '04' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element && (window as any).__lenis) {
      (window as any).__lenis.scrollTo(element, { duration: 1.4 });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 px-gutter py-4 lg:py-6 transition-all duration-300 ${
          isScrolled ? 'glass' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 lg:gap-3 group flex-shrink-0">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="w-6 lg:w-8 h-6 lg:h-8 border-2 border-ember flex-shrink-0"
              style={{
                clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
              }}
            />
            <span className="text-xs lg:text-sm font-mono text-bone hidden sm:inline whitespace-nowrap">
              Pawan Tripathi
            </span>
          </Link>

          {/* Center Nav - Desktop only */}
          <div className="hidden lg:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-xs lg:text-sm font-mono text-bone-dark hover:text-ember transition-colors group whitespace-nowrap"
              >
                <span className="text-xs text-ember mr-2">{item.number}</span>
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <button
            onClick={() => handleNavClick('#contact')}
            className="hidden sm:block px-4 lg:px-6 py-2 border border-bone text-bone text-xs lg:text-sm font-mono hover:bg-ember hover:border-ember hover:text-carbon transition-all duration-300 rounded-full flex-shrink-0"
          >
            Start a project →
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden flex flex-col gap-1.5 flex-shrink-0"
          >
            <div
              className={`w-5 h-0.5 bg-bone transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <div
              className={`w-5 h-0.5 bg-bone transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <div
              className={`w-5 h-0.5 bg-bone transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isMobileMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className={`fixed inset-0 z-40 bg-carbon/95 backdrop-blur-md pt-20 px-gutter ${
          isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-6 lg:gap-8">
          {navItems.map((item, i) => (
            <motion.button
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={
                isMobileMenuOpen
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -20 }
              }
              transition={{ delay: i * 0.1 }}
              onClick={() => handleNavClick(item.href)}
              className="text-xl lg:text-2xl font-display text-bone hover:text-ember transition-colors text-left"
            >
              {item.label}
            </motion.button>
          ))}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={
              isMobileMenuOpen
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -20 }
            }
            transition={{ delay: 0.4 }}
            onClick={() => handleNavClick('#contact')}
            className="mt-6 lg:mt-8 px-6 py-3 border border-bone text-bone text-sm font-mono hover:bg-ember hover:border-ember hover:text-carbon transition-all duration-300 rounded-full w-full"
          >
            Start a project →
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}
