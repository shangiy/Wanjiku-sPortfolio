"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type AnimatedRolesProps = {
  roles: string[];
};

export default function AnimatedRoles({ roles }: AnimatedRolesProps) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [animationClass, setAnimationClass] = useState('animate-scroll-up-in');

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationClass('animate-scroll-up-out');

      setTimeout(() => {
        setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
        setAnimationClass('animate-scroll-up-in');
      }, 500); // This should match the animation duration
    }, 3000); // Change role every 3 seconds

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <div className="relative h-16 sm:h-20 lg:h-24 overflow-hidden ml-4">
      <div
        key={currentRoleIndex}
        className={cn('absolute inset-0 text-white/80', animationClass)}
      >
        {roles[currentRoleIndex]}
      </div>
    </div>
  );
}
