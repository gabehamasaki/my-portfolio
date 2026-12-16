import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';

export const TEXT_SCALES = [1, 1.15, 1.3] as const;

export interface AccessibilityPrefs {
  textScale: (typeof TEXT_SCALES)[number];
  readableFont: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
  underlineLinks: boolean;
}

const STORAGE_KEY = 'a11y-prefs';

const DEFAULT_PREFS: AccessibilityPrefs = {
  textScale: 1,
  readableFont: false,
  highContrast: false,
  reduceMotion: false,
  underlineLinks: false,
};

function readStoredPrefs(): AccessibilityPrefs {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return { ...DEFAULT_PREFS, ...stored };
  } catch {
    return DEFAULT_PREFS;
  }
}

function setAttribute(name: string, value: string | false) {
  const root = document.documentElement;
  if (value === false) {
    root.removeAttribute(name);
    return;
  }
  root.setAttribute(name, value);
}

/** Reflete as preferências no <html>; o hamasakis-ui lê esses atributos (data-*, --font-scale). */
function applyPrefs(prefs: AccessibilityPrefs) {
  document.documentElement.style.setProperty('--font-scale', String(prefs.textScale));
  setAttribute('data-font', prefs.readableFont && 'readable');
  setAttribute('data-contrast', prefs.highContrast && 'more');
  setAttribute('data-motion', prefs.reduceMotion && 'reduce');
  setAttribute('data-links', prefs.underlineLinks && 'underline');
}

/** Chamado antes do primeiro render para não piscar com as preferências padrão. */
export function startAccessibilityPrefs() {
  applyPrefs(readStoredPrefs());
}

interface AccessibilityContextValue {
  prefs: AccessibilityPrefs;
  update: (changes: Partial<AccessibilityPrefs>) => void;
  reset: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState(readStoredPrefs);

  useEffect(() => {
    applyPrefs(prefs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  }, [prefs]);

  const value: AccessibilityContextValue = {
    prefs,
    update: (changes) => setPrefs((current) => ({ ...current, ...changes })),
    reset: () => setPrefs(DEFAULT_PREFS),
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {/* "user" segue o sistema; "always" desliga as animações do motion quando a pessoa pede. */}
      <MotionConfig reducedMotion={prefs.reduceMotion ? 'always' : 'user'}>{children}</MotionConfig>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error('useAccessibility must be used inside AccessibilityProvider');
  return context;
}
