import Link from 'next/link';
import Image from 'next/image';
import type { BlogPost } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowUpRight } from 'lucide-react';

type BlogPostCardProps = {
  post: BlogPost;
};

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative w-full aspect-video">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={post.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-6 flex-grow">
          <CardTitle className="font-headline text-xl leading-snug group-hover:text-primary transition-colors">
            {post.title}
          </CardTitle>
          <CardDescription className="mt-2 text-foreground/60">
            {post.date}
          </CardDescription>
        </CardContent>
        <CardFooter className="p-6 pt-0">
            <div className="text-sm font-semibold text-primary flex items-center gap-1">
                Read More
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"/>
            </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
