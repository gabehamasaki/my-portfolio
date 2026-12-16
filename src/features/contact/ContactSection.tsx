import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Window } from 'hamasakis-ui/window';
import { Logo } from '@/components/common/Logo';
import { ContactForm } from './ContactForm';
import { ContactButton } from './ContactButton';

const CONTACT_LINKS = [
  { label: 'Email', href: 'mailto:gabrielhamasaki82@outlook.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gabriel-hamasaki/' },
  { label: 'GitHub', href: 'https://github.com/gabehamasaki' },
];

export function ContactSection() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="portfolio-section min-h-screen flex items-center justify-center px-4 md:px-8 py-20">
      <motion.div
        className="max-w-5xl w-full"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <Window title={t('contact.title')}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 py-4">
            <div className="flex flex-col gap-8">
              <p className="text-soft text-lg leading-relaxed">{t('contact.subtitle')}</p>

              <div className="flex flex-wrap gap-2">
                {CONTACT_LINKS.map((link) => (
                  <ContactButton key={link.label} label={link.label} href={link.href} />
                ))}
              </div>

              <div className="flex flex-1 items-center justify-center px-4 py-8">
                <Logo className="w-full max-w-[380px] h-auto" />
              </div>
            </div>

            <ContactForm />
          </div>
        </Window>
      </motion.div>
    </section>
  );
}
