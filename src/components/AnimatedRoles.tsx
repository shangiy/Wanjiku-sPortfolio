'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type AnimatedRolesProps = {
  roles: string[];
};

export default function AnimatedRoles({ roles }: AnimatedRolesProps) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [animationType, setAnimationType] = useState<'carousel' | 'typewriter'>('carousel');
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typewriterRoleIndex, setTypewriterRoleIndex] = useState(0);

  // Effect for the initial carousel animation
  useEffect(() => {
    if (animationType !== 'carousel') return;

    const carouselTimer = setTimeout(() => {
      if (currentRoleIndex < roles.length - 1) {
        setCurrentRoleIndex((prev) => prev + 1);
      } else {
        // After one full loop, switch to typewriter
        setCurrentRoleIndex(0); // Reset for next carousel cycle
        setAnimationType('typewriter');
      }
    }, 2000); // Time each role is shown in carousel

    return () => clearTimeout(carouselTimer);
  }, [animationType, currentRoleIndex, roles.length]);

  // Effect for the typewriter animation
  useEffect(() => {
    if (animationType !== 'typewriter') return;

    const currentRole = roles[typewriterRoleIndex];
    const typingSpeed = 120;
    const deletingSpeed = 50;
    const pauseDuration = 1200;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (typedText.length < currentRole.length) {
          setTypedText(currentRole.substring(0, typedText.length + 1));
        } else {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      } else {
        // Deleting
        if (typedText.length > 0) {
          setTypedText(currentRole.substring(0, typedText.length - 1));
        } else {
          // Finished deleting, move to the next role
          setIsDeleting(false);
          const nextRoleIndex = (typewriterRoleIndex + 1);

          if (nextRoleIndex < roles.length) {
             setTypewriterRoleIndex(nextRoleIndex);
          } else {
            // Completed typewriter cycle, switch back to carousel
            setTypewriterRoleIndex(0);
            setAnimationType('carousel');
          }
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [animationType, typedText, isDeleting, typewriterRoleIndex, roles]);
  

  const typewriterContent = (
    <span className="typewriter-text text-[#386a43]">
      {typedText}
      <span className="typewriter-cursor">|</span>
    </span>
  );

  return (
    <div
      className={cn(
        'relative h-[1.5em] overflow-hidden inline-block align-baseline font-headline'
      )}
    >
      {animationType === 'carousel' ? (
        <div
          className="flex flex-col transition-transform duration-700 ease-in-out"
          style={{ transform: `translateY(-${currentRoleIndex * 1.5}em)` }}
        >
          {roles.map((role, i) => (
            <span key={i} className="inline-block h-[1.5em] text-[#386a43]">
              {role}
            </span>
          ))}
        </div>
      ) : (
        typewriterContent
      )}
    </div>
  );
}
