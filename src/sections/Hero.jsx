import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Download } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { profile } from '../data/profile';

export const Hero = () => {
  return (
    <section className="relative min-h-[88vh] flex items-center pt-28 pb-16 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <p className="text-sm text-cyan-accent font-medium mb-4">
            Looking for mechatronics and mechanical design internships
          </p>

          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
            {profile.name}
          </h1>

          <p className="mt-3 text-lg sm:text-xl text-text-primary/90">
            {profile.tagline}
          </p>

          <p className="mt-6 text-base sm:text-lg text-text-muted max-w-xl leading-relaxed">
            Mechanical Engineering student at Ramachandra College of Engineering. I design parts in SolidWorks, 3D print them, and write the embedded firmware that makes them move.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="#projects" variant="primary" size="md">
              View projects
            </Button>
            <Button href={profile.resumePath} target="_blank" rel="noopener noreferrer" variant="secondary" size="md" icon={Download}>
              Résumé
            </Button>
            <Button href="#contact" variant="secondary" size="md" icon={Mail}>
              Contact
            </Button>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-3 gap-4">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-white font-heading">7.43</div>
              <div className="text-xs text-text-muted mt-1">CGPA</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-white font-heading">1st Prize</div>
              <div className="text-xs text-text-muted mt-1">RIC 2026</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-white font-heading">6</div>
              <div className="text-xs text-text-muted mt-1">Hardware projects</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="w-full max-w-[340px] sm:max-w-[360px] aspect-[4/5] rounded-2xl overflow-hidden bg-navy-900 border border-white/10 shadow-xl">
            <img
              src={profile.photoPath}
              alt="Abhiram Vaddi"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
