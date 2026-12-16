import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Timeline } from 'hamasakis-ui/timeline';
import { Window } from 'hamasakis-ui/window';
import { ExperienceItem } from './ExperienceItem';

const JOB_KEYS = ['loop', 'exata', 'freelance', 'setebit'] as const;

export function ExperienceSection() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="portfolio-section min-h-screen flex items-center justify-center px-4 md:px-8 py-20">
      <motion.div
        className="max-w-4xl w-full"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <Window title={t('experience.title')}>
          <Timeline className="py-4">
            {JOB_KEYS.map((jobKey) => {
              const website = t(`experience.jobs.${jobKey}.companyWebsite`, { defaultValue: '' });
              const linkedIn = t(`experience.jobs.${jobKey}.companyLinkedIn`, { defaultValue: '' });

              return (
                <ExperienceItem
                  key={jobKey}
                  title={t(`experience.jobs.${jobKey}.title`)}
                  company={t(`experience.jobs.${jobKey}.company`)}
                  period={t(`experience.jobs.${jobKey}.period`)}
                  description={t(`experience.jobs.${jobKey}.description`)}
                  companyWebsite={website || undefined}
                  companyLinkedIn={linkedIn || undefined}
                  linkedInLabel={t('experience.linkedIn')}
                />
              );
            })}
          </Timeline>
        </Window>
      </motion.div>
    </section>
  );
}
