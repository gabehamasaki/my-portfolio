import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { startTheme } from 'hamasakis-ui/theme';
import './i18n';
import './styles/index.css';
import App from './App';

startTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
