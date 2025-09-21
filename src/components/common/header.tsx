'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, SquareActivity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      isScrolled ? "border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60" : "bg-transparent"
    )}>
      <div className="container flex h-16 items-center justify-between">
        <Link href="#home" className="flex items-center gap-2 font-bold text-lg font-headline">
          <SquareActivity className="h-7 w-7 text-primary" />
          <span>MotionPOS</span>
        </Link>
        <nav className="hidden md:flex gap-6">
          {NAV_LINKS.slice(0, 5).map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="grid gap-6 text-lg font-medium mt-10">
              <Link href="#home" className="flex items-center gap-2 font-bold text-lg font-headline mb-4">
                <SquareActivity className="h-7 w-7 text-primary" />
                <span>MotionPOS</span>
              </Link>
              {NAV_LINKS.map((link) => (
                <SheetClose asChild key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <div className="hidden md:flex items-center gap-4">
            <Button asChild>
                <Link href="#pricing">Get Started</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
