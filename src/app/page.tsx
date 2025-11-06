import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Nav from '@/components/Nav';
import Socials from '@/components/Socials';
import AnimatedRoles from '@/components/AnimatedRoles';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'home-reading');

  return (
    <div className="flex flex-col md:flex-row min-h-screen overflow-y-auto">
      <main className="w-full md:w-1/2 bg-primary text-primary-foreground relative">
        <Nav />
        <div className="flex flex-col min-h-full p-8 sm:p-12 lg:p-16">
          <div className="flex-grow flex flex-col justify-center my-12 md:my-0 py-24">
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl leading-tight">
              Hi, My name is Wanjiku.
            </h1>
            <div className="font-headline text-4xl sm:text-5xl lg:text-6xl leading-tight mt-2 flex items-center">
              I am a&nbsp;
              <AnimatedRoles
                roles={['Social Media Manager', 'Art Curator', 'Writer']}
              />
            </div>
            <div className="mt-8 max-w-prose text-lg text-primary-foreground/80 space-y-4">
              <p>
                Welcome to a space where words breathe, style speaks, and the
                soul finds its reflection. Wanjiku writes with the rhythm of
                nature, the wisdom of universal energy, and the elegance of
                timeless expression. Her stories are not just read—they are
                felt, stirring something deep within you.
              </p>
              <p>
                Every page is an invitation: to wander through forests of
                thought, to dance with unseen forces, to rediscover beauty in
                the everyday. Here, the poetic meets the practical, and style
                becomes a language of its own.
              </p>
              <p>This is not just a website—it’s an experience. ✨</p>
            </div>
            <Button
              asChild
              className="mt-8 self-start bg-accent text-accent-foreground hover:bg-accent/90"
              size="lg"
            >
              <Link href="/about">Explore</Link>
            </Button>
          </div>
          <Socials />
        </div>
      </main>
      <div className="w-full md:w-1/2 md:h-screen">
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
