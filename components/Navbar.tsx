import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import Button from './Button';
import { CALENDLY_LINK } from '../constants';

interface NavItem {
  to: string;
  text: string;
}

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const services: NavItem[] = [
    { to: '/services/n8n', text: 'n8n Automation' },
    { to: '/services/make', text: 'Make.com Automation' },
    { to: '/services/ai-automation', text: 'AI Automation' },
  ];

  const navItems: NavItem[] = [
    { to: '/n8n-vs-make', text: 'n8n vs Make' },
    { to: '/pricing', text: 'Pricing' },
  ];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-primary' : 'text-neutral-600 hover:text-primary'
    }`;

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <motion.header
      ref={navRef}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full top-0 z-50 transition duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg' : 'bg-white/60 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex-shrink-0 text-xl font-bold bg-gradient-to-r from-primary-dark via-primary to-primary-light bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-200"
            aria-label="N8N & Make AI — home"
          >
            N8N & Make AI
          </Link>

          <nav role="navigation" aria-label="Main Navigation" className="hidden md:flex space-x-1 items-center">
            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsServicesOpen((v) => !v)}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-neutral-600 hover:text-primary transition-colors duration-200"
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
              >
                Services
                <svg aria-hidden="true" className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-2 w-60"
                  >
                    <div className="bg-white rounded-xl shadow-card-hover border border-neutral-100 p-2">
                      {services.map((s) => (
                        <NavLink
                          key={s.to}
                          to={s.to}
                          onClick={closeMenu}
                          className={({ isActive }: { isActive: boolean }) =>
                            `block px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${
                              isActive ? 'text-primary bg-primary-lighter' : 'text-neutral-600 hover:text-primary hover:bg-primary-lighter'
                            }`
                          }
                        >
                          {s.text}
                        </NavLink>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.text}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-neutral-600 hover:text-primary hover:bg-primary-lighter transition-colors duration-200"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Main menu"
            >
              <span className="sr-only">{isMenuOpen ? 'Close main menu' : 'Open main menu'}</span>
              <motion.div animate={isMenuOpen ? 'open' : 'closed'} className="w-6 h-6 flex flex-col justify-center items-center" aria-hidden="true">
                <motion.span className="w-6 h-0.5 bg-current transform origin-center transition-transform duration-200" variants={{ open: { rotate: 45, y: 2 }, closed: { rotate: 0, y: 0 } }} />
                <motion.span className="w-6 h-0.5 bg-current my-1 transform origin-center transition-transform duration-200" variants={{ open: { opacity: 0 }, closed: { opacity: 1 } }} />
                <motion.span className="w-6 h-0.5 bg-current transform origin-center transition-transform duration-200" variants={{ open: { rotate: -45, y: -2 }, closed: { rotate: 0, y: 0 } }} />
              </motion.div>
            </button>

            <div className="hidden md:block">
              <Button href={CALENDLY_LINK} variant="primary" className="text-sm px-5 py-2.5 shadow-xl shadow-primary/20 hover:shadow-primary/30">
                Get Free Consultation
              </Button>
            </div>

            <div className="md:hidden">
              <Button href={CALENDLY_LINK} variant="primary" size="sm" className="px-3 py-1.5">
                Contact
              </Button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-neutral-100 overflow-hidden"
              id="mobile-menu"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                <p className="px-3 pt-2 pb-1 text-xs uppercase tracking-wider text-neutral-400 font-semibold">Services</p>
                {services.map((s) => (
                  <NavLink
                    key={s.to}
                    to={s.to}
                    onClick={closeMenu}
                    className={({ isActive }: { isActive: boolean }) =>
                      `block px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${
                        isActive ? 'text-primary bg-primary-lighter' : 'text-neutral-600 hover:text-primary hover:bg-primary-lighter'
                      }`
                    }
                  >
                    {s.text}
                  </NavLink>
                ))}
                <div className="border-t border-neutral-100 my-2" />
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={closeMenu}
                    className={({ isActive }: { isActive: boolean }) =>
                      `block px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${
                        isActive ? 'text-primary bg-primary-lighter' : 'text-neutral-600 hover:text-primary hover:bg-primary-lighter'
                      }`
                    }
                  >
                    {item.text}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
