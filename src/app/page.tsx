
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Nav from '@/components/Nav';
import AnimatedRoles from '@/components/AnimatedRoles';
import { FeaturedWorkCarousel } from '@/components/FeaturedWorkCarousel';
import { ArtCurationCarousel } from '@/components/ArtCurationCarousel';
import { AnimatedStats } from '@/components/AnimatedStats';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden overflow-y-auto">
      {/* HERO SECTION */}
      <div className="relative flex flex-col min-h-screen bg-primary text-primary-foreground">
        {/* RIGHT IMAGE - Positioned absolutely */}
        <div className="absolute top-0 right-0 h-full w-1/2 hidden lg:block">
          <Image
            src="/landingpage.png"
            alt="An open book with flowers resting on its pages, set against a tranquil lake backdrop."
            fill
            className="object-cover"
            priority
            data-ai-hint="reading book lake"
          />
        </div>

        {/* CONTENT */}
        <div className="relative z-10 flex flex-col flex-grow h-full p-8 sm:p-12 lg:p-16 lg:w-3/4">
          <Nav />

          <div className="flex-grow flex flex-col justify-center mt-32 md:mt-48">
            <div className="lg:w-2/3">
              <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl leading-tight">
                Hi, My name is Wanjiku.
              </h1>

              <div className="font-headline text-3xl sm:text-4xl lg:text-5xl leading-tight mt-2 flex items-baseline flex-nowrap">
                I am a&nbsp;
                <AnimatedRoles
                  roles={['Art Curator', 'Writer', 'Social Media Manager']}
                />
              </div>

              <div className="mt-8 max-w-prose text-lg text-primary-foreground/80 space-y-1">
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
                <p>This is not just a website—it’s an experience. 🌿✨</p>
              </div>

              <Button
                asChild
                className="mt-8 self-start bg-accent text-accent-foreground hover:bg-accent/90"
                size="lg"
              >
                <Link href="/about">Explore</Link>
              </Button>
            </div>
          </div>
        </div>
         {/* Green bottom bar */}
         <div className="h-7 w-full bg-primary relative z-20"></div>
      </div>

      {/* ABOUT SECTION */}
      <section className="bg-background py-16 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">

            <div className="max-w-prose">
              <h2 className="font-headline text-3xl sm:text-4xl text-primary">
                This Is WANJIKU
              </h2>
              <div className="mt-6 text-lg text-foreground/80 space-y-4">
                <p>
                  Wanjiku is more than a writer—she’s a storyteller of the unseen.
                  Through her words, she paints vivid landscapes of nature’s beauty,
                  channels the quiet strength of universal energy, and captures the
                  soulful rhythms that connect us all.
                </p>
                <p>
                  Beyond the page, Wanjiku carries an effortless sense of style that
                  mirrors her artistry—elegant, bold, and deeply authentic.
                </p>
                <p>Her work is not just read—it is felt.</p>
              </div>

              <Button asChild size="lg" className="mt-8">
                <Link href="/about">Read More</Link>
              </Button>
            </div>

            <div className="w-full h-auto flex items-center justify-center">
              <Image
                src="/Wanjiku.png"
                alt="A portrait of Wanjiku smiling, sitting outdoors under a tree with a book."
                width={600}
                height={800}
                className="rounded-lg shadow-xl object-cover max-h-[800px] w-auto max-w-full"
                data-ai-hint="woman smiling book"
              />
            </div>

          </div>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section className="bg-background py-16 sm:py-24 lg:py-32">
        <div className="flex justify-start">
          <div className="w-full md:w-3/4 bg-primary text-primary-foreground p-8 sm:p-12 lg:p-16 rounded-tr-3xl rounded-br-3xl">
            <h2 className="font-headline text-3xl sm:text-4xl uppercase">
              FROM MY BLOG
            </h2>
            <div className="mt-12">
              <FeaturedWorkCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* ART CURATION SECTION */}
      <section className="bg-background py-16 sm:py-24 lg:py-32">
        <div className="flex justify-end">
          <div className="w-full md:w-3/4 bg-primary text-primary-foreground p-8 sm:p-12 lg:p-16 rounded-tl-3xl rounded-bl-3xl">
            <h2 className="font-headline text-3xl sm:text-4xl">
              MY ART CURATION
            </h2>
            <div className="mt-12">
              <ArtCurationCarousel />
            </div>
          </div>
        </div>
      </section>

      <AnimatedStats />
      <Footer />
    </div>
  );
}
