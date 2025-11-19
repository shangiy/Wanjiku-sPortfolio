"use client";

import { useState, useEffect } from "react";

type AnimatedRolesProps = {
  roles: string[];
};

export default function AnimatedRoles({ roles }: AnimatedRolesProps) {
  const [index, setIndex] = useState(0);
  const [effect, setEffect] = useState(0); 
  const [typedText, setTypedText] = useState("");

  const nextEffect = () => setEffect((prev) => (prev + 1) % 4);

  useEffect(() => {
    let typingInterval: ReturnType<typeof setInterval> | null = null;

    if (effect === 3) {
      setTypedText("");
      let i = 0;
      typingInterval = setInterval(() => {
        setTypedText(roles[index].slice(0, i + 1));
        i++;
        if (i === roles[index].length) {
          if (typingInterval) clearInterval(typingInterval);
        }
      }, 80);
    }

    return () => {
      if (typingInterval) clearInterval(typingInterval);
    };
  }, [index, effect, roles]);

  useEffect(() => {
    const interval = setInterval(() => {
      nextEffect();
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [roles.length]);

  const getAnimationClass = () => {
    switch (effect) {
      case 0: return "animate-fade-slide";
      case 1: return "animate-flip-3d";
      case 2: return "animate-dissolve";
      case 3: return ""; 
      default: return "";
    }
  };

  return (
    <div className="relative h-[1.2em] overflow-hidden inline-block">

      {/* TYPEWRITER EFFECT */}
      {effect === 3 ? (
        <span className="inline-block font-headline text-[#386a43] typewriter-text">
          {typedText}
          <span className="typewriter-cursor text-[#386a43]">|</span>
        </span>
      ) : (
        <span
          key={index}
          className={`inline-block font-headline text-[#386a43] ${getAnimationClass()}`}
        >
          {roles[index]}
        </span>
      )}
    </div>
  );
}
