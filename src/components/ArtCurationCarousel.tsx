"use client";

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { artCurationWork } from '@/lib/data-featured';
import { cn } from '@/lib/utils';
import Autoplay from "embla-carousel-autoplay"

export function ArtCurationCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  )

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const scrollTo = (index: number) => {
    api?.scrollTo(index);
  };

  return (
    <Carousel
      setApi={setApi}
      plugins={[plugin.current]}
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {artCurationWork.map((item) => (
          <CarouselItem key={item.id} className="md:basis-1/2">
             <Link href={`/art/${item.slug}`} className="group block">
              <Card className="bg-transparent border-none text-white overflow-hidden">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <div className="absolute inset-0 z-20 transition-all duration-300 rounded-lg group-hover:shadow-[0_0_25px_5px_hsl(var(--accent)/0.7)]"></div>
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={item.imageHint}
                  />
                </div>
                <CardContent className="p-0 pt-4">
                  <h3 className="font-headline text-xl">{item.title}</h3>
                  <div
                    className="font-body text-sm text-white/80 hover:text-white"
                  >
                    View
                  </div>
                </CardContent>
              </Card>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="flex justify-center items-center gap-2 mt-8">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={cn(
              'h-2 w-2 rounded-full transition-colors',
              i === current ? 'bg-white' : 'bg-white/50 hover:bg-white/75'
            )}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </Carousel>
  );
}
