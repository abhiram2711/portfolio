import React from 'react';
import { GraduationCap } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { profile } from '../data/profile';

export const About = () => {
  return (
    <Section id="about">
      <SectionHeading tag="About" title="About me" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <Card>
            <p className="text-text-muted leading-relaxed">
              {profile.bio}
            </p>
            <p className="text-text-muted leading-relaxed mt-4">
              I learn best by building something, seeing where it fails, and fixing it. My projects have taught me how motor noise resets microcontrollers, how to clean up jittery sensor readings, and why wiring and power layout matter as much as code. I'm looking for an internship where I can work on real mechatronic products alongside experienced engineers.
            </p>
          </Card>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-cyan-accent/10 text-cyan-accent">
                <GraduationCap size={22} />
              </div>
              <div>
                <div className="font-heading font-bold text-white text-base">Education</div>
                <div className="text-xs text-text-muted">Ramachandra College of Engineering (Autonomous)</div>
              </div>
            </div>

            <dl className="space-y-3 text-sm border-t border-white/10 pt-4">
              <div className="flex justify-between gap-4 py-1 border-b border-white/5">
                <dt className="text-text-muted">Degree</dt>
                <dd className="text-white text-right">B.Tech, Mechanical Engineering</dd>
              </div>
              <div className="flex justify-between gap-4 py-1 border-b border-white/5">
                <dt className="text-text-muted">Years</dt>
                <dd className="text-white">2025 – 2029</dd>
              </div>
              <div className="flex justify-between gap-4 py-1 border-b border-white/5">
                <dt className="text-text-muted">CGPA</dt>
                <dd className="text-white">7.43 / 10</dd>
              </div>
              <div className="flex justify-between gap-4 py-1">
                <dt className="text-text-muted">Location</dt>
                <dd className="text-white text-right">Eluru, Andhra Pradesh, India</dd>
              </div>
            </dl>
          </Card>
        </div>
      </div>
    </Section>
  );
};
