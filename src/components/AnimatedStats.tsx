'use client';

import { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

const stats = [
  { value: 50, label: 'Projects', color: 'text-purple-300' },
  { value: 20, label: 'Collaborations', color: 'text-cyan-300' },
  { value: 15, label: 'Publications', color: 'text-pink-300' },
  { value: 10, label: 'Exhibitions', color: 'text-amber-300' },
];

function AnimatedNumber({ value }: { value: number }) {
  const [currentValue, setCurrentValue] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic

        setCurrentValue(Math.floor(easedProgress * value));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    } else {
      // Reset when not in view
      setCurrentValue(0);
    }
  }, [inView, value]);

  return (
    <span ref={ref} className="font-headline text-6xl md:text-7xl">
      {currentValue}+
    </span>
  );
}

export function AnimatedStats() {
  return (
    <section className="relative h-[400px] overflow-hidden text-white">
      {/* PARALLAX BACKGROUND */}
      <div className="absolute inset-0 parallax-bg" />

      {/* Optional semi-transparent overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Stats Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <AnimatedNumber value={stat.value} />
                <p
                  className={cn(
                    'mt-2 text-sm uppercase tracking-widest font-semibold',
                    stat.color
                  )}
                  style={{ textShadow: `0 0 8px hsl(var(--primary) / 0.5)` }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
