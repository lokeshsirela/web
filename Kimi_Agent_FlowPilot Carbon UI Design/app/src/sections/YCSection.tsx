import { useInView } from '@/hooks/useInView';

export default function YCSection() {
  const [sectionRef, inView] = useInView<HTMLElement>();

  return (
    <section ref={sectionRef} className="py-16 lg:py-20 border-y border-[var(--fp-border)]"
      style={{ background: 'var(--fp-bg)' }}>
      <div className="max-w-[600px] mx-auto px-6 text-center">
        {/* YC Badge */}
        <div
          className={`flex justify-center mb-4 transition-all duration-500 ${
            inView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        >
          <div className="w-16 h-16 rounded bg-[var(--fp-yc-orange)] flex items-center justify-center">
            <svg viewBox="0 0 32 32" className="w-8 h-8">
              <text x="16" y="22" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="IBM Plex Sans, sans-serif">Y</text>
            </svg>
          </div>
        </div>

        <h2
          className={`text-xl lg:text-2xl font-normal text-[var(--fp-text)] mb-4 transition-all duration-500 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
          style={{ transitionDelay: inView ? '100ms' : '0ms' }}
        >
          Backed by Y Combinator
        </h2>

        <p
          className={`text-[var(--fp-text-secondary)] leading-relaxed max-w-[500px] mx-auto mb-6 transition-all duration-500 ${
            inView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: inView ? '200ms' : '0ms' }}
        >
          Y Combinator's backing reflects confidence in our product, team, and market opportunity. It means we're building something that matters — with the support of one of the world's most selective startup accelerators.
        </p>

        {/* Credibility tags */}
        <div
          className={`flex flex-wrap justify-center gap-3 transition-all duration-400 ${
            inView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: inView ? '300ms' : '0ms' }}
        >
          {['W24 Batch', '$2.5M Seed', 'San Francisco'].map(tag => (
            <span key={tag} className="px-3 py-1 rounded-full text-xs bg-[var(--fp-secondary)]/40 text-[var(--fp-text)]">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
