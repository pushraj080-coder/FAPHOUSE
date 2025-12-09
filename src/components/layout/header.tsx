import Link from 'next/link';
import { Logo } from '@/components/logo';
import { UserNav } from '@/components/user-nav';
import { CurrencySwitcher } from '../currency-switcher';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="flex flex-1 items-center">
          <Logo />
        </div>
        <div className="flex items-center justify-end space-x-4">
            <CurrencySwitcher />
            <UserNav />
        </div>
      </div>
    </header>
  );
}
