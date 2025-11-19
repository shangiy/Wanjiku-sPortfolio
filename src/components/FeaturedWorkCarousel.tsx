"use client";

import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Hourglass,
  Triangle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { featuredWork } from '@/lib/data-featured';

export function FeaturedWorkCarousel() {
  const extendedFeaturedWork = [...featuredWork, ...featuredWork];

  return (
    <div
      className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)] group"
    >
      <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_img]:max-w-none animate-scroll group-hover:[animation-play-state:paused]">
        {extendedFeaturedWork.map((item, index) => (
          <li key={`${item.id}-${index}`} className="relative">
            <Link href={`/blog/${item.slug}`} className="group/item block w-[350px] h-[450px]">
              <div className="relative w-full h-full overflow-hidden rounded-lg transition-all duration-500 hover:scale-95">
                  <div className="absolute inset-0 z-20 transition-all duration-500 group-hover/item:glow rounded-lg"></div>
                   <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover"
                      data-ai-hint={item.imageHint}
                  />
                  <div
                      className={cn(
                          'absolute inset-0 z-10 p-6 flex flex-col justify-end',
                          item.gradient
                      )}
                  >
                      <div className="text-white">
                          <div className="flex items-center gap-2">
                               {item.icon === 'Triangle' && <Triangle className="w-5 h-5" />}
                              {item.icon === 'Hourglass' && <Hourglass className="w-5 h-5" />}
                              {item.icon === 'Sparkles' && <Sparkles className="w-5 h-5" />}
                              <h3 className="font-headline text-2xl">{item.title}</h3>
                          </div>
                          <p className="mt-2 text-white/80 text-sm">
                              {item.excerpt}
                          </p>
                      </div>
                  </div>
              </div>
            </Link>
             <Link href={`/blog/${item.slug}`} className="font-headline text-lg self-start mt-4 text-center block text-white/80 hover:text-white">Read</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
