import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Nav from '@/components/Nav';
import Socials from '@/components/Socials';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'home-reading');

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <main className="w-full md:w-1/2 bg-primary text-primary-foreground">
        <div className="flex flex-col min-h-full p-8 sm:p-12 lg:p-16">
          <Nav />
          <div className="flex-grow flex flex-col justify-center my-12 md:my-0 py-12">
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl leading-tight">
              Hi, My name is Wanjiku.
              <br />
              I am a <span className="text-white/80">Social Media Manager.</span>
            </h1>
            <p className="mt-6 max-w-prose text-lg text-primary-foreground/80">
              Welcome to a space where words breathe, style speaks, and the soul
              finds its reflection. Wanjiku writes with the rhythm of nature,
              the wisdom of universal energy, and the elegance of timeless
              expression. Her stories are not just read—they are felt, stirring
              something deep within you.
            </p>
            <Button
              asChild
              className="mt-8 self-start bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground"
              size="lg"
            >
              <Link href="/about">Explore</Link>
            </Button>
          </div>
          <Socials />
        </div>
      </main>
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
    </div>
  );
}
