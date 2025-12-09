import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Logo() {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'company-logo');

  return (
    <Link href="/" className="mr-6 flex items-center space-x-2">
      {logoImage && (
         <Image
          src={logoImage.imageUrl}
          alt="Company Logo"
          width={40}
          height={40}
          className="rounded-full"
          data-ai-hint={logoImage.imageHint}
        />
      )}
    </Link>
  );
}
