import {
  ShieldAlert, Activity, TrendingUp, LayoutDashboard,
  Bell, Search, FileText, BarChart3
} from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const features = [
  {
    icon: ShieldAlert,
    title: 'AI Risk Detection',
    description: 'Machine learning models analyze 50+ signals across your workflow to identify delivery risks before they impact your timeline.',
  },
  {
    icon: Activity,
    title: 'Sprint Health Monitoring',
    description: 'Real-time sprint dashboards show velocity trends, burndown progress, and capacity utilization at a glance.',
  },
  {
    icon: TrendingUp,
    title: 'Delivery Forecasting',
    description: 'Predict project completion dates with statistical confidence intervals. Know if you\'ll hit your deadline weeks in advance.',
  },
  {
    icon: LayoutDashboard,
    title: 'Executive Dashboards',
    description: 'Beautiful, shareable dashboards for leadership — project status, team performance, and risk summaries without manual assembly.',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Get notified about risks, blockers, and anomalies in Slack or email — only when it matters, never for noise.',
  },
  {
    icon: Search,
    title: 'Cross-tool Search',
    description: 'Search across GitHub, Jira, Slack, and documentation from one interface. Find any discussion, decision, or document instantly.',
  },
  {
    icon: FileText,
    title: 'Automated Reports',
    description: 'Weekly and on-demand status reports auto-generated and delivered to stakeholders. Zero manual work required.',
  },
  {
    icon: BarChart3,
    title: 'Team Analytics',
    description: 'Understand team patterns — cycle time, review velocity, work-in-progress limits, and throughput — with actionable benchmarks.',
  },
];

export default function FeaturesSection() {
  const [sectionRef, inView] = useInView<HTMLElement>();

  return (
    <section id="features" ref={sectionRef} className="py-20 lg:py-[120px]" style={{ background: 'var(--fp-bg)' }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div
          className={`max-w-[700px] mb-12 transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal leading-[1.2] text-[var(--fp-text)]">
            Everything your team needs to ship with confidence
          </h2>
          <p className="mt-4 text-lg text-[var(--fp-text-secondary)] leading-relaxed">
            Eight powerful capabilities. One intelligent platform. No more tool-hopping.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`bg-[var(--fp-surface)] border border-[var(--fp-border)] rounded p-6 transition-all duration-500
                hover:shadow-card-hover hover:border-[var(--fp-primary)]/20 group ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: inView ? `${i * 80}ms` : '0ms' }}
            >
              <div className="w-12 h-12 rounded flex items-center justify-center mb-4 bg-[var(--fp-secondary)]/60
                group-hover:bg-[var(--fp-secondary)] transition-colors duration-200">
                <feature.icon size={24} className="text-[var(--fp-primary)] group-hover:scale-110 transition-transform duration-200" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--fp-text)] mb-2">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--fp-text-secondary)]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
