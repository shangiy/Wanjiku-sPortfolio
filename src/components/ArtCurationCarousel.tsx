"use client";

import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { artCurationWork } from '@/lib/data-featured';

export function ArtCurationCarousel() {
  return (
    <Carousel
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
      <div className="mt-8 flex justify-end gap-2">
        <CarouselPrevious className="static -translate-y-0 text-white" />
        <CarouselNext className="static -translate-y-0 text-white" />
      </div>
    </Carousel>
  );
}
