import { ThemeProvider } from 'hamasakis-ui/theme-provider';
import { TooltipProvider } from 'hamasakis-ui/tooltip';
import { useScrollToSection } from '@/hooks';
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
  const { activeSection, scrollToSection } = useScrollToSection();

  return (
    <div className="min-h-screen text-text relative overflow-hidden">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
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
      <TooltipProvider>
        <AppContent />
      </TooltipProvider>
    </ThemeProvider>
  );
}
