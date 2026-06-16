import { useEffect, useState, useRef } from 'react';
import { useInView } from '@/hooks/useInView';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface StatCounterProps {
  target: number;
  suffix?: string;
  label: string;
  description: string;
  delay?: number;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export default function StatCounter({ target, suffix = '', label, description, delay = 0 }: StatCounterProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [value, setValue] = useState(0);
  const reduced = useReducedMotion();
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    if (reduced) {
      setValue(target);
      return;
    }

    const duration = 2000;
    const startTime = performance.now() + delay;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed < 0) {
        requestAnimationFrame(animate);
        return;
      }
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, target, delay, reduced]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-mono text-[clamp(2rem,5vw,4rem)] font-medium leading-none tracking-tight text-[var(--fp-primary)]">
        {value}{suffix}
      </div>
      <div className="mt-2 text-lg font-semibold text-[var(--fp-text)]">{label}</div>
      <div className="mt-1 text-xs text-[var(--fp-text-tertiary)]">{description}</div>
    </div>
  );
}
