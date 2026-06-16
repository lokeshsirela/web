import { useState, useEffect, useRef, useCallback } from 'react';
import { Search, LayoutDashboard, FileText, HelpCircle, Mail, Zap, Play, ExternalLink } from 'lucide-react';

interface CommandItem {
  id: string;
  label: string;
  category: string;
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    onClose();
  }, [onClose]);

  const commands: CommandItem[] = [
    { id: 'nav-product', label: 'Go to Product', category: 'Navigate', icon: <LayoutDashboard size={16} />, action: () => scrollTo('product') },
    { id: 'nav-features', label: 'Go to Features', category: 'Navigate', icon: <LayoutDashboard size={16} />, action: () => scrollTo('features') },
    { id: 'nav-solutions', label: 'Go to Solutions', category: 'Navigate', icon: <LayoutDashboard size={16} />, action: () => scrollTo('solutions') },
    { id: 'nav-pricing', label: 'Go to Pricing', category: 'Navigate', icon: <LayoutDashboard size={16} />, action: () => scrollTo('pricing') },
    { id: 'nav-faq', label: 'Go to FAQ', category: 'Navigate', icon: <LayoutDashboard size={16} />, action: () => scrollTo('faq') },
    { id: 'res-docs', label: 'Documentation', category: 'Resources', icon: <FileText size={16} />, action: () => { onClose(); } },
    { id: 'res-help', label: 'Help Center', category: 'Resources', icon: <HelpCircle size={16} />, action: () => { onClose(); } },
    { id: 'act-demo', label: 'Watch Demo', category: 'Actions', icon: <Play size={16} />, action: () => scrollTo('product') },
    { id: 'act-trial', label: 'Start Free Trial', category: 'Actions', icon: <Zap size={16} />, action: () => scrollTo('contact') },
    { id: 'act-contact', label: 'Contact Sales', category: 'Actions', icon: <Mail size={16} />, action: () => scrollTo('contact') },
  ];

  const filtered = query.trim()
    ? commands.filter(c => c.label.toLowerCase().includes(query.toLowerCase()))
    : commands;

  const grouped = filtered.reduce<Record<string, CommandItem[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const flatItems = Object.values(grouped).flat();

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, flatItems.length - 1)); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); return; }
      if (e.key === 'Enter') { flatItems[selected]?.action(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, flatItems, selected, onClose]);

  useEffect(() => {
    if (flatItems[selected] && listRef.current) {
      const el = listRef.current.querySelector(`[data-index="${selected}"]`);
      el?.scrollIntoView({ block: 'nearest' });
    }
  }, [selected, flatItems]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center pt-[20vh]" onClick={onClose}>
      <div className="absolute inset-0 bg-[var(--fp-backdrop)] backdrop-blur-sm" />
      <div
        className="relative w-full max-w-xl mx-4 bg-[var(--fp-surface)] rounded shadow-modal overflow-hidden animate-scale-in"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--fp-border)]">
          <Search size={18} className="text-[var(--fp-text-tertiary)] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search commands..."
            className="flex-1 bg-transparent text-[var(--fp-text)] placeholder:text-[var(--fp-text-tertiary)] outline-none text-sm"
          />
          <kbd className="hidden sm:inline-flex px-1.5 py-0.5 text-[10px] font-mono border border-[var(--fp-border)] rounded text-[var(--fp-text-tertiary)]">ESC</kbd>
        </div>
        <div ref={listRef} className="max-h-[320px] overflow-y-auto p-2">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--fp-text-tertiary)]">
                {category}
              </div>
              {items.map((item) => {
                const idx = flatItems.indexOf(item);
                return (
                  <button
                    key={item.id}
                    data-index={idx}
                    onClick={item.action}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors cursor-pointer ${
                      selected === idx
                        ? 'bg-[var(--fp-primary)] text-white'
                        : 'text-[var(--fp-text)] hover:bg-[var(--fp-primary)]/5'
                    }`}
                  >
                    <span className={selected === idx ? 'text-white' : 'text-[var(--fp-text-tertiary)]'}>
                      {item.icon}
                    </span>
                    <span className="flex-1 text-left">{item.label}</span>
                    <ExternalLink size={12} className={selected === idx ? 'text-white/60' : 'text-[var(--fp-text-tertiary)]'} />
                  </button>
                );
              })}
            </div>
          ))}
          {flatItems.length === 0 && (
            <div className="px-3 py-8 text-center text-sm text-[var(--fp-text-tertiary)]">
              No results found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
