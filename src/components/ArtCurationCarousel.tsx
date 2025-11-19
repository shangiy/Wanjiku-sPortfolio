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

export function ArtCurationCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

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
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {artCurationWork.map((item) => (
          <CarouselItem key={item.id} className="md:basis-1/2">
            <Card className="bg-transparent border-none text-white overflow-hidden group">
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover rounded-lg"
                  data-ai-hint={item.imageHint}
                />
              </div>
              <CardContent className="p-0 pt-4">
                <h3 className="font-headline text-xl">{item.title}</h3>
                <Link
                  href="#"
                  className="font-body text-sm text-white/80 hover:text-white"
                >
                  View Collection
                </Link>
              </CardContent>
            </Card>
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
