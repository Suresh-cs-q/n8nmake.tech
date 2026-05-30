import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { CALENDLY_LINK } from '../constants';

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  primaryCtaLabel = 'Get Your Free Consultation',
  primaryCtaHref = CALENDLY_LINK,
  secondaryCtaLabel,
  secondaryCtaHref,
}) => {
  return (
    <section className="relative overflow-hidden bg-neutral-50 pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent opacity-70 pointer-events-none" />
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-primary text-sm font-medium mb-6 shadow-sm">
            <span className="flex h-2 w-2 relative" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            {eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 !leading-[1.1] tracking-tight mb-6">
            {title}
          </h1>
          <p className="text-lg sm:text-xl text-neutral-600 mb-10 leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href={primaryCtaHref} variant="primary" size="lg" className="shadow-xl shadow-primary/20 hover:shadow-primary/30">
              {primaryCtaLabel}
            </Button>
            {secondaryCtaLabel && secondaryCtaHref && (
              <Button href={secondaryCtaHref} variant="outline" size="lg">
                {secondaryCtaLabel}
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PageHero;
