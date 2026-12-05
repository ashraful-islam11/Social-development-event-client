import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, MapPin, Tag, ArrowRight } from 'lucide-react';

const formatEventDate = (dateVal) => {
  if (!dateVal) return 'Upcoming Date';
  const str = String(dateVal);
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(str)
    ? new Date(`${str}T00:00:00`)
    : new Date(str);

  if (Number.isNaN(parsed.getTime())) return str;

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
};

async function getUpcomingSixEvents() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000' ;
  const res = await fetch(`${baseUrl}/api/events/upcoming`, {
    cache: 'no-store', // দিন বদলালে বা নতুন ইভেন্ট যোগ হলে ফ্রেশ ডাটা পাবে
  });

  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data) ? data.slice(0, 6) : [];
}

export default async function RecentUpcomingEventsSection() {
  const events = await getUpcomingSixEvents();

  return (
    <section className="w-full py-10 sm:py-12 bg-slate-50/70 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#102B7B] dark:text-blue-400">
              Upcoming Initiatives
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              Recent Upcoming Events
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Latest 6 community drives scheduled in your city. Get involved today.
            </p>
          </div>

          <Link
            href="/UpcomingEvents" // আপনার Upcoming Events পেজের রাউট অনুযায়ী ঠিক করে নিন
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#102B7B] dark:text-blue-400 hover:underline shrink-0"
          >
            <span>View all events</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6 Cards Grid */}
        {events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => {
              const eventId = event?._id || event?.id || index;
              return (
                <article
                  key={eventId}
                  className="group flex flex-col bg-white dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-200"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                    {event?.thumbnail ? (
                      <>
                        <Image
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          src={event.thumbnail}
                          alt={event?.title || 'Community Event'}
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent pointer-events-none" />
                      </>
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-xs text-slate-500">
                        No Thumbnail Available
                      </div>
                    )}

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 dark:bg-slate-900/90 text-[#102B7B] dark:text-blue-400 border border-slate-200/80 dark:border-slate-700/80 shadow-sm backdrop-blur-md absolute top-3.5 left-3.5 z-10">
                      <Tag className="w-3 h-3 shrink-0" />
                      <span>{event?.type || 'Community'}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-950/80 text-white border border-white/15 backdrop-blur-md absolute bottom-3.5 left-3.5 z-10">
                      <Calendar className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                      <span>{formatEventDate(event?.date)}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="space-y-2.5">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-[#102B7B] dark:group-hover:text-blue-400 transition-colors">
                        {event?.title}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#102B7B] dark:text-blue-400">
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span className="line-clamp-1">{event?.location}</span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {event?.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/90">
                      <Link
                        href={`/UpComingEvent/${event?._id}`}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#102B7B] hover:bg-[#16389e] dark:hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200"
                      >
                        <span>View Event</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
            No upcoming events scheduled right now.
          </div>
        )}
      </div>
    </section>
  );
}