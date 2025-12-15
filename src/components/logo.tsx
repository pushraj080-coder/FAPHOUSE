'use client';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';

export function Logo() {
  const logo: ImagePlaceholder | undefined = PlaceHolderImages.find(img => img.id === 'company-logo');

  return (
    <Link href="/" className="flex items-center space-x-2">
        {logo ? (
        <Image
            src={logo.imageUrl}
            alt={logo.description}
            width={40}
            height={40}
            data-ai-hint={logo.imageHint}
            priority // Prioritize loading the logo
        />
        ) : (
          // Render a placeholder to prevent layout shift
          <div style={{ width: 40, height: 40 }} />
        )}
    </Link>
  );
}
