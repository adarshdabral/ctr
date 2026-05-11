"use client";

import Link from "next/link";
import { Recycle, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ProfileMenu } from "@/components/ProfileMenu";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it Works" },
  { href: "#about", label: "About" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Recycle className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-[15px] font-semibold text-foreground">
              Connect2Recycle
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* <div className="hidden md:flex items-center gap-2">
            <Link href="/login">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-3 text-sm font-medium"
              >
                Log in
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="sm"
                className="h-8 px-4 text-sm font-medium bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Get Started
              </Button>
            </Link>
          </div> */}
          <div className="hidden md:flex items-center gap-2">
  <ProfileMenu />
</div>

          <button
            className="md:hidden p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
  className={cn(
    "md:hidden overflow-hidden transition-all duration-200 ease-in-out",
    isMenuOpen
      ? "max-h-64 pb-4 pointer-events-auto"
      : "max-h-0 pointer-events-none"
  )}
>
          <nav className="flex flex-col pt-2 border-t border-border">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex pt-3 mt-1 border-t border-border">
              <ProfileMenu />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
