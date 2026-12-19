import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/great-vibes/400.css';
import '@fontsource/mrs-saint-delafield/400.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import App from './App';
import { I18nProvider } from './i18n/I18nContext';
import { RING } from './config';

// Geometry shared with the CSS (single source of truth: config.js)
document.documentElement.style.setProperty('--ring', String(RING));

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </React.StrictMode>
);
