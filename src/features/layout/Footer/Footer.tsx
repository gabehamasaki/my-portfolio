import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { LogoCompact } from '@/components/common/Logo';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t-[3px] border-line bg-bar">
      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            className="flex flex-col items-center md:items-start gap-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <LogoCompact className="flex h-[64px] md:h-[80px]" />
            <p className="text-soft text-sm">
              © {new Date().getFullYear()} Hamasakis. {t('footer.rights')}
            </p>
          </motion.div>

          <motion.div
            className="flex gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <a href="#" className="text-soft text-sm underline-offset-4 hover:underline">
              {t('footer.privacy')}
            </a>
            <a href="#" className="text-soft text-sm underline-offset-4 hover:underline">
              {t('footer.terms')}
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
