"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  MapPin,
  Tag,
  ArrowRight,
  CalendarCheck2,
  Loader2,
  Users,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export default function JoinedEventsPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // সেশন লোড হওয়া শেষ হলে যদি ইউজার না থাকে, তবে sign-in পেজে পাঠিয়ে দেবে
    if (!isPending && !user) {
      router.push("/sign-in");
      return;
    }

    const fetchJoinedEvents = async () => {
      if (!user?.email) return;

      try {
        setLoading(true);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL}/joined-events?email=${encodeURIComponent(
            user.email
          )}`
        );
        const data = await res.json();

        if (Array.isArray(data)) {
          // ইভেন্ট ডেট অনুযায়ী আগে থেকে পরে সর্ট করা (Earliest date first)
          const sortedEvents = [...data].sort(
            (a, b) => new Date(a.date) - new Date(b.date)
          );
          setEvents(sortedEvents);
        }
      } catch (error) {
        console.error("Failed to fetch joined events:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchJoinedEvents();
    }
  }, [user, isPending, router]);

  if (isPending || loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3 bg-background text-foreground">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-sm font-medium text-muted-foreground">
          Loading your joined events...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-border pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-2">
              <CalendarCheck2 className="w-4 h-4" />
              <span>MY VOLUNTEER SCHEDULE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Joined Events ({events.length})
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Events you have joined, sorted by upcoming event date first.
            </p>
          </div>

          <Link href="/UpComingEvent">
            <Button variant="outline" className="rounded-xl cursor-pointer">
              Explore More Events
            </Button>
          </Link>
        </div>

        {/* Empty State */}
        {events.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-border bg-card">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <CalendarCheck2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">
              No Joined Events Yet
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
              You haven&apos;t joined any social initiatives yet. Browse upcoming events and lend a hand to your community!
            </p>
            <Link href="/UpComingEvent">
              <Button className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white cursor-pointer">
                Browse Upcoming Events
              </Button>
            </Link>
          </div>
        ) : (
          /* Events Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => {
              const formattedDate = new Date(event.date).toLocaleDateString(
                "en-US",
                {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }
              );

              return (
                <div
                  key={event._id}
                  className="group flex flex-col justify-between bg-card text-card-foreground rounded-2xl border border-border overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative h-48 w-full overflow-hidden">
                      <img
                        src={event.thumbnail}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1.5 bg-background/90 backdrop-blur-md text-foreground border border-border/50 text-xs font-semibold px-3 py-1 rounded-full">
                          <Tag className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                          {event.type}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 space-y-3">
                      <h2 className="text-lg font-bold text-foreground line-clamp-1">
                        {event.title}
                      </h2>

                      <div className="space-y-1.5 text-xs font-medium text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span>{formattedDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span className="truncate">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span>
                            {event.volunteersCount || event.volunteers?.length || 1}{" "}
                            Volunteers Joined
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 pb-5 pt-2">
                    <Link
                      href={`/UpComingEvent/${event._id}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold bg-muted hover:bg-teal-600 text-foreground hover:text-white transition-colors"
                    >
                      <span>View Event Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}