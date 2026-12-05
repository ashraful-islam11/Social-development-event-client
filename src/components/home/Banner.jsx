"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  MapPin,
  Users,
  Sparkles,
  CheckCircle2,
  Trees,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import FeaturedUpcomingBannerCard from "./FeaturedUpcomingBannerCard";

export default function Banner() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-14 sm:py-20 lg:py-24 transition-colors duration-300">
      {/* Subtle Decorative Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 -z-10 h-80 w-80 rounded-full bg-primary/5 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          
          {/* Left Column: Text Content & CTA Buttons */}
          <div className="flex flex-col items-start text-left lg:col-span-7">
            {/* Top Tagline Pill */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-semibold tracking-wide text-secondary-foreground shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>TOGETHER FOR A BETTER NEIGHBORHOOD</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.15]">
             CivicCare. Unite {" "} <br />
              <span className="text-primary">for Global Change now</span>
            </h1>

            {/* Subtitle / Description */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Connecting passionate people worldwide to create meaningful global impact. Discover and support diverse initiatives that empower communities and drive lasting change across borders.
            </p>

            {/* Call to Action Buttons */}
            <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
              <Button
                
                size="lg"
                className="h-12 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:bg-primary/90"
              >
                <Link href="/UpComingEvent" className="flex items-center justify-center gap-2">
                  <span>Explore Upcoming Events</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button
               
                variant="outline"
                size="lg"
                className="h-12 rounded-full border-border bg-card px-7 text-base font-semibold text-foreground transition-all hover:bg-accent hover:text-accent-foreground"
              >
                <Link href="/CreateEvent" className="flex items-center justify-center gap-2">
                  <HeartHandshake className="h-4 w-4 text-primary" />
                  <span>Create an Event</span>
                </Link>
              </Button>
            </div>

            {/* Community Impact Stats */}
            <div className="mt-12 grid w-full grid-cols-3 gap-4 border-t border-border pt-8 sm:max-w-lg sm:gap-8">
              <div>
                <p className="text-2xl font-extrabold text-foreground sm:text-3xl">
                  1,250+
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                  Active Volunteers
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-primary sm:text-3xl">
                  180+
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                  Events Completed
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-foreground sm:text-3xl">
                  35+
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                  Local Areas Served
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Community Action Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Feature Card */}
              <FeaturedUpcomingBannerCard />
           
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}