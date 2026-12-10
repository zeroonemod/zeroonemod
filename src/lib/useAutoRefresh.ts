import { useEffect, useRef } from 'react';

const EVERY_MS = 20_000;

/**
 * Keeps an open screen up to date without a manual reload: runs `refresh` every 20 seconds while
 * the tab is visible, and right away when you come back to the tab.
 */
export function useAutoRefresh(refresh: () => unknown) {
  const latest = useRef(refresh);
  latest.current = refresh;

  useEffect(() => {
    const run = () => {
      if (document.visibilityState === 'visible') void latest.current();
    };
    const timer = window.setInterval(run, EVERY_MS);
    window.addEventListener('focus', run);
    document.addEventListener('visibilitychange', run);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', run);
      document.removeEventListener('visibilitychange', run);
    };
  }, []);
}
