import { useState, useEffect, useRef } from 'react';
import { useInView } from '@/hooks/useInView';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import StatCounter from '@/components/StatCounter';
import Button from '@/components/Button';

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

const salaryOptions = [80000, 100000, 120000, 150000, 180000, 200000];

export default function BenefitsSection() {
  const [sectionRef, inView] = useInView<HTMLElement>();
  const [teamSize, setTeamSize] = useState(50);
  const [salary, setSalary] = useState(120000);
  const [weeklyHours, setWeeklyHours] = useState(5);
  const [showResults, setShowResults] = useState(false);
  const [annualSavings, setAnnualSavings] = useState(0);
  const [hoursSaved, setHoursSaved] = useState(0);
  const [displaySavings, setDisplaySavings] = useState(0);
  const [displayHours, setDisplayHours] = useState(0);
  const reduced = useReducedMotion();
  const animRef = useRef<number>(0);

  const calculate = () => {
    const s = (weeklyHours * 52 * teamSize) * (salary / 2080) * 0.6;
    const h = weeklyHours * 52 * teamSize * 0.6;
    setAnnualSavings(Math.round(s));
    setHoursSaved(Math.round(h));
    setShowResults(true);
  };

  useEffect(() => {
    if (!showResults) return;
    if (reduced) {
      setDisplaySavings(annualSavings);
      setDisplayHours(hoursSaved);
      return;
    }

    const duration = 1500;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      setDisplaySavings(Math.round(eased * annualSavings));
      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        // Start hours animation
        const hStart = performance.now();
        const hAnimate = (hNow: number) => {
          const hElapsed = hNow - hStart;
          const hProgress = Math.min(hElapsed / duration, 1);
          const hEased = easeOutCubic(hProgress);
          setDisplayHours(Math.round(hEased * hoursSaved));
          if (hProgress < 1) {
            animRef.current = requestAnimationFrame(hAnimate);
          }
        };
        animRef.current = requestAnimationFrame(hAnimate);
      }
    };

    animRef.current = requestAnimationFrame(animate);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [showResults, annualSavings, hoursSaved, reduced]);

  return (
    <section ref={sectionRef} className="py-20 lg:py-[120px] relative" style={{ background: 'var(--fp-bg)' }}>
      <div className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(15, 98, 254, 0.03) 0%, transparent 50%)' }} />

      <div className="max-w-[1280px] mx-auto px-6 relative">
        <div
          className={`max-w-[700px] mb-12 transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal leading-[1.2] text-[var(--fp-text)]">
            Real results from real teams
          </h2>
          <p className="mt-4 text-lg text-[var(--fp-text-secondary)] leading-relaxed">
            Engineering teams using FlowPilot report measurable improvements across delivery speed, predictability, and team productivity.
          </p>
        </div>

        {/* Stat counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <StatCounter target={35} suffix="%" label="Faster project delivery" description="Average reduction in cycle time" delay={0} />
          <StatCounter target={50} suffix="%" label="Fewer missed deadlines" description="Reduction in late deliveries" delay={150} />
          <StatCounter target={70} suffix="%" label="Reduction in status meetings" description="Less time in standups and syncs" delay={300} />
          <StatCounter target={3} suffix="x" label="More visibility" description="Engineering visibility score increase" delay={450} />
        </div>

        {/* ROI Calculator */}
        <div
          className={`mt-16 bg-[var(--fp-surface)] border border-[var(--fp-border)] rounded p-6 lg:p-8 transition-all duration-600 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: inView ? '600ms' : '0ms' }}
        >
          <h3 className="text-xl font-normal text-[var(--fp-text)] mb-1">Calculate your team's savings</h3>
          <p className="text-sm text-[var(--fp-text-secondary)] mb-6">
            See how much time and money FlowPilot can save your engineering organization.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-6">
            {/* Team Size */}
            <div>
              <label className="block text-sm font-medium text-[var(--fp-text)] mb-2">
                Engineering team size
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={5}
                  max={200}
                  value={teamSize}
                  onChange={e => setTeamSize(Number(e.target.value))}
                  className="flex-1 h-1.5 bg-[var(--fp-border)] rounded-full appearance-none cursor-pointer
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                    [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--fp-primary)]
                    [&::-webkit-slider-thumb]:cursor-pointer"
                />
                <span className="font-mono text-sm text-[var(--fp-primary)] w-10 text-right">{teamSize}</span>
              </div>
            </div>

            {/* Salary */}
            <div>
              <label className="block text-sm font-medium text-[var(--fp-text)] mb-2">
                Average engineer salary
              </label>
              <select
                value={salary}
                onChange={e => setSalary(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[var(--fp-surface)] border border-[var(--fp-border)] rounded text-sm
                  text-[var(--fp-text)] outline-none focus:border-[var(--fp-primary)]"
              >
                {salaryOptions.map(s => (
                  <option key={s} value={s}>${(s / 1000)}k</option>
                ))}
              </select>
            </div>

            {/* Weekly hours */}
            <div>
              <label className="block text-sm font-medium text-[var(--fp-text)] mb-2">
                Hours in status meetings/week
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={weeklyHours}
                  onChange={e => setWeeklyHours(Number(e.target.value))}
                  className="flex-1 h-1.5 bg-[var(--fp-border)] rounded-full appearance-none cursor-pointer
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                    [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--fp-primary)]
                    [&::-webkit-slider-thumb]:cursor-pointer"
                />
                <span className="font-mono text-sm text-[var(--fp-primary)] w-12 text-right">{weeklyHours}h</span>
              </div>
            </div>
          </div>

          <Button variant="primary" onClick={calculate}>Calculate Savings</Button>

          {showResults && (
            <div className="mt-6 grid sm:grid-cols-2 gap-4 animate-slide-up">
              <div className="bg-[var(--fp-bg)] border border-[var(--fp-border)] rounded p-6 text-center">
                <div className="font-mono text-3xl lg:text-4xl font-medium text-[var(--fp-success)]">
                  ${displaySavings.toLocaleString()}
                </div>
                <div className="mt-1 text-sm text-[var(--fp-text-secondary)]">Estimated annual savings</div>
              </div>
              <div className="bg-[var(--fp-bg)] border border-[var(--fp-border)] rounded p-6 text-center">
                <div className="font-mono text-3xl lg:text-4xl font-medium text-[var(--fp-primary)]">
                  {displayHours.toLocaleString()}
                </div>
                <div className="mt-1 text-sm text-[var(--fp-text-secondary)]">Hours saved per year</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
