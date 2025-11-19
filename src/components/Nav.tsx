import Link from 'next/link';

export default function Nav() {
  return (
    <header className="relative md:absolute top-0 left-0 p-0 md:p-8 lg:p-16 w-full">
      <nav className="flex flex-wrap justify-start items-center gap-8 sm:gap-10">
        <Link href="/" className="font-headline text-lg text-primary-foreground/80 hover:text-primary-foreground hover:scale-110 transition-all">
          Home
        </Link>
        <Link href="/about" className="font-headline text-lg text-primary-foreground/80 hover:text-primary-foreground hover:scale-110 transition-all">
          About
        </Link>
        <Link href="/blog" className="font-headline text-lg text-primary-foreground/80 hovertext-primary-foreground hover:scale-110 transition-all">
          My Blog
        </Link>
        <Link href="/contact" className="font-headline text-lg text-primary-foreground/80 hover:text-primary-foreground hover:scale-110 transition-all">
          Contact
        </Link>
      </nav>
    </header>
  );
}
