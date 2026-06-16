import { useEffect, useState } from 'react';

export function useKeyShortcut(key: string, meta = true) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const isMeta = meta ? (e.metaKey || e.ctrlKey) : true;
      if (isMeta && e.key === key && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        setActive(prev => !prev);
      }
      if (e.key === 'Escape') {
        setActive(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [key, meta]);

  return { active, setActive };
}
