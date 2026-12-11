import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App, { preloadRoute } from './App.tsx';
import './index.css';

// Wait for the page's code so the prebuilt HTML stays on screen until React can draw the same page.
preloadRoute(window.location.pathname).finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
