import { useEffect, useRef, useState } from 'react';

interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

interface StatCounterProps {
  stats: Stat[];
  light?: boolean;
}

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [target, duration, start]);

  return count;
}

function StatItem({ stat, light, startCount }: { stat: Stat; light?: boolean; startCount: boolean }) {
  const count = useCountUp(stat.value, 1800, startCount);

  return (
    <div className="flex flex-col items-center text-center px-4">
      <div className="stat-number" style={{ color: light ? 'var(--accent-700)' : '#ffffff' }}>
        {count}{stat.suffix}
      </div>
      <div className="stat-label" style={{ color: light ? '#6B6B69' : 'rgba(255,255,255,0.5)' }}>
        {stat.label}
      </div>
    </div>
  );
}

export default function StatCounter({ stats, light = false }: StatCounterProps) {
  const [startCount, setStartCount] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 md:grid-cols-4 gap-8"
    >
      {stats.map((stat, i) => (
        <StatItem key={i} stat={stat} light={light} startCount={startCount} />
      ))}
    </div>
  );
}
