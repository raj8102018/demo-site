'use client';

import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';

interface PublicHeaderProps {
  showPlansButton?: boolean;
  logoClickable?: boolean;
}

export function PublicHeader({ showPlansButton = true, logoClickable = true }: PublicHeaderProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="flex items-center justify-between p-4 sm:p-6 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Logo clickable={logoClickable} />
        </div>
        <div className="flex items-center space-x-2 sm:space-x-4">
          <ThemeToggle />
          {showPlansButton && (
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
              <a href="/pricing">Plans</a>
            </Button>
          )}
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
            <a href="/login">Login | Sign up</a>
          </Button>
          <Button variant="ghost" size="sm" className="sm:hidden" asChild>
            <a href="/login">Login</a>
          </Button>
        </div>
      </nav>
    </header>
  );
}



