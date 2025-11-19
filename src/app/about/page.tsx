'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Nav from '@/components/Nav';
import Socials from '@/components/Socials';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-portrait');

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-1/2 h-80 md:h-screen md:sticky md:top-0">
        {aboutImage && (
          <Image
            src={aboutImage.imageUrl}
            alt={aboutImage.description}
            width={900}
            height={1200}
            className="h-full w-full object-cover"
            data-ai-hint={aboutImage.imageHint}
          />
        )}
      </div>
      <main className="w-full md:w-1/2">
        <div className="flex flex-col min-h-full p-8 sm:p-12 lg:p-16">
          <Nav />
          <div className="flex-grow flex flex-col justify-center my-12 md:my-0">
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-primary">
              About Me
            </h1>
            <div className="mt-6 max-w-prose space-y-4 text-lg text-foreground/80">
              <p>
                My name is Wanjiku, and I live at the intersection of words,
                art, and digital connection. My journey began with a love for
                storytelling, which blossomed into a career as a professional
                writer and blogger. I believe that well-crafted content has the
                power to not only inform but also to inspire and move people.
              </p>
              <p>
                This passion for narrative naturally led me to the world of art
                curation. I see a gallery wall as a silent conversation, a
                story told through color, form, and space. I specialize in
                showcasing emerging contemporary artists, helping to bridge the
                gap between creator and collector.
              </p>
              <p>
                In today's world, the most vibrant art gallery and the most
                compelling bookshop is often online. As a social media manager,
                I take the principles of curation and storytelling to the
                digital realm. I build authentic, engaged communities for
                brands and creatives, transforming feeds into dynamic spaces for
                connection and growth.
              </p>
            </div>
          </div>
          <Socials />
        </div>
      </main>
    </div>
  );
}
