import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Nav from '@/components/Nav';
import AnimatedRoles from '@/components/AnimatedRoles';
import { blogPosts } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Leaf, Sparkles, Gem } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { FeaturedWorkCarousel } from '@/components/FeaturedWorkCarousel';
import { ArtCurationCarousel } from '@/components/ArtCurationCarousel';

const ICONS = {
  '1': Leaf,
  '2': Gem,
  '3': Sparkles,
  '4': Leaf, // fallback
};

export default function Home() {
  const aboutImage = PlaceHolderImages.find(
    (img) => img.id === 'about-portrait'
  );

  const featuredPosts = blogPosts.slice(0, 3).map((post, index) => ({
    ...post,
    Icon: ICONS[(index + 1).toString() as keyof typeof ICONS] || Leaf,
  }));

  return (
    <div className="overflow-x-hidden">
      <div className="relative min-h-screen bg-primary text-primary-foreground">
        <Nav />
        <div className="flex flex-col md:flex-row min-h-screen">
          <div className="w-full md:w-2/3 flex items-center">
            <div className="flex flex-col min-h-full p-8 sm:p-12 lg:p-16">
              <div className="flex-grow flex flex-col justify-center my-12 md:my-0 py-24">
                <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl leading-tight">
                  Hi, My name is Wanjiku.
                </h1>
                <div className="font-headline text-4xl sm:text-5xl lg:text-6xl leading-tight mt-2 flex items-center">
                  I am a&nbsp;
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
          <div className="w-full md:w-1/3 relative">
            <div className="md:absolute md:inset-0 md:pl-8 lg:pl-12">
              <div className="relative h-full w-full pb-[0.5cm] md:pb-0">
                <Image
                  src="/bookJournal.png"
                  alt="A journal with a pen on top of it."
                  fill
                  className="object-cover h-full w-full"
                  priority
                />
              </div>
            </div>
          </div>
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
                  rediscover the magic woven into everyday life.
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
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={600}
                  height={800}
                  className="rounded-lg object-cover w-full h-auto shadow-xl"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl sm:text-4xl">
            FROM MY BLOG
          </h2>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full mt-12"
          >
            <CarouselContent>
              {featuredPosts.map((post) => (
                <CarouselItem
                  key={post.id}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <Card className="relative h-[400px] bg-transparent border-none text-white overflow-hidden group">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      data-ai-hint={post.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/50" />
                    <CardContent className="relative z-10 flex flex-col justify-between h-full p-6">
                      <div>
                        <post.Icon className="w-6 h-6 mb-2 text-white/80" />
                        <h3 className="font-headline text-2xl leading-tight">
                          {post.title}
                        </h3>
                        <p className="mt-2 text-sm text-white/80 line-clamp-4">
                          {post.excerpt}
                        </p>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="font-headline text-lg self-start"
                      >
                        Read
                      </Link>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="text-white -left-4" />
            <CarouselNext className="text-white -right-4" />
          </Carousel>
        </div>
      </section>
      <section className="bg-primary text-primary-foreground py-16 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4">
           <h2 className="font-headline text-3xl sm:text-4xl uppercase">
            Featured Work
          </h2>
        </div>
        <div className='mt-12'>
          <FeaturedWorkCarousel />
        </div>
      </section>
       <section className="bg-background py-16 sm:py-24 lg:py-32">
        <div className="flex justify-end">
          <div className="w-full md:w-3/4 bg-primary text-primary-foreground p-8 sm:p-12 lg:p-16 rounded-tl-3xl">
            <h2 className="font-headline text-3xl sm:text-4xl">
              MY ART CURATION
            </h2>
            <div className="mt-12">
              <ArtCurationCarousel />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
