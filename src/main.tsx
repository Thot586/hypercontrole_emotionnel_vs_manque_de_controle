import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Le socle commun d'abord (copie de vendor/socle, jamais modifiée à la main), puis les feuilles du site.
import '../vendor/socle/polices/polices.css';
import '../vendor/socle/jetons.css';
import '../vendor/socle/base.css';
import '../vendor/socle/luxe.css';
import '../vendor/socle/luxe-nuit.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/print.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
