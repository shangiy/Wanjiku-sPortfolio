'use client';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export default function Nav() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const linkClasses = cn(
    "font-headline text-lg hover:scale-110 transition-all",
    isHomePage ? "text-primary-foreground/80 hover:text-primary-foreground" : "text-primary hover:text-primary/80"
  );
  
  return (
      <nav className="flex flex-wrap justify-start items-center gap-8 sm:gap-10">
        <Link href="/" className={linkClasses}>
          Home
        </Link>
        <Link href="/about" className={linkClasses}>
          About
        </Link>
        <Link href="/blog" className={linkClasses}>
          My Blog
        </Link>
        <Link href="/contact" className={linkClasses}>
          Contact
        </Link>
      </nav>
  );
}
