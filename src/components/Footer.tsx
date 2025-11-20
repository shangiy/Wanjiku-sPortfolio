import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Facebook, Instagram, Linkedin, Globe } from 'lucide-react';
import { XIcon } from './XIcon';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';


export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground/80">
      <div className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Bio */}
          <div className="space-y-4 md:col-span-1 lg:col-span-1">
            <Image
              src="/logo1.png"
              alt="Wanjiku's Quill Logo"
              width={200}
              height={67}
              className="object-contain"
            />
            <p className="max-w-xs">
              A passionate storyteller, art curator, and writer dedicated to
              exploring the intersections of nature, art, and the human spirit.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-headline text-2xl text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">My Blog</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          {/* Column 3: Social Links */}
          <div className="space-y-4">
            <h3 className="font-headline text-2xl text-white">Social Links</h3>
            <div className="flex items-center gap-2">
              <Link href="#" className="hover:text-white transition-colors"><Facebook size={20} /></Link>
              <Link href="#" className="hover:text-white transition-colors">
                <XIcon className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-white transition-colors"><Instagram size={20} /></Link>
              <Link href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></Link>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href="#" className="ml-2">
                       <Globe size={26} className="animate-spin-slow" />
                       <span className="sr-only">wanjiku'sportfolio.com</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>wanjiku'sportfolio.com</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="space-y-4">
            <h3 className="font-headline text-2xl text-white">Get in Touch</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-3">
                <Mail size={16} />
                <a href="mailto:contact@wanjiku.com" className="hover:text-white transition-colors">
                  contact@wanjiku.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} />
                <span>Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-6">
        <p className="text-center text-sm">
          © {new Date().getFullYear()} Wanjiku. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
