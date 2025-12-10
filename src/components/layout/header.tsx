'use client';
import Image from 'next/image';
import { CurrencySwitcher } from '@/components/currency-switcher';
import { UserNav } from '@/components/user-nav';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Header() {
  const logo = PlaceHolderImages.find(img => img.id === 'company-logo');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in-0 slide-in-from-top-4 duration-500">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="flex-1 flex items-center justify-start">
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
          </Link>
        </div>
        
        <div className="flex-1 flex justify-center">
           <Link href="/">
             <span className="font-science-gothic text-2xl font-bold uppercase tracking-widest text-primary [text-shadow:_2px_2px_4px_rgba(0,0,0,0.7)] hover:text-primary-foreground transition-colors">Flean Cc Shop</span>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-end space-x-4">
          <CurrencySwitcher />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
