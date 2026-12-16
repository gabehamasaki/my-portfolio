import { useState } from 'react';
import { Moon, Sun, Menu } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from 'hamasakis-ui/button';
import { Sheet, SheetContent, SheetTrigger } from 'hamasakis-ui/sheet';
import { useThemeContext } from 'hamasakis-ui/theme-provider';
import { LogoCompact } from '@/components/common/Logo';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { PaletteSwitcher } from '@/components/common/PaletteSwitcher';
import { AccessibilityMenu } from '@/components/common/Accessibility';

const NAV_SECTIONS = ['home', 'about', 'experience', 'projects', 'contact'] as const;

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const { t } = useTranslation();
  const [theme, chooseTheme] = useThemeContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isDark = theme === 'dark';
  const toggleTheme = () => chooseTheme(isDark ? 'light' : 'dark');

  const handleNavigate = (section: string) => {
    onNavigate(section);
    setIsMenuOpen(false);
  };

  return (
    <nav aria-label={t('a11y.mainNav')} className="fixed top-0 z-50 w-full border-b-[3px] border-line bg-bar">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
        <button onClick={() => handleNavigate('home')} className="cursor-pointer text-text">
          <LogoCompact />
          <span className="sr-only">{t('nav.home')}</span>
        </button>

        <div className="hidden md:flex items-center gap-2">
          {NAV_SECTIONS.map((section) => (
            <Button
              key={section}
              size="sm"
              variant={activeSection === section ? 'primary' : 'ghost'}
              onClick={() => handleNavigate(section)}
              aria-current={activeSection === section ? 'true' : undefined}
              className="uppercase tracking-wider"
            >
              {t(`nav.${section}`)}
            </Button>
          ))}

          <div className="flex items-center gap-2 pl-4 ml-2 border-l-[3px] border-line">
            <LanguageSwitcher />
            <PaletteSwitcher />
            <AccessibilityMenu />
            <Button icon onClick={toggleTheme} aria-label={t('a11y.toggleTheme')} title={t('a11y.toggleTheme')}>
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher />
          <PaletteSwitcher />
          <AccessibilityMenu />
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button icon aria-label={t('a11y.openMenu')}>
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" title="Menu">
              <div className="flex flex-col gap-2">
                {NAV_SECTIONS.map((section) => (
                  <Button
                    key={section}
                    variant={activeSection === section ? 'primary' : 'default'}
                    onClick={() => handleNavigate(section)}
                    className="text-left"
                  >
                    {t(`nav.${section}`)}
                  </Button>
                ))}
              </div>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-sm uppercase tracking-wider text-soft">{t('a11y.theme')}</span>
                <Button onClick={toggleTheme} className="flex items-center gap-2">
                  {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  {isDark ? t('a11y.light') : t('a11y.dark')}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
