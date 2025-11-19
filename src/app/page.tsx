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
  const aboutImage =
    'https://images.unsplash.com/photo-1613574714687-c33b9e90200d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxhcnRpc3QlMjBzdHVkaW98ZW58MHx8fHwxNzYyMzY1NjYxfDA&ixlib=rb-4.1.0&q=80&w=1080';

  return (
    <div className="overflow-x-hidden">
      <div className="relative min-h-screen bg-primary text-primary-foreground">
        <div className="flex flex-col min-h-screen">
          <header className="absolute top-0 left-0 w-full p-8 sm:p-12 lg:p-16">
            <Nav />
          </header>
          <div className="flex-grow flex items-center">
            <div className="w-full lg:w-1/2 flex flex-col p-8 sm:p-12 lg:p-16">
              <div className="flex-grow flex flex-col justify-center my-12 md:my-0">
                <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl leading-tight">
                  Hi, My name is Wanjiku.
                </h1>
                <div className="font-headline text-4xl sm:text-5xl lg:text-6xl leading-tight mt-2 flex items-center">
                  I am a 
                  <AnimatedRoles
                    roles={['Writer', 'Art Curator', 'Social Media Manager']}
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
            </div>
          </div>
          <div className="absolute top-0 right-0 h-full w-full lg:w-1/2">
            <div className="relative h-full w-full">
              <Image
                src="/Wanjiku.png"
                alt="A portrait of Wanjiku"
                fill
                className="object-cover h-full w-full"
                priority
              />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-[0.75cm] bg-primary"></div>
        </div>
      </div>
      <section className="bg-background py-16 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-16">
            <div className="w-full md:w-1/2">
              <h2 className="font-headline text-3xl sm:text-4xl text-primary">
                This Is WANJIKU
              </h2>
              <div className="mt-6 max-w-xl space-y-4 text-lg text-foreground/80">
                <p>
                  Wanjiku is more than a writer—she's a storyteller of the
                  unseen. Through her words, she paints vivid landscapes of
                  nature's beauty, channels the quiet strength of universal
                  energy, and captures the soulful rhythms that connect us all.
                  Her writing is a gentle invitation to pause, breathe, and
                  rediscover the magic woven into every-day life.
                </p>
                <p>
                  Beyond the page, Wanjiku carries an effortless sense of style
                  that mirrors her artistry—elegant, bold, and deeply
                  authentic. Whether she is exploring the whisper of the wind
                  through trees, reflecting on the mysteries of the soul, or
                  curating her own timeless fashion, Wanjiku embodies creativity
                  in every form.
                </p>
                <p>Her work is not just read—it is felt.</p>
              </div>
              <Button
                asChild
                size="lg"
                className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Link href="/about">Read More</Link>
              </Button>
            </div>
            <div className="w-full md:w-1/2">
              {aboutImage && (
                <Image
                  src={aboutImage}
                  alt="An artist's studio with paints and canvases."
                  width={600}
                  height={800}
                  className="rounded-lg object-cover w-full h-auto shadow-xl"
                  data-ai-hint="artist studio"
                />
              )}
            </div>
          </div>
        </div>
      </section>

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
