import { useEffect, useRef } from 'react';
import { PlayCircle, AlertTriangle, TrendingDown } from 'lucide-react';
import Button from '@/components/Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const trustedLogos = ['Meridian', 'CloudScale', 'FinLink', 'NexGen', 'BuildStack', 'DataFlow'];

export default function HeroSection() {
  const reduced = useReducedMotion();
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const left = leftRef.current;
    const right = rightRef.current;
    const overlay = overlayRef.current;
    if (!left || !right || !overlay) return;

    const children = left.querySelectorAll('.hero-animate');
    children.forEach((el, i) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(20px)';
      htmlEl.style.transition = `opacity 0.6s ease-out ${0.2 + i * 0.2}s, transform 0.6s ease-out ${0.2 + i * 0.2}s`;
    });

    right.style.opacity = '0';
    right.style.transform = 'translateY(30px) scale(0.98)';
    right.style.transition = 'opacity 0.8s ease-out 0.4s, transform 0.8s ease-out 0.4s';

    overlay.style.opacity = '0';
    overlay.style.transform = 'translateX(40px)';
    overlay.style.transition = 'opacity 0.6s ease-out 1.0s, transform 0.6s ease-out 1.0s';

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        children.forEach(el => {
          (el as HTMLElement).style.opacity = '1';
          (el as HTMLElement).style.transform = 'translateY(0)';
        });
        right.style.opacity = '1';
        right.style.transform = 'translateY(0) scale(1)';
        overlay.style.opacity = '1';
        overlay.style.transform = 'translateX(0)';
      });
    });

    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-16 overflow-hidden"
      style={{ background: 'var(--fp-bg)' }}>
      {/* Subtle radial gradient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(15, 98, 254, 0.04) 0%, transparent 60%)' }} />

      <div className="max-w-[1280px] mx-auto px-6 w-full py-12 lg:py-0">
        <div className="grid lg:grid-cols-[45%_55%] gap-12 lg:gap-8 items-center">
          {/* Left column */}
          <div ref={leftRef} className="order-2 lg:order-1">
            {/* YC Badge */}
            <div className="hero-animate inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
              style={{ background: 'var(--fp-yc-orange)' }}>
              <span className="text-white text-xs font-bold">YC</span>
              <span className="text-white/90 text-xs">Backed by Y Combinator</span>
            </div>

            {/* Headline */}
            <h1 className="hero-animate text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.1] tracking-tight text-[var(--fp-text)]">
              Know project risks before they become delays
            </h1>

            {/* Supporting copy */}
            <p className="hero-animate mt-8 text-lg lg:text-xl leading-relaxed text-[var(--fp-text-secondary)] max-w-[520px]">
              FlowPilot connects your engineering tools and uses AI to detect bottlenecks, predict risks, and recommend actions — so your team ships faster with less manual work.
            </p>

            {/* CTAs */}
            <div className="hero-animate mt-8 flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="large">Start Free Trial</Button>
              <Button variant="secondary" size="large" className="gap-2">
                <PlayCircle size={20} />
                Watch Demo
              </Button>
            </div>

            {/* Trusted by */}
            <div className="hero-animate mt-12">
              <p className="text-xs text-[var(--fp-text-tertiary)] mb-3">Trusted by fast-moving teams</p>
              <div className="flex flex-wrap gap-6">
                {trustedLogos.map(name => (
                  <span key={name} className="text-sm font-medium text-[var(--fp-text-tertiary)] opacity-50 hover:opacity-80 transition-opacity">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column - Dashboard mockup */}
          <div className="order-1 lg:order-2 relative" ref={rightRef}>
            <div className="relative lg:[perspective:1000px]">
              <div className="rounded bg-[var(--fp-surface)] shadow-card-hover border border-[var(--fp-border)] overflow-hidden
                transition-transform duration-700 hover:[transform:rotateY(0deg)_rotateX(0deg)]
                lg:[transform:rotateY(-3deg)_rotateX(2deg)]">
                {/* Browser chrome */}
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[var(--fp-border)]">
                  <div className="w-2.5 h-2.5 rounded-full bg-[var(--fp-text-tertiary)] opacity-40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[var(--fp-text-tertiary)] opacity-40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[var(--fp-text-tertiary)] opacity-40" />
                </div>
                <img
                  src="/images/hero-dashboard.jpg"
                  alt="FlowPilot Dashboard showing project health overview with velocity charts and risk alerts"
                  className="w-full h-auto"
                  loading="eager"
                />
              </div>

              {/* Floating metrics overlay */}
              <div
                ref={overlayRef}
                className="absolute -bottom-4 -right-2 lg:right-4 bg-[var(--fp-surface)] rounded shadow-card-hover 
                  border-l-[3px] border-l-[var(--fp-danger)] p-4 max-w-[240px] animate-float"
              >
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle size={14} className="text-[var(--fp-danger)]" />
                  <span className="text-xs font-medium text-[var(--fp-danger)]">Risk Alert</span>
                </div>
                <p className="text-xs text-[var(--fp-text)] font-medium">Sprint velocity declining</p>
                <div className="mt-2 flex items-center gap-1">
                  <TrendingDown size={12} className="text-[var(--fp-danger)]" />
                  <svg viewBox="0 0 80 24" className="w-full h-6">
                    <polyline
                      points="0,4 12,6 24,8 36,12 48,14 60,18 72,20 80,22"
                      fill="none"
                      stroke="var(--fp-danger)"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
