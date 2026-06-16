import { Check, Minus } from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import Button from '@/components/Button';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    userLimit: 'Up to 5 users',
    features: [
      'Connect 2 integrations',
      'Basic risk alerts',
      '7-day data history',
      'Community support',
    ],
    cta: 'Get Started Free',
    variant: 'secondary' as const,
    recommended: false,
  },
  {
    name: 'Growth',
    price: '$29',
    period: '/user/month',
    userLimit: 'Unlimited users',
    features: [
      'Unlimited integrations',
      'AI risk detection',
      'Sprint health dashboards',
      'Delivery forecasting',
      'Automated reports',
      'Slack & email notifications',
      'Priority support',
    ],
    cta: 'Start 14-Day Trial',
    variant: 'primary' as const,
    recommended: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: "Let's talk",
    userLimit: 'Unlimited everything',
    features: [
      'Everything in Growth',
      'SSO & SAML authentication',
      'Custom AI models',
      'On-premise deployment option',
      'Dedicated success manager',
      'SLA guarantee',
      'Security & compliance audit',
    ],
    cta: 'Contact Sales',
    variant: 'secondary' as const,
    recommended: false,
  },
];

const comparisonRows = [
  { feature: 'Integrations', starter: '2', growth: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'AI Risk Detection', starter: false, growth: true, enterprise: true },
  { feature: 'Sprint Health', starter: false, growth: true, enterprise: true },
  { feature: 'Delivery Forecast', starter: false, growth: true, enterprise: true },
  { feature: 'Auto Reports', starter: false, growth: true, enterprise: true },
  { feature: 'Cross-tool Search', starter: false, growth: true, enterprise: true },
  { feature: 'Team Analytics', starter: false, growth: true, enterprise: true },
  { feature: 'Notifications', starter: 'Basic', growth: 'Smart', enterprise: 'Smart + Custom' },
  { feature: 'Data History', starter: '7 days', growth: '90 days', enterprise: 'Unlimited' },
  { feature: 'Support', starter: 'Community', growth: 'Priority', enterprise: 'Dedicated' },
  { feature: 'SSO/SAML', starter: false, growth: false, enterprise: true },
  { feature: 'On-premise', starter: false, growth: false, enterprise: true },
  { feature: 'SLA', starter: false, growth: false, enterprise: true },
];

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === 'boolean') {
    return value
      ? <Check size={16} className="text-[var(--fp-success)] mx-auto" />
      : <Minus size={16} className="text-[var(--fp-text-tertiary)] mx-auto" />;
  }
  return <span className="text-sm text-[var(--fp-text-secondary)]">{value}</span>;
}

export default function PricingSection() {
  const [sectionRef, inView] = useInView<HTMLElement>();

  return (
    <section id="pricing" ref={sectionRef} className="py-20 lg:py-[120px] border-t border-[var(--fp-border)]"
      style={{ background: 'var(--fp-surface)' }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div
          className={`text-center max-w-[600px] mx-auto mb-12 transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal leading-[1.2] text-[var(--fp-text)]">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-[var(--fp-text-secondary)] leading-relaxed">
            Start free. Scale as your team grows. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative bg-[var(--fp-bg)] border rounded p-6 lg:p-8 transition-all duration-500 ${
                plan.recommended
                  ? 'border-t-[3px] border-t-[var(--fp-primary)] shadow-card-hover lg:-translate-y-2'
                  : 'border-[var(--fp-border)] hover:shadow-card-hover hover:border-[var(--fp-primary)]/20'
              } ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: inView ? `${i * 100}ms` : '0ms' }}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-semibold
                  bg-[var(--fp-primary)] text-white uppercase tracking-wider">
                  Recommended
                </span>
              )}

              <div className="text-xs font-medium uppercase tracking-[0.1em] text-[var(--fp-text-secondary)] mb-4">
                {plan.name}
              </div>

              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-mono text-3xl lg:text-4xl font-medium text-[var(--fp-text)]">{plan.price}</span>
              </div>
              <div className="text-sm text-[var(--fp-text-tertiary)] mb-1">{plan.period}</div>
              <div className="text-sm text-[var(--fp-text-secondary)] mb-6">{plan.userLimit}</div>

              <div className="border-t border-[var(--fp-border)] pt-6 space-y-3 mb-8">
                {plan.features.map(f => (
                  <div key={f} className="flex items-start gap-2 text-sm text-[var(--fp-text-secondary)]">
                    <Check size={16} className="text-[var(--fp-success)] shrink-0 mt-0.5" />
                    {f}
                  </div>
                ))}
              </div>

              <Button variant={plan.variant} className="w-full">
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div
          className={`mt-16 transition-all duration-600 ${
            inView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: inView ? '400ms' : '0ms' }}
        >
          <h3 className="text-lg font-semibold text-[var(--fp-text)] mb-6 text-center">Compare all features</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-[var(--fp-border)]">
                  <th className="text-left py-3 px-4 text-xs font-medium uppercase tracking-wider text-[var(--fp-text-tertiary)]">Feature</th>
                  <th className="text-center py-3 px-4 text-xs font-medium uppercase tracking-wider text-[var(--fp-text-tertiary)]">Starter</th>
                  <th className="text-center py-3 px-4 text-xs font-medium uppercase tracking-wider text-[var(--fp-text-tertiary)] bg-[var(--fp-primary)]/[0.02]">Growth</th>
                  <th className="text-center py-3 px-4 text-xs font-medium uppercase tracking-wider text-[var(--fp-text-tertiary)]">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.feature} className={`border-b border-[var(--fp-border)] ${i % 2 === 0 ? 'bg-transparent' : 'bg-[var(--fp-bg)]/50'}`}>
                    <td className="py-3 px-4 text-sm font-medium text-[var(--fp-text)]">{row.feature}</td>
                    <td className="py-3 px-4 text-center"><Cell value={row.starter} /></td>
                    <td className="py-3 px-4 text-center bg-[var(--fp-primary)]/[0.02]"><Cell value={row.growth} /></td>
                    <td className="py-3 px-4 text-center"><Cell value={row.enterprise} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
