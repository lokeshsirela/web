import { Plug, Brain, Search, Lightbulb, ChevronRight } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const steps = [
  {
    num: '01',
    icon: Plug,
    title: 'Connect your tools',
    description: 'Link GitHub, Jira, Slack, Linear, Notion, and more in under 5 minutes. No code changes required.',
  },
  {
    num: '02',
    icon: Brain,
    title: 'AI analyzes workflows',
    description: 'Our models process commit patterns, ticket velocity, communication signals, and documentation to build a holistic view of project health.',
  },
  {
    num: '03',
    icon: Search,
    title: 'Detect risks early',
    description: 'FlowPilot identifies bottlenecks, scope creep, and delivery risks days or weeks before they impact your timeline.',
  },
  {
    num: '04',
    icon: Lightbulb,
    title: 'Get actionable recommendations',
    description: 'Receive prioritized, context-aware suggestions — from scope adjustments to team reallocations — that actually help you ship on time.',
  },
];

export default function SolutionSection() {
  const [sectionRef, inView] = useInView<HTMLElement>();

  return (
    <section id="solutions" ref={sectionRef} className="py-20 lg:py-[120px] border-t border-[var(--fp-border)]"
      style={{ background: 'var(--fp-surface)' }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div
          className={`max-w-[700px] transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal leading-[1.2] text-[var(--fp-text)]">
            FlowPilot connects the dots across your entire engineering workflow
          </h2>
          <p className="mt-4 text-lg text-[var(--fp-text-secondary)] leading-relaxed">
            In minutes, FlowPilot integrates with the tools your team already uses. Our AI engine continuously analyzes workflows, detects patterns, and surfaces risks — so you can act before deadlines slip.
          </p>
        </div>

        {/* Step cards */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              <div
                className={`relative bg-[var(--fp-bg)] border border-[var(--fp-border)] rounded p-6 transition-all duration-500
                  hover:border-[var(--fp-primary)]/30 group ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: inView ? `${150 + i * 150}ms` : '0ms' }}
              >
                <span className="font-mono text-xs font-medium text-[var(--fp-primary)] mb-3 block">{step.num}</span>
                <div className="w-10 h-10 rounded flex items-center justify-center mb-3 bg-[var(--fp-primary)]/5 
                  group-hover:scale-110 transition-transform duration-200">
                  <step.icon size={20} className="text-[var(--fp-primary)]" />
                </div>
                <h3 className="text-base font-semibold text-[var(--fp-text)] mb-2">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--fp-text-secondary)]">{step.description}</p>
              </div>
              {/* Arrow between cards - desktop only */}
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-3 z-10 transform -translate-y-1/2">
                  <ChevronRight size={20} className="text-[var(--fp-text-tertiary)]" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Solution illustration */}
        <div
          className={`mt-12 flex justify-center transition-all duration-700 ${
            inView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{ transitionDelay: inView ? '900ms' : '0ms' }}
        >
          <img
            src="/images/solution-illustration.png"
            alt="FlowPilot central hub connecting GitHub, Jira, Slack, Linear, Notion, and GitLab"
            className="max-w-[500px] w-full h-auto"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
