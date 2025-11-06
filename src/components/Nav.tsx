import Link from 'next/link';

export default function Nav() {
  return (
    <header className="flex justify-between items-center">
      <Link href="/" className="font-headline text-2xl text-primary hover:text-primary/80 transition-colors">
        Wanjiku's Quill
      </Link>
      <nav className="flex items-center gap-4 sm:gap-6">
        <Link href="/about" className="text-sm font-semibold uppercase tracking-wider text-foreground/70 hover:text-primary transition-colors">
          About
        </Link>
        <Link href="/blog" className="text-sm font-semibold uppercase tracking-wider text-foreground/70 hover:text-primary transition-colors">
          Blog
        </Link>
        <Link href="/contact" className="text-sm font-semibold uppercase tracking-wider text-foreground/70 hover:text-primary transition-colors">
          Contact
        </Link>
      </nav>
    </header>
  );
}
