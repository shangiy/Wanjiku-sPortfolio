import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Nav from '@/components/Nav';
import Socials from '@/components/Socials';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'home-portrait');

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-1/2 h-80 md:h-screen md:sticky md:top-0">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            width={900}
            height={1200}
            className="h-full w-full object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
      </div>
      <main className="w-full md:w-1/2">
        <div className="flex flex-col min-h-full p-8 sm:p-12 lg:p-16">
          <Nav />
          <div className="flex-grow flex flex-col justify-center my-12 md:my-0">
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-primary leading-tight">
              Writer.
              <br />
              Art Curator.
              <br />
              Social Media Manager.
            </h1>
            <p className="mt-6 max-w-prose text-lg text-foreground/80">
              Welcome to my digital space. I weave words, curate visual
              narratives, and build vibrant online communities. Explore my work
              and let's create something beautiful together.
            </p>
            <Button asChild className="mt-8 self-start" size="lg">
              <Link href="/contact">Let's work together</Link>
            </Button>
          </div>
          <Socials />
        </div>
      </main>
    </div>
  );
}
