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
                <Link href="/events" className="flex items-center justify-center gap-2">
                  <span>Explore Upcoming Events</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button
               
                variant="outline"
                size="lg"
                className="h-12 rounded-full border-border bg-card px-7 text-base font-semibold text-foreground transition-all hover:bg-accent hover:text-accent-foreground"
              >
                <Link href="/create-event" className="flex items-center justify-center gap-2">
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
              <div className="rounded-3xl border border-border bg-card p-6 shadow-xl shadow-primary/5 sm:p-7">
                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Trees className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Featured Drive
                      </span>
                      <h3 className="text-base font-bold text-card-foreground">
                        Green City Tree Plantation
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                    Open
                  </span>
                </div>

                {/* Card Body Details */}
                <div className="mt-5 space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Help us plant 500+ native saplings along main roads and
                    community parks this weekend. Tools and refreshments provided.
                  </p>

                  <div className="space-y-2.5 rounded-2xl bg-muted/60 p-4 text-sm">
                    <div className="flex items-center gap-2.5 text-card-foreground">
                      <MapPin className="h-4 w-4 shrink-0 text-primary" />
                      <span>Central Park & Station Road Area</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-card-foreground">
                      <Users className="h-4 w-4 shrink-0 text-primary" />
                      <span>84 Volunteers Already Joined</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                      <span className="text-muted-foreground">Volunteer Goal</span>
                      <span className="text-primary">84 / 100 Joined</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[84%] rounded-full bg-primary transition-all duration-500" />
                    </div>
                  </div>
                </div>

                {/* Card Footer Action */}
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Verified Community Event</span>
                  </div>
                  <Link
                    href="/events"
                    className="text-sm font-bold text-primary hover:underline"
                  >
                    Join Now →
                  </Link>
                </div>
              </div>

              {/* Floating Bottom-Left Badge */}
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-md sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-card-foreground">
                    100% Volunteer Driven
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Transparent local social impact
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}