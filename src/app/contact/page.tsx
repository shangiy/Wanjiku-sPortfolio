'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Nav from '@/components/Nav';
import Socials from '@/components/Socials';
import { ContactForm } from '@/components/contact/ContactForm';

export default function ContactPage() {
  const contactImage = PlaceHolderImages.find((img) => img.id === 'contact-portrait');

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <div className="w-full md:w-1/2 h-80 md:h-screen md:sticky md:top-0">
        {contactImage && (
          <Image
            src={contactImage.imageUrl}
            alt={contactImage.description}
            width={900}
            height={1200}
            className="h-full w-full object-cover"
            data-ai-hint={contactImage.imageHint}
          />
        )}
      </div>
      <main className="w-full md:w-1/2">
        <div className="flex flex-col min-h-full p-8 sm:p-12 lg:p-16">
          <Nav />
          <div className="flex-grow flex flex-col justify-center my-12 md:my-0">
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-primary">
              Get in Touch
            </h1>
            <p className="mt-6 max-w-prose text-lg text-foreground/80">
              Have a project in mind, a question, or just want to say hello?
              I&apos;d love to hear from you. Fill out the form below and I&apos;ll
              get back to you as soon as possible.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
          <Socials />
        </div>
      </main>
    </div>
  );
}
