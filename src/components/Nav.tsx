import Link from 'next/link';

export default function Nav() {
  return (
    <header className="flex justify-between items-center">
      <Link href="/" className="font-headline text-2xl text-primary-foreground hover:text-primary-foreground/80 transition-colors">
        Wanjiku's Quill
      </Link>
      <nav className="flex items-center gap-4 sm:gap-6">
        <Link href="/" className="font-headline text-lg text-primary-foreground/80 hover:text-primary-foreground hover:scale-110 transition-all">
          Home
        </Link>
        <Link href="/about" className="font-headline text-lg text-primary-foreground/80 hover:text-primary-foreground hover:scale-110 transition-all">
          About
        </Link>
        <Link href="/blog" className="font-headline text-lg text-primary-foreground/80 hover:text-primary-foreground hover:scale-110 transition-all">
          My Blog
        </Link>
        <Link href="/contact" className="font-headline text-lg text-primary-foreground/80 hover:text-primary-foreground hover:scale-110 transition-all">
          Contact
        </Link>
      </nav>
    </header>
  );
}
