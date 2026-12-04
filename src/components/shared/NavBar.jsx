"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, LogIn, Menu, X, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
// import { ThemeToggle } from "./themeToggle";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card text-card-foreground shadow-xs transition-colors duration-300">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left: Brand Logo & Tagline */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/20 transition-all duration-300 group-hover:scale-105">
            <HeartHandshake className="h-6 w-6 stroke-[2.2]" />
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-primary transition-colors duration-300 leading-none">
              CivicCare
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              COMMUNITY ACTION
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Link */}
        <nav className="hidden md:flex items-center">
          <Link
            href="/UpComingEvent"
            className="flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <Calendar className="h-4 w-4" />
            <span>Upcoming Events</span>
          </Link>
        </nav>

        {/* Right: Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />

          <Button
            // asChild
            className="h-10 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
          >
            <Link href="/sign-in" className="flex items-center gap-2">
              <LogIn className="h-4 w-4" />
              <span>Login</span>
            </Link>
          </Button>
        </div>

        {/* Right: Mobile Actions */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle />

          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
            className="h-10 w-10 rounded-xl border-border bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-border bg-card px-4 pt-3 pb-5 shadow-lg transition-colors duration-300 md:hidden">
          <div className="flex flex-col space-y-4">
            <Link
              href="/events"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg px-2 py-2 text-base font-medium text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Calendar className="h-5 w-5 text-primary" />
              <span>Upcoming Events</span>
            </Link>

            <Button
            //   asChild
              onClick={() => setIsMobileMenuOpen(false)}
              className="h-11 w-full rounded-xl bg-primary text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
            >
              <Link href="/login" className="flex items-center justify-center gap-2">
                <LogIn className="h-5 w-5" />
                <span>Login</span>
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}