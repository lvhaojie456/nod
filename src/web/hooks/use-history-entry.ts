import { useEffect, useRef } from 'react';

export function useHistoryEntry(id: string, open: boolean, onBack: () => void) {
  const latest = useRef({ open, onBack });
  latest.current = { open, onBack };
  useEffect(() => {
    if (!open) return;
    const entered = () => window.history.state?.nodEntry === id;
    if (!entered()) window.history.pushState({ nodEntry: id }, '');
    const path = window.location.pathname;
    let inside = true;
    const update = () => {
      const left = inside && !entered();
      inside = entered();
      if (left && window.location.pathname === path) latest.current.onBack();
    };
    window.addEventListener('popstate', update);
    return () => {
      window.removeEventListener('popstate', update);
      if (!latest.current.open && entered()) window.history.back();
    };
  }, [id, open]);
}
