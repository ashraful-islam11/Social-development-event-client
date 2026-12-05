"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Calendar,
  LogIn,
  LogOut,
  Menu,
  X,
  HeartHandshake,
  PlusCircle,
  FolderKanban,
  CalendarCheck2,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { useSession, signOut } from "@/lib/auth-client";
import { toast } from "sonner";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();

  const { data: session, isPending } = useSession();
  const user = session?.user;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut({
        fetchOptions: {
          onSuccess: () => {
            setIsProfileOpen(false);
            setIsMobileMenuOpen(false);
            toast.success("Logged out successfully");
            router.push("/");
            router.refresh();
          },
        },
      });
    } catch (error) {
      toast.error("Failed to logout. Please try again.");
    }
  };

  const userInitial = user?.name
    ? user.name.charAt(0).toUpperCase()
    : user?.email?.charAt(0).toUpperCase() || "U";

  const privateLinks = [
    {
      label: "Create Event",
      href: "/CreateEvent",
      icon: PlusCircle,
    },
    {
      label: "Manage Events",
      href: "/manage-events",
      icon: FolderKanban,
    },
    {
      label: "Joined Events",
      href: "/joined-events",
      icon: CalendarCheck2,
    },
  ];

  const logoutBtnClass =
    "!bg-red-600 hover:!bg-red-700 dark:!bg-red-600 dark:hover:!bg-red-500 !text-white font-semibold shadow-xs transition-all cursor-pointer";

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

          {isPending ? (
            <div className="h-10 w-24 animate-pulse rounded-full bg-muted" />
          ) : user ? (
            <div className="flex items-center gap-2.5">
              {/* Profile Avatar + Hover Name + Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsProfileOpen((prev) => !prev)}
                  title={user?.name || "User Profile"}
                  aria-label="User Profile Menu"
                  aria-expanded={isProfileOpen}
                  className="group/avatar relative flex items-center gap-1.5 rounded-full border border-border bg-background p-1 pr-2 transition-all hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
                >
                  {user?.image ? (
                    <Image
                      src={user.image}
                      alt={user?.name || "User"}
                      width={32}
                      height={32}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {userInitial}
                    </span>
                  )}
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${
                      isProfileOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />

                  {/* Hover Tooltip: Display Name */}
                  <span className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-md transition-opacity duration-150 group-hover/avatar:opacity-100">
                    {user?.name || "Community Member"}
                  </span>
                </button>

                {/* Dropdown Menu with Private Links & Red Logout Button */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2.5 w-60 origin-top-right rounded-2xl border border-border bg-card p-1.5 text-card-foreground shadow-xl">
                    <div className="border-b border-border px-3 py-2.5">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {user?.name || "User"}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {user?.email}
                      </p>
                    </div>

                    <div className="py-1.5 space-y-0.5">
                      {privateLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-accent hover:text-primary"
                          >
                            <Icon className="h-4 w-4 text-primary" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="border-t border-border pt-1.5 mt-1">
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={handleLogout}
                        className={`h-9 w-full justify-start gap-2 rounded-xl px-3 text-sm ${logoutBtnClass}`}
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Standalone Red Logout Button */}
              <Button
                type="button"
                variant="destructive"
                onClick={handleLogout}
                className={`h-10 rounded-full px-4 text-sm ${logoutBtnClass}`}
              >
                <LogOut className="mr-1.5 h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          ) : (
            <Link href="/sign-in">
              <Button
                type="button"
                className="h-10 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 cursor-pointer"
              >
                <LogIn className="mr-2 h-4 w-4" />
                <span>Login</span>
              </Button>
            </Link>
          )}
        </div>

        {/* Right: Mobile Actions */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle />

          {user && (
            <div
              title={user?.name || "User Profile"}
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-border bg-background"
            >
              {user?.image ? (
                <Image
                  src={user.image}
                  alt={user?.name || "User"}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-9 w-9 items-center justify-center bg-primary text-xs font-bold text-primary-foreground">
                  {userInitial}
                </span>
              )}
            </div>
          )}

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
            className="h-10 w-10 rounded-xl border-border bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer"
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
          <div className="flex flex-col space-y-2">
            {user && (
              <div className="mb-2 flex items-center gap-3 rounded-xl border border-border bg-background/60 p-3">
                {user?.image ? (
                  <Image
                    src={user.image}
                    alt={user?.name || "User"}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {userInitial}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {user?.name || "User"}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user?.email}
                  </p>
                </div>
              </div>
            )}

            <Link
              href="/UpComingEvent"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-base font-medium text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Calendar className="h-5 w-5 text-primary" />
              <span>Upcoming Events</span>
            </Link>

            {user && (
              <div className="border-t border-border pt-2 space-y-1">
                <p className="px-2.5 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Dashboard
                </p>
                {privateLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-base font-medium text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      <Icon className="h-5 w-5 text-primary" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}

            <div className="pt-2">
              {user ? (
                <Button
                  type="button"
                  variant="destructive"
                  onClick={handleLogout}
                  className={`h-11 w-full rounded-xl text-base ${logoutBtnClass}`}
                >
                  <LogOut className="mr-2 h-5 w-5" />
                  <span>Logout</span>
                </Button>
              ) : (
                <Link
                  href="/sign-in"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full"
                >
                  <Button
                    type="button"
                    className="h-11 w-full rounded-xl bg-primary text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 cursor-pointer"
                  >
                    <LogIn className="mr-2 h-5 w-5" />
                    <span>Login</span>
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}