import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Calendar } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { achievements } from '../data/achievements';

export const Achievements = () => {
  // Only show achievements that have proof attached
  const displayAchievements = achievements.filter((a) => a.confirmed);

  return (
    <Section id="achievements">
      <SectionHeading
        tag="Awards"
        title="Awards and competitions"
        
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayAchievements.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
          >
            <Card className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${item.award ? 'bg-amber-400/10 text-amber-300' : 'bg-white/5 text-text-muted'}`}>
                    {item.award ? <Trophy size={22} /> : <Medal size={22} />}
                  </div>
                  {item.prize && (
                    <Tag variant={item.award ? 'award' : 'default'}>
                      {item.prize}
                    </Tag>
                  )}
                </div>

                <h3 className="font-heading font-bold text-lg text-white mb-1.5">
                  {item.title}
                </h3>
                
                <div className="text-sm text-text-muted mb-3">
                  <span>{item.organization}</span>
                </div>

                <p className="text-sm text-text-muted leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-text-muted">
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-cyan-accent" />
                  {item.date}
                </span>
                <span>Project: {item.project}</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};