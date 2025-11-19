import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Nav from '@/components/Nav';
import AnimatedRoles from '@/components/AnimatedRoles';
import { FeaturedWorkCarousel } from '@/components/FeaturedWorkCarousel';
import { ArtCurationCarousel } from '@/components/ArtCurationCarousel';
import { AnimatedStats } from '@/components/AnimatedStats';
import Footer from '@/components/Footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'home-reading');

  return (
    <div className="overflow-x-hidden">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <div className="w-full lg:w-1/2 bg-primary text-primary-foreground">
          <div className="flex flex-col min-h-screen p-8 sm:p-12 lg:p-16">
            <Nav />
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
        <div className="hidden lg:block lg:w-1/2 relative">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover h-full w-full"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
           <div className="absolute top-8 right-8">
            <button className="text-white p-2 rounded-md bg-black/20">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>
            </button>
          </div>
        </div>
      </div>

      <section className="bg-background py-16 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="max-w-prose">
              <h2 className="font-headline text-3xl sm:text-4xl text-primary">This Is WANJIKU</h2>
              <div className="mt-6 text-lg text-foreground/80 space-y-4">
                <p>Wanjiku is more than a writer—she’s a storyteller of the unseen. Through her words, she paints vivid landscapes of nature’s beauty, channels the quiet strength of universal energy, and captures the soulful rhythms that connect us all. Her writing is a gentle invitation to pause, breathe, and rediscover the magic woven into everyday life.</p>
                <p>Beyond the page, Wanjiku carries an effortless sense of style that mirrors her artistry—elegant, bold, and deeply authentic. Whether she is exploring the whisper of the wind through trees, reflecting on the mysteries of the soul, or curating her own timeless fashion, Wanjiku embodies creativity in every form.</p>
                <p>Her work is not just read—it is felt.</p>
              </div>
              <Button asChild size="lg" className="mt-8">
                <Link href="/about">Read More</Link>
              </Button>
            </div>
            <div className="w-full h-auto">
              <Image 
                src="/Wanjiku.png"
                alt="A portrait of Wanjiku smiling, sitting outdoors under a tree with a book."
                width={600}
                height={800}
                className="rounded-lg shadow-xl object-cover w-full h-full"
              />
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
