import { notFound } from 'next/navigation';
import Image from 'next/image';
import { blogPosts } from '@/lib/data';
import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Socials from '@/components/Socials';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Wanjiku's Quill`,
    description: post.excerpt,
  };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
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
            {post.title}
          </h1>
          <p className="mt-2 text-md text-foreground/60">{post.date}</p>
          <div className="relative w-full h-64 md:h-96 mt-8 rounded-lg overflow-hidden">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              data-ai-hint={post.imageHint}
            />
          </div>
          <div
            className="mt-8 prose prose-lg max-w-none text-foreground/80 space-y-4"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </main>
      <footer className="p-8 sm:p-12 lg:p-16 border-t mt-12">
        <Socials />
        <p className="text-center text-sm text-foreground/60 mt-8">
            © {new Date().getFullYear()} Wanjiku's Quill. All rights reserved.
        </p>
      </footer>
    </div>
  );
}