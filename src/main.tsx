import 'modern-normalize';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './shared/config/global.css';
import ModalFormPage from './pages/modal-page';
import { OverlayProvider } from 'overlay-kit';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OverlayProvider>
      <ModalFormPage />
    </OverlayProvider>
  </StrictMode>,
);
