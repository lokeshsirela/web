import { useState, useEffect } from 'react';
import Button from './Button';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [dismissing, setDismissing] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem('flowpilot-cookies');
    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismiss = () => {
    setDismissing(true);
    setTimeout(() => {
      localStorage.setItem('flowpilot-cookies', 'true');
      setVisible(false);
    }, 300);
  };

  if (!visible) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-[90] bg-[var(--fp-surface)] border-t border-[var(--fp-border)] px-6 py-4
        transition-all duration-300 ${dismissing ? 'opacity-0 translate-y-5' : 'opacity-100 translate-y-0'}`}
    >
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[var(--fp-text-secondary)] text-center sm:text-left">
          We use cookies to improve your experience.
        </p>
        <div className="flex gap-3">
          <Button variant="primary" size="small" onClick={dismiss}>Accept</Button>
          <Button variant="ghost" size="small" onClick={dismiss}>Customize</Button>
        </div>
      </div>
    </div>
  );
}
