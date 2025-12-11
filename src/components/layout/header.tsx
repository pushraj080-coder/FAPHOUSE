'use client';
import { CurrencySwitcher } from '@/components/currency-switcher';
import { UserNav } from '@/components/user-nav';
import { Logo } from '@/components/logo';
import Link from 'next/link';

export function Header() {

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in-0 slide-in-from-top-4 duration-500">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="flex items-center flex-1">
          <Logo />
        </div>

        <div className="flex items-center justify-center flex-1">
           <Link href="/">
            <span className="font-science-gothic text-2xl font-bold uppercase tracking-widest text-primary [text-shadow:_2px_2px_4px_rgba(0,0,0,0.7)] hover:text-primary-foreground transition-colors">Flean Cc Shop</span>
           </Link>
        </div>

        <div className="flex items-center justify-end space-x-4 flex-1">
          <CurrencySwitcher />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
