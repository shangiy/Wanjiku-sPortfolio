import { Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import { XIcon } from './XIcon';

export default function Socials() {
  return (
    <div className="flex items-center justify-center gap-2">
      <Button variant="ghost" size="icon" asChild>
        <Link href="#" aria-label="Instagram">
          <Instagram className="h-5 w-5 text-foreground/60 hover:text-foreground transition-colors" />
        </Link>
      </Button>
      <Button variant="ghost" size="icon" asChild>
        <Link href="#" aria-label="Twitter">
          <XIcon className="h-5 w-5 text-foreground/60 hover:text-foreground transition-colors" />
        </Link>
      </Button>
      <Button variant="ghost" size="icon" asChild>
        <Link href="#" aria-label="LinkedIn">
          <Linkedin className="h-5 w-5 text-foreground/60 hover:text-foreground transition-colors" />
        </Link>
      </Button>
    </div>
  );
}
