import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Window } from 'hamasakis-ui/window';

const SPECIALTY_KEYS = [
  'requirements',
  'fullstack',
  'api',
  'architecture',
  'sre',
  'cloud',
] as const;

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <section id="about" className="portfolio-section min-h-screen flex items-center justify-center px-4 md:px-8 py-20">
      <motion.div
        className="max-w-5xl w-full"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <Window title={t('about.title')}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-4">
            <div className="space-y-6">
              <h3 className="font-display text-3xl mb-2">Gabriel Hamasaki</h3>
              <p className="text-soft leading-relaxed text-lg">{t('about.bio1')}</p>
              <p className="text-soft leading-relaxed text-lg">{t('about.bio2')}</p>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-soft mb-4">
                {t('about.specialties')}
              </h3>
              <ul className="space-y-3">
                {SPECIALTY_KEYS.map((key, index) => (
                  <motion.li
                    key={key}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                  >
                    <span className="size-2.5 flex-none border-2 border-line bg-lamp" />
                    {t(`specialties.${key}`)}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </Window>
      </motion.div>
    </section>
  );
}
