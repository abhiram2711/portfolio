import React, { useState } from 'react';
import { Mail, Linkedin, Github, Copy, Check, Download, MapPin } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { profile } from '../data/profile';

const LinkRow = ({ href, icon: Icon, label, value }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-3 p-3.5 rounded-xl bg-navy-950/80 border border-white/10 hover:border-white/25 transition-colors group"
  >
    <div className="p-2 rounded-lg bg-white/5 text-text-primary">
      <Icon size={16} />
    </div>
    <div>
      <div className="text-xs text-text-muted">{label}</div>
      <div className="text-sm text-white group-hover:text-cyan-accent transition-colors">{value}</div>
    </div>
  </a>
);

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Section id="contact">
      <SectionHeading
        tag="Contact"
        title="Get in touch"
        subtitle="I'm looking for internships in mechatronics, robotics and mechanical design. Email is the best way to reach me."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <Card>
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl bg-navy-950/80 border border-white/10 gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/5 text-text-primary">
                    <Mail size={16} />
                  </div>
                  <div>
                    <div className="text-xs text-text-muted">Email</div>
                    <a href={`mailto:${profile.email}`} className="text-white hover:text-cyan-accent transition-colors text-sm">
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-text-primary text-xs transition-colors self-start sm:self-center border border-white/5"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <LinkRow href={profile.linkedin} icon={Linkedin} label="LinkedIn" value="linkedin.com/in/abhiram-vaddi" />
              <LinkRow href={profile.github} icon={Github} label="GitHub" value="github.com/abhiram2711" />
            </div>
          </Card>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <Card>
            <h4 className="font-heading font-bold text-base text-white mb-2">Résumé</h4>
            <p className="text-sm text-text-muted mb-5 leading-relaxed">
              My education, projects and skills in one PDF.
            </p>
            <Button
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              icon={Download}
              className="w-full"
            >
              Download résumé (PDF)
            </Button>
          </Card>

          <div className="p-4 rounded-2xl bg-navy-950/60 border border-white/10 text-sm text-text-muted flex gap-3">
            <MapPin size={16} className="mt-0.5 shrink-0 text-text-primary" />
            <div>
              <div className="text-white">Eluru / Vijayawada, Andhra Pradesh, India</div>
              <div>Open to relocating for on-site internships.</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
