import { useEffect, useRef, useState } from 'react';
import { Users, FileCheck, Video, BookOpenCheck } from 'lucide-react';
import { TRUST_METRICS } from '../data/mockData';

const ICONS = [Users, FileCheck, Video, BookOpenCheck];

function AnimatedNumber({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1100;
          const startTime = performance.now();

          const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="border-y border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Trusted by Millions of Students Across India
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Consistent outcomes powered by structured pedagogy and data-backed practice.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_METRICS.map((metric, idx) => {
            const Icon = ICONS[idx];
            return (
              <div
                key={metric.label}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-center transition-all hover:border-indigo-200 hover:bg-white hover:shadow-md"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  <AnimatedNumber target={metric.value} suffix={metric.suffix} />
                </div>
                <div className="mt-1 text-sm font-bold text-indigo-600">
                  {metric.label}
                </div>
                <p className="mt-1 text-xs text-slate-500">{metric.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
