import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from 'hamasakis-ui/button';
import { Logo } from '@/components/common/Logo';

interface HeroSectionProps {
  onContactClick: () => void;
}

export function HeroSection({ onContactClick }: HeroSectionProps) {
  const { t } = useTranslation();

  return (
    <section id="home" className="portfolio-section min-h-screen flex items-center justify-center px-4 md:px-8 pt-24 md:pt-20 relative">
      <div className="max-w-6xl w-full">
        <motion.div
          className="flex flex-col items-center gap-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Logo className="w-[300px] h-[140px] md:w-[450px] md:h-[210px]" />

          <motion.div
            className="text-center space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h1 className="font-display text-lg md:text-3xl tracking-[0.2em] md:tracking-[0.3em] uppercase">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-2xl text-soft max-w-2xl leading-relaxed">
              {t('hero.subtitle')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button variant="primary" onClick={onContactClick} className="px-8 py-3 uppercase tracking-wider">
              {t('hero.cta')}
            </Button>
          </motion.div>

          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{
              opacity: { delay: 1, duration: 0.5 },
              y: { delay: 1.5, duration: 1.5, repeat: Infinity }
            }}
          >
            <ArrowDown className="w-6 h-6 text-soft" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
