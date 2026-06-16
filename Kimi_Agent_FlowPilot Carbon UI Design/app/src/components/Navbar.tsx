import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Sun, Moon, Command } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useKeyShortcut } from '@/hooks/useKeyShortcut';
import Button from './Button';

const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#faq' },
  { label: 'About', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onCommandPalette }: { onCommandPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { theme, toggleTheme } = useTheme();
  const { active: cmdActive } = useKeyShortcut('k');

  useEffect(() => {
    if (cmdActive) onCommandPalette();
  }, [cmdActive, onCommandPalette]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    const sections = navLinks.map(l => l.href.slice(1)).filter(Boolean);
    const observers: IntersectionObserver[] = [];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const scrollTo = useCallback((href: string) => {
    setMobileOpen(false);
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      const navHeight = 64;
      const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--fp-surface)]/95 backdrop-blur-xl shadow-nav'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-full px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 relative">
              <svg viewBox="0 0 28 28" fill="none" className="w-full h-full">
                <path d="M14 2L26 14L14 26L2 14L14 2Z" fill="var(--fp-primary)" opacity="0.2"/>
                <path d="M14 6L22 14L14 22L6 14L14 6Z" fill="var(--fp-primary)" opacity="0.5"/>
                <path d="M14 10L18 14L14 18L10 14L14 10Z" fill="var(--fp-primary)"/>
              </svg>
            </div>
            <span className="font-semibold text-[var(--fp-text)] text-lg hidden sm:inline">FlowPilot</span>
            <span className="text-[10px] font-semibold text-[var(--fp-yc-orange)] ml-1 hidden sm:inline">YC '25</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`relative px-3 py-2 text-sm transition-colors duration-200 cursor-pointer rounded
                  ${activeSection === link.href.slice(1)
                    ? 'text-[var(--fp-text)]'
                    : 'text-[var(--fp-text-secondary)] hover:text-[var(--fp-text)]'
                  }`}
              >
                {link.label}
                {activeSection === link.href.slice(1) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--fp-primary)]" />
                )}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={onCommandPalette}
              className="hidden md:flex items-center gap-1 px-2 py-1.5 text-xs text-[var(--fp-text-tertiary)] 
                border border-[var(--fp-border)] rounded hover:border-[var(--fp-primary)]/30 transition-colors cursor-pointer"
              aria-label="Open command palette"
            >
              <Command size={12} />
              <span>⌘K</span>
            </button>

            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded flex items-center justify-center text-[var(--fp-text-secondary)]
                hover:bg-[var(--fp-primary)]/5 transition-colors cursor-pointer"
              aria-label="Toggle theme"
              aria-pressed={theme === 'dark'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Button
              variant="primary"
              size="small"
              className="hidden sm:inline-flex"
              onClick={() => scrollTo('#contact')}
            >
              Book Demo
            </Button>

            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-10 h-10 rounded flex items-center justify-center text-[var(--fp-text)]
                hover:bg-[var(--fp-primary)]/5 transition-colors cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-300 lg:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-[var(--fp-backdrop)] backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
        <div
          className={`absolute right-0 top-0 bottom-0 w-full max-w-sm bg-[var(--fp-surface)] shadow-modal
            transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between p-6 border-b border-[var(--fp-border)]">
            <span className="font-semibold text-[var(--fp-text)]">Menu</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-10 h-10 rounded flex items-center justify-center hover:bg-[var(--fp-primary)]/5 cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="p-6 flex flex-col gap-1">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-left px-4 py-3 text-lg text-[var(--fp-text)] hover:bg-[var(--fp-primary)]/5 rounded transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="absolute bottom-6 left-6 right-6">
            <Button variant="primary" className="w-full" onClick={() => scrollTo('#contact')}>
              Book Demo
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
