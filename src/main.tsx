import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { I18nProvider } from './lib/i18n';
import { mark } from './lib/perf';
import './index.css';

mark('JS yuklandi va ishga tushdi (main.tsx)');

// Modal yopilganda (history.back) sahifa oldingi scroll holatiga sakrab ketmasligi uchun
history.scrollRestoration = 'manual';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>,
);
