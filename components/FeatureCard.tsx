import React from 'react';
import { motion } from 'framer-motion';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="flex flex-col p-8 bg-white rounded-2xl shadow-card hover:shadow-card-hover transition duration-300"
  >
    <span className="text-3xl mb-5" aria-hidden="true">{icon}</span>
    <h3 className="text-lg font-semibold text-neutral-800 mb-3">{title}</h3>
    <p className="text-neutral-600 leading-relaxed">{description}</p>
  </motion.div>
);

export default FeatureCard;
