import { Layers, Clock, AlertTriangle, RefreshCw } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const problems = [
  {
    icon: Layers,
    iconBg: 'rgba(15, 98, 254, 0.08)',
    title: 'Work scattered across tools',
    description: 'Projects, tasks, and conversations live in GitHub, Jira, Slack, and documents. No single source of truth means context gets lost in the shuffle.',
  },
  {
    icon: Clock,
    iconBg: 'rgba(15, 98, 254, 0.08)',
    title: 'Hours spent chasing updates',
    description: 'Engineering managers spend 5-10 hours per week manually gathering project status, synthesizing updates, and creating reports for stakeholders.',
  },
  {
    icon: AlertTriangle,
    iconBg: 'rgba(241, 194, 27, 0.12)',
    title: 'Risks surface too late',
    description: 'By the time a delivery risk is visible in standups or retros, it\'s often too late to course-correct without scope changes or deadline slips.',
  },
  {
    icon: RefreshCw,
    iconBg: 'rgba(15, 98, 254, 0.08)',
    title: 'Context switching kills focus',
    description: 'Developers toggle between 5+ tools daily to find information, losing an average of 23 minutes of focus per interruption.',
  },
];

export default function ProblemSection() {
  const [sectionRef, inView] = useInView<HTMLElement>();

  return (
    <section id="product" ref={sectionRef} className="py-20 lg:py-[120px]" style={{ background: 'var(--fp-bg)' }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <h2
          className={`text-2xl sm:text-3xl lg:text-[2.25rem] font-normal leading-[1.2] text-[var(--fp-text)] max-w-[800px] transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Engineering teams lose hours every week to status meetings, scattered updates, and tools that don't talk to each other
        </h2>

        {/* Problem cards */}
        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {problems.map((problem, i) => (
            <div
              key={problem.title}
              className={`bg-[var(--fp-surface)] border border-[var(--fp-border)] rounded p-8 transition-all duration-500 hover:shadow-card-hover hover:border-[var(--fp-primary)]/20 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: inView ? `${100 + i * 100}ms` : '0ms' }}
            >
              <div
                className="w-12 h-12 rounded flex items-center justify-center mb-4"
                style={{ background: problem.iconBg }}
              >
                <problem.icon size={24} className="text-[var(--fp-primary)]" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--fp-text)] mb-2">{problem.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--fp-text-secondary)]">{problem.description}</p>
            </div>
          ))}
        </div>

        {/* Disconnected tools diagram */}
        <div
          className={`mt-12 flex justify-center transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
          style={{ transitionDelay: inView ? '500ms' : '0ms' }}
        >
          <img
            src="/images/disconnected-tools.png"
            alt="Diagram showing disconnected development tools"
            className="max-w-[700px] w-full h-auto opacity-80"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
