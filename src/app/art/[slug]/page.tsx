'use client';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { artCurationWork } from '@/lib/data-featured';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

type Props = {
  params: { slug: string };
};

export default function ArtDetailPage({ params }: Props) {
  const artPiece = artCurationWork.find((p) => p.slug === params.slug);

  if (!artPiece) {
    notFound();
  }

  return (
    <div className="bg-background">
       <header className="p-8 sm:p-12 lg:p-16 border-b">
        <Nav />
      </header>
      <main className="px-8 sm:px-12 lg:px-16 py-12">
        <article className="max-w-4xl mx-auto">
          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-primary leading-tight">
            {artPiece.title}
          </h1>
          <p className="mt-2 text-md text-foreground/60">Curated Piece</p>
          <div className="relative w-full h-64 md:h-[600px] mt-8 rounded-lg overflow-hidden">
            <Image
              src={artPiece.imageUrl}
              alt={artPiece.title}
              fill
              className="object-cover"
              data-ai-hint={artPiece.imageHint}
            />
          </div>
          <div
            className="mt-8 prose prose-lg max-w-none text-foreground/80 space-y-4"
          >
            <p>Details about this wonderful piece of art will go here. You can describe the artist, the medium, the dimensions, and the story behind the work.</p>
            <p>This is a great place to engage potential collectors and art lovers with rich content.</p>
            </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
