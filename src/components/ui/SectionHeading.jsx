import React from 'react';
import { motion } from 'framer-motion';

export const SectionHeading = ({ tag, title, subtitle, align = 'left' }) => {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`mb-12 ${isCenter ? 'text-center mx-auto' : ''}`}
    >
      {tag && (
        <span className="block text-xs font-semibold tracking-widest text-cyan-accent uppercase mb-3">
          {tag}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-text-primary tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-text-muted max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};