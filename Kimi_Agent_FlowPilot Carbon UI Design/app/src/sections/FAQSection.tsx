import { useState, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const faqs = [
  {
    q: 'How does FlowPilot connect to my tools?',
    a: "FlowPilot uses read-only OAuth connections to integrate with GitHub, Jira, Slack, Linear, Notion, GitLab, and more. Setup takes under 5 minutes — just authorize each tool and FlowPilot begins analyzing your workflows immediately. We never write data back to your tools.",
  },
  {
    q: 'Is my data secure?',
    a: "Security is our top priority. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We're SOC 2 Type II certified and GDPR compliant. Your source code is never stored — we only analyze metadata, commit patterns, and workflow signals. You can request data deletion at any time.",
  },
  {
    q: 'How does the AI work?',
    a: "FlowPilot uses a combination of machine learning models trained on anonymized engineering workflow data. Our models analyze patterns across your commits, PRs, tickets, and communications to detect anomalies, predict delays, and recommend actions. All processing happens in our secure cloud infrastructure. Your data is never used to train models for other customers.",
  },
  {
    q: 'Can I try FlowPilot before committing?',
    a: "Absolutely. Our Starter plan is free forever for up to 5 users. For teams wanting to experience full capabilities, the Growth plan includes a 14-day free trial with no credit card required. You can upgrade, downgrade, or cancel at any time.",
  },
  {
    q: 'What integrations are supported?',
    a: "We support GitHub, GitLab, Bitbucket, Jira, Linear, Slack, Microsoft Teams, Notion, Confluence, Google Calendar, Asana, and Clubhouse. New integrations are added regularly based on customer requests. Enterprise customers can request custom integrations.",
  },
  {
    q: 'Do you offer on-premise deployment?',
    a: "Yes — our Enterprise plan includes an on-premise deployment option for organizations with strict data residency requirements. This includes the same AI capabilities as our cloud offering, running entirely within your infrastructure. Contact our sales team for details.",
  },
  {
    q: 'How long does it take to see results?',
    a: "Most teams see their first actionable insights within 24 hours of connecting their tools. Risk detection accuracy improves over the first 2-3 weeks as the AI learns your team's specific patterns. Delivery forecasts reach full accuracy after approximately 4 weeks of historical data.",
  },
  {
    q: 'What kind of support do you offer?',
    a: "Starter plans include community support via our documentation and public Slack channel. Growth plans get priority email support with 24-hour response time. Enterprise customers receive a dedicated success manager, 4-hour SLA support, and quarterly business reviews.",
  },
];

function AccordionItem({ item, isOpen, onToggle }: {
  item: typeof faqs[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="border-b border-[var(--fp-border)]">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group cursor-pointer
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fp-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--fp-bg)] rounded"
        aria-expanded={isOpen}
      >
        <span className="text-sm font-medium text-[var(--fp-text)] pr-4">{item.q}</span>
        <ChevronDown
          size={18}
          className={`text-[var(--fp-text-secondary)] shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{
          maxHeight: isOpen ? (contentRef.current?.scrollHeight ?? 200) + 'px' : '0px',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div ref={contentRef} className="pb-5 pr-8">
          <p className="text-sm leading-relaxed text-[var(--fp-text-secondary)]">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [sectionRef, inView] = useInView<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" ref={sectionRef} className="py-20 lg:py-[120px]" style={{ background: 'var(--fp-bg)' }}>
      <div className="max-w-[800px] mx-auto px-6">
        <h2
          className={`text-2xl sm:text-3xl lg:text-[2.25rem] font-normal leading-[1.2] text-[var(--fp-text)] text-center mb-12 transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Frequently asked questions
        </h2>

        <div>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`transition-all duration-400 ${
                inView ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionDelay: inView ? `${i * 60}ms` : '0ms' }}
            >
              <AccordionItem
                item={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </div>
          ))}
        </div>

        <div
          className={`mt-12 text-center transition-all duration-400 ${
            inView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: inView ? '500ms' : '0ms' }}
        >
          <p className="text-[var(--fp-text-secondary)]">
            Still have questions?{' '}
            <a href="#contact" className="text-[var(--fp-primary)] hover:underline">Contact our team</a>
          </p>
        </div>
      </div>
    </section>
  );
}
