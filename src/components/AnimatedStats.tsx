'use client';

import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const stats = [
  { value: 50, label: 'Projects', color: 'text-purple-300' },
  { value: 20, label: 'Collaborations', color: 'text-cyan-300' },
  { value: 15, label: 'Publications', color: 'text-pink-300' },
  { value: 10, label: 'Exhibitions', color: 'text-amber-300' },
];

function AnimatedNumber({ value }: { value: number }) {
  const [currentValue, setCurrentValue] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      if (start === end) return;

      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic

        setCurrentValue(Math.floor(easedProgress * (end - start) + start));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCurrentValue(end);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [inView, value]);

  return (
    <span ref={ref} className="font-headline text-6xl md:text-7xl">
      {currentValue}+
    </span>
  );
}

export function AnimatedStats() {
  const bgImage = PlaceHolderImages.find((img) => img.id === 'stats-bg');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative h-[400px] overflow-hidden bg-black text-white">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          fill
          className="object-cover"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
          data-ai-hint={bgImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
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
