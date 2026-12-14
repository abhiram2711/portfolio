import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, FileText } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { CertificateViewer } from '../components/viewers/CertificateViewer';
import { certificates } from '../data/certificates';

// Only certificates with a scan can be opened in the viewer.
const viewable = certificates.filter((c) => c.image);

export const Certificates = () => {
  const [activeViewerIndex, setActiveViewerIndex] = useState(null);

  return (
    <Section id="certificates">
      <SectionHeading
        tag="Certificates"
        title="Certificates and workshops"
        subtitle="Click a certificate to see it full size."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {certificates.map((cert, idx) => {
          const viewIndex = viewable.indexOf(cert);
          const canView = viewIndex !== -1;

          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <Card
                onClick={canView ? () => setActiveViewerIndex(viewIndex) : undefined}
                className={`h-full flex flex-col justify-between group ${canView ? 'cursor-pointer' : ''}`}
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-navy-950 border border-white/10">
                    {canView ? (
                      <>
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-graphite/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="p-2.5 rounded-full bg-navy-900/90 text-white">
                            <Maximize2 size={18} />
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-text-subtle">
                        <FileText size={36} />
                      </div>
                    )}

                    <div className="absolute top-2.5 right-2.5">
                      <Tag variant={cert.category === 'Award' ? 'award' : 'default'}>
                        {cert.category}
                      </Tag>
                    </div>
                  </div>

                  <h3 className="font-heading font-bold text-sm text-white">
                    {cert.title}
                  </h3>
                  <div className="text-xs text-text-muted mt-1.5">
                    {cert.issuer}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 text-xs text-text-muted">
                  {cert.date}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {activeViewerIndex !== null && (
        <CertificateViewer
          certificates={viewable}
          activeIndex={activeViewerIndex}
          onClose={() => setActiveViewerIndex(null)}
          onNavigate={(newIdx) => setActiveViewerIndex(newIdx)}
        />
      )}
    </Section>
  );
};
