'use client';

import { useState, useEffect } from "react";

type AnimatedRolesProps = {
  roles: string[];
};

export default function AnimatedRoles({ roles }: AnimatedRolesProps) {
  const [index, setIndex] = useState(0);           // current role index
  const [typedText, setTypedText] = useState(""); // current text displayed
  const [isDeleting, setIsDeleting] = useState(false); // are we deleting letters?

  useEffect(() => {
    const currentRole = roles[index];
    const speed = isDeleting ? 50 : 120; // delete faster than type

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        setTypedText(currentRole.slice(0, typedText.length + 1));

        if (typedText.length + 1 === currentRole.length) {
          // Word fully typed, pause then start deleting
          setTimeout(() => setIsDeleting(true), 800); // pause before deleting
        }
      } else {
        // Deleting
        setTypedText(currentRole.slice(0, typedText.length - 1));

        if (typedText.length === 0) {
          // Finished deleting, move to next role
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, index, roles]);

  return (
    <div className="relative h-[1.2em] overflow-hidden inline-block">
      <span className="inline-block font-headline text-[#386a43]">
        {typedText}
        <span className="typewriter-cursor text-[#386a43]">|</span>
      </span>
    </div>
  );
}
