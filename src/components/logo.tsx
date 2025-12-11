'use client';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Logo() {
  const logo = PlaceHolderImages.find(img => img.id === 'company-logo');

  return (
    <Link href="/" className="flex items-center space-x-2">
        {logo && (
        <Image
            src={logo.imageUrl}
            alt={logo.description}
            width={40}
            height={40}
            data-ai-hint={logo.imageHint}
        />
        )}
       <span className="font-science-gothic text-2xl font-bold uppercase tracking-widest text-primary [text-shadow:_2px_2px_4px_rgba(0,0,0,0.7)] hover:text-primary-foreground transition-colors">Flean Cc Shop</span>
    </Link>
  );
}
