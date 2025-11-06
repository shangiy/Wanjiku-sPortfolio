import { Instagram, Twitter, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

export default function Socials() {
  return (
    <footer className="flex items-center justify-center gap-2">
      <Button variant="ghost" size="icon" asChild>
        <Link href="#" aria-label="Instagram">
          <Instagram className="h-5 w-5 text-primary-foreground/60 hover:text-primary-foreground transition-colors" />
        </Link>
      </Button>
      <Button variant="ghost" size="icon" asChild>
        <Link href="#" aria-label="Twitter">
          <Twitter className="h-5 w-5 text-primary-foreground/60 hover:text-primary-foreground transition-colors" />
        </Link>
      </Button>
      <Button variant="ghost" size="icon" asChild>
        <Link href="#" aria-label="LinkedIn">
          <Linkedin className="h-5 w-5 text-primary-foreground/60 hover:text-primary-foreground transition-colors" />
        </Link>
      </Button>
    </footer>
  );
}
