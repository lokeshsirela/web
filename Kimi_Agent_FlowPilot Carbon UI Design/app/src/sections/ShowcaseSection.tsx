import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const tabs = [
  {
    id: 'risk',
    label: 'Risk Detection',
    title: 'Catch risks before they become blockers',
    description: "FlowPilot's AI continuously monitors your projects for early warning signs — declining velocity, growing PR backlogs, communication gaps, and scope changes. Each risk is scored by severity and impact, with clear recommendations for mitigation.",
    image: '/images/risk-dashboard.jpg',
    metrics: [
      'Average risk detection: 8.3 days earlier',
      'False positive rate: under 5%',
      'Top risk categories auto-identified',
    ],
  },
  {
    id: 'sprint',
    label: 'Sprint Health',
    title: 'Sprint health at a glance',
    description: 'Real-time visibility into sprint progress, team capacity, and blocker status. Know if your sprint is on track without chasing status updates.',
    image: '/images/sprint-dashboard.jpg',
    metrics: [
      'Live burndown and velocity tracking',
      'Capacity vs. commitment analysis',
      'Blocker resolution time trends',
    ],
  },
  {
    id: 'forecast',
    label: 'Delivery Forecast',
    title: 'Predict delivery with confidence',
    description: 'Monte Carlo simulation and historical pattern analysis give you data-driven delivery forecasts. See probability distributions for completion dates and adjust plans with statistical confidence.',
    image: '/images/forecast-dashboard.jpg',
    metrics: [
      'Forecast accuracy: ±3 days for 2-week sprints',
      'Monte Carlo simulation with 10,000 runs',
      'What-if scenario planning',
    ],
  },
  {
    id: 'reports',
    label: 'Auto Reports',
    title: 'Reports that write themselves',
    description: 'Generate and deliver stakeholder reports automatically. Choose from templates or build custom reports, schedule weekly delivery, and let FlowPilot compile the data while you focus on shipping.',
    image: '/images/reports-dashboard.jpg',
    metrics: [
      '10+ pre-built report templates',
      'Scheduled Slack/email delivery',
      'Executive summary auto-generated',
    ],
  },
];

export default function ShowcaseSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [sectionRef, inView] = useInView<HTMLElement>();
  const current = tabs[activeTab];

  return (
    <section ref={sectionRef} className="py-20 lg:py-[120px] border-y border-[var(--fp-border)]"
      style={{ background: 'var(--fp-surface)' }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div
          className={`max-w-[700px] mb-12 transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal leading-[1.2] text-[var(--fp-text)]">
            See FlowPilot in action
          </h2>
          <p className="mt-4 text-lg text-[var(--fp-text-secondary)] leading-relaxed">
            Explore the modules that power your team's delivery intelligence.
          </p>
        </div>

        {/* Tab bar */}
        <div
          className={`flex gap-1 border-b border-[var(--fp-border)] overflow-x-auto scrollbar-hide mb-8 transition-all duration-400 ${
            inView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: inView ? '100ms' : '0ms' }}
        >
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(i)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors duration-200 cursor-pointer ${
                activeTab === i
                  ? 'border-[var(--fp-primary)] text-[var(--fp-text)]'
                  : 'border-transparent text-[var(--fp-text-secondary)] hover:text-[var(--fp-text)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="grid lg:grid-cols-[3fr_2fr] gap-8 lg:gap-12 items-center">
          {/* Screenshot */}
          <div className="relative lg:[perspective:1000px]">
            <div className="rounded bg-[var(--fp-bg)] shadow-card-hover border border-[var(--fp-border)] overflow-hidden
              transition-transform duration-700 hover:[transform:rotateY(0deg)] lg:[transform:rotateY(-2deg)]">
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[var(--fp-border)]">
                <div className="w-2 h-2 rounded-full bg-[var(--fp-text-tertiary)] opacity-40" />
                <div className="w-2 h-2 rounded-full bg-[var(--fp-text-tertiary)] opacity-40" />
                <div className="w-2 h-2 rounded-full bg-[var(--fp-text-tertiary)] opacity-40" />
              </div>
              <img
                key={current.id}
                src={current.image}
                alt={`${current.label} dashboard`}
                className="w-full h-auto animate-fade-in"
                loading="lazy"
              />
            </div>
          </div>

          {/* Description */}
          <div className="animate-fade-in">
            <h3 className="text-xl lg:text-2xl font-normal text-[var(--fp-text)] mb-4">{current.title}</h3>
            <p className="text-[var(--fp-text-secondary)] leading-relaxed mb-6">{current.description}</p>
            <ul className="space-y-3">
              {current.metrics.map(m => (
                <li key={m} className="flex items-start gap-2 text-sm text-[var(--fp-text-secondary)]">
                  <CheckCircle size={16} className="text-[var(--fp-success)] shrink-0 mt-0.5" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
