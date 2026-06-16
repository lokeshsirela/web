import { Check } from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import Button from '@/components/Button';

export default function FinalCTASection() {
  const [sectionRef, inView] = useInView<HTMLElement>();

  return (
    <section id="contact" ref={sectionRef} className="py-20 lg:py-[120px] border-t border-[var(--fp-border)] relative overflow-hidden"
      style={{ background: 'var(--fp-surface)' }}>
      {/* Background illustration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.03]">
        <img
          src="/images/cta-background.jpg"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-[700px] mx-auto px-6 text-center relative">
        <h2
          className={`text-2xl sm:text-3xl lg:text-[2.25rem] font-normal leading-[1.2] text-[var(--fp-text)] transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Ready to ship with confidence?
        </h2>

        <p
          className={`mt-4 text-lg text-[var(--fp-text-secondary)] leading-relaxed max-w-[560px] mx-auto transition-all duration-500 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
          style={{ transitionDelay: inView ? '100ms' : '0ms' }}
        >
          Join hundreds of engineering teams who've replaced status meetings with real-time intelligence. Get started in minutes — no credit card required.
        </p>

        <div
          className={`mt-8 flex flex-col sm:flex-row gap-4 justify-center transition-all duration-500 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
          style={{ transitionDelay: inView ? '200ms' : '0ms' }}
        >
          <Button variant="primary" size="large">Start Free Trial</Button>
          <Button variant="secondary" size="large">Book Demo</Button>
        </div>

        <div
          className={`mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 transition-all duration-400 ${
            inView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: inView ? '300ms' : '0ms' }}
        >
          {['No credit card required', '14-day free trial', 'Setup in under 5 minutes'].map(item => (
            <div key={item} className="flex items-center gap-1.5 text-xs text-[var(--fp-text-tertiary)]">
              <Check size={14} className="text-[var(--fp-success)]" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
