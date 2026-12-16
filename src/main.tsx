import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { startTheme } from 'hamasakis-ui/theme';
import { startAccessibilityPrefs } from '@/components/common/Accessibility';
import './i18n';
import './styles/index.css';
import App from './App';

startTheme();
startAccessibilityPrefs();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
