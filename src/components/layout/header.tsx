import Image from 'next/image';
import { CurrencySwitcher } from '@/components/currency-switcher';
import { UserNav } from '@/components/user-nav';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in-0 slide-in-from-top-4 duration-500">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2">
            <Image
                src="https://storage.googleapis.com/aifirebase/sme-demo/img-1721868356985.png"
                alt="Company Logo"
                width={40}
                height={40}
                data-ai-hint="company logo"
              />
          </Link>
        </div>
        
        <div className="flex-1 flex justify-center">
            <Link href="/" className="transition-colors text-primary hover:text-primary-foreground">
                <h1 className="font-headline text-3xl font-bold tracking-tighter">
                Flean Cc Shop
                </h1>
            </Link>
        </div>

        <div className="flex items-center justify-end space-x-4">
          <CurrencySwitcher />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
