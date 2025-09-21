import React from 'react';
import Link from 'next/link';
import { SquareActivity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full py-6 bg-muted">
      <div className="container flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <SquareActivity className="h-6 w-6 text-primary" />
          <span className="text-sm font-semibold">MotionPOS</span>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} MotionPOS. All rights reserved.
        </p>
        <div className="flex gap-4">
          <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
            Privacy Policy
          </Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
