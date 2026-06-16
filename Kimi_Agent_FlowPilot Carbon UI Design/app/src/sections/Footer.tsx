import { Github, Twitter, Linkedin } from 'lucide-react';
import Button from '@/components/Button';

const linkColumns = [
  {
    header: 'Product',
    links: ['Features', 'Pricing', 'API', 'Integrations', 'Security'],
  },
  {
    header: 'Solutions',
    links: ['Engineering Teams', 'Product Managers', 'Engineering Leaders', 'Startups', 'Enterprise'],
  },
  {
    header: 'Resources',
    links: ['Blog', 'Documentation', 'Changelog', 'Status', 'Support'],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--fp-border)]" style={{ background: 'var(--fp-bg)' }}>
      <div className="max-w-[1280px] mx-auto px-6 pt-16 pb-0">
        {/* Main footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 pb-12">
          {/* Logo column */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7">
                <svg viewBox="0 0 28 28" fill="none" className="w-full h-full">
                  <path d="M14 2L26 14L14 26L2 14L14 2Z" fill="var(--fp-primary)" opacity="0.2"/>
                  <path d="M14 6L22 14L14 22L6 14L14 6Z" fill="var(--fp-primary)" opacity="0.5"/>
                  <path d="M14 10L18 14L14 18L10 14L14 10Z" fill="var(--fp-primary)"/>
                </svg>
              </div>
              <span className="font-semibold text-[var(--fp-text)]">FlowPilot</span>
            </a>
            <p className="text-sm text-[var(--fp-text-tertiary)] mb-2">
              AI-powered workflow intelligence.
            </p>
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold text-white" style={{ background: 'var(--fp-yc-orange)' }}>YC</span>
              <span className="text-xs text-[var(--fp-text-tertiary)]">Backed by Y Combinator</span>
            </div>
          </div>

          {/* Link columns */}
          {linkColumns.map(col => (
            <div key={col.header}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.05em] text-[var(--fp-text)] mb-4">
                {col.header}
              </h4>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link}>
                    <span className="text-sm text-[var(--fp-text-secondary)] hover:text-[var(--fp-primary)] transition-colors cursor-pointer">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-[var(--fp-border)] py-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <div className="text-sm font-medium text-[var(--fp-text)] mb-1">Stay updated</div>
              <p className="text-sm text-[var(--fp-text-secondary)]">
                Get product updates and engineering insights delivered to your inbox.
              </p>
            </div>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 bg-[var(--fp-surface)] border border-[var(--fp-border)] rounded text-sm
                  text-[var(--fp-text)] placeholder:text-[var(--fp-text-tertiary)] outline-none
                  focus:border-[var(--fp-primary)] w-48 sm:w-64"
              />
              <Button variant="primary" size="small">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--fp-border)] py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ background: 'var(--fp-surface)' }}>
          <p className="text-xs text-[var(--fp-text-tertiary)]">
            &copy; 2025 FlowPilot, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Careers', 'Contact'].map(link => (
              <span key={link} className="text-xs text-[var(--fp-text-tertiary)] hover:text-[var(--fp-text-secondary)] transition-colors cursor-pointer">
                {link}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {[Github, Twitter, Linkedin].map((Icon, i) => (
              <span key={i} className="text-[var(--fp-text-tertiary)] hover:text-[var(--fp-text)] transition-colors cursor-pointer">
                <Icon size={18} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
