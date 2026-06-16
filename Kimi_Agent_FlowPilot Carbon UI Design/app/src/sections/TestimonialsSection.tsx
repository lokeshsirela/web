import { useInView } from '@/hooks/useInView';

const testimonials = [
  {
    quote: "FlowPilot caught a scope creep risk two weeks before it would have blown our Q3 deadline. That single alert saved us months of replanning.",
    name: "Sarah Chen",
    role: "VP of Engineering",
    company: "Meridian Health Tech",
    avatar: "/images/avatar-sarah.jpg",
    initials: "SC",
  },
  {
    quote: "We cut our weekly status meetings from 6 hours to 90 minutes. Everyone knows what's happening without the constant interruptions.",
    name: "Marcus Johnson",
    role: "Engineering Director",
    company: "CloudScale Systems",
    avatar: "/images/avatar-marcus.jpg",
    initials: "MJ",
  },
  {
    quote: "The delivery forecasts are scarily accurate. I now have confidence telling leadership exactly when features will ship — with data to back it up.",
    name: "Aisha Patel",
    role: "CTO",
    company: "FinLink",
    avatar: "/images/avatar-aisha.jpg",
    initials: "AP",
  },
];

const trustedCompanies = ['Stripe', 'Notion', 'Linear', 'Figma', 'Vercel', 'Shopify'];

export default function TestimonialsSection() {
  const [sectionRef, inView] = useInView<HTMLElement>();

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 lg:py-[120px] border-t border-[var(--fp-border)]"
      style={{ background: 'var(--fp-surface)' }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div
          className={`max-w-[700px] mb-12 transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal leading-[1.2] text-[var(--fp-text)]">
            Loved by engineering leaders
          </h2>
          <p className="mt-4 text-lg text-[var(--fp-text-secondary)] leading-relaxed">
            Here's what engineering managers and CTOs say about FlowPilot.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`bg-[var(--fp-bg)] border border-[var(--fp-border)] border-t-[3px] border-t-[var(--fp-primary)]
                rounded p-6 lg:p-8 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-0.5 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: inView ? `${150 + i * 150}ms` : '0ms' }}
            >
              <span className="text-4xl text-[var(--fp-primary)] leading-none">&ldquo;</span>
              <p className="text-[var(--fp-text)] leading-relaxed -mt-2">{t.quote}</p>

              <div className="mt-6 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="w-12 h-12 rounded-full items-center justify-center bg-[var(--fp-primary)] text-white font-semibold text-sm hidden">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-[var(--fp-text)] text-sm">{t.name}</div>
                  <div className="text-xs text-[var(--fp-text-secondary)]">{t.role}</div>
                  <div className="text-xs text-[var(--fp-text-tertiary)]">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trusted by */}
        <div
          className={`mt-16 text-center transition-all duration-500 ${
            inView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: inView ? '600ms' : '0ms' }}
        >
          <p className="text-xs text-[var(--fp-text-tertiary)] mb-6 tracking-wide uppercase">Trusted by teams at</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            {trustedCompanies.map(name => (
              <span key={name} className="text-base font-medium tracking-[0.1em] uppercase text-[var(--fp-text-tertiary)] opacity-40 hover:opacity-70 transition-opacity">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
