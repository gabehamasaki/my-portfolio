import { ThemeProvider } from 'hamasakis-ui/theme-provider';
import { TooltipProvider } from 'hamasakis-ui/tooltip';
import { useTranslation } from 'react-i18next';
import { useScrollToSection } from '@/hooks';
import { AccessibilityProvider } from '@/components/common/Accessibility';
import {
  Navbar,
  Footer,
  HeroSection,
  AboutSection,
  SkillsSection,
  ExperienceSection,
  ProjectsSection,
  ContactSection,
} from '@/features';

function AppContent() {
  const { t } = useTranslation();
  const { activeSection, scrollToSection } = useScrollToSection();

  return (
    <div className="min-h-screen text-text relative overflow-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-lamp focus:px-3 focus:py-1.5 focus:font-semibold focus:text-on-lamp"
      >
        {t('a11y.skipToContent')}
      </a>
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection onContactClick={() => scrollToSection('contact')} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AccessibilityProvider>
        <TooltipProvider>
          <AppContent />
        </TooltipProvider>
      </AccessibilityProvider>
    </ThemeProvider>
  );
}
