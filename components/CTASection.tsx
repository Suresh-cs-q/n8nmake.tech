import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { CALENDLY_LINK } from '../constants';

interface CTASectionProps {
  heading?: React.ReactNode;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const CTASection: React.FC<CTASectionProps> = ({
  heading = (
    <>
      Ready to automate the work that's{' '}
      <span className="bg-gradient-to-r from-primary-light via-primary to-primary-dark bg-clip-text text-transparent">
        slowing you down?
      </span>
    </>
  ),
  body = "Book a free discovery call. We'll map your processes, find the highest-impact automations, and show you exactly what's possible—no commitment.",
  ctaLabel = 'Get Your Free Consultation',
  ctaHref = CALENDLY_LINK,
}) => {
  return (
    <section className="relative bg-neutral-900 overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{heading}</h2>
          <p className="text-lg text-neutral-300 mb-10 leading-relaxed">{body}</p>
          <Button href={ctaHref} variant="primary" size="lg" className="px-8 py-4 shadow-xl shadow-primary/20 hover:shadow-primary/30">
            {ctaLabel}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
