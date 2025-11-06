import Link from 'next/link';
import { blogPosts, type BlogPost } from '@/lib/data';
import BlogPostCard from '@/components/blog/BlogPostCard';
import Nav from '@/components/Nav';
import Socials from '@/components/Socials';

export default function BlogPage() {
  return (
    <div className="bg-background">
      <header className="p-8 sm:p-12 lg:p-16 border-b">
        <Nav />
      </header>
      <main className="px-8 sm:px-12 lg:px-16 py-12">
        <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-primary">
          From the Quill
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-foreground/80">
          A collection of thoughts, stories, and musings on art, writing, and the digital landscape.
        </p>
        <div className="mt-12 grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post: BlogPost) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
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
