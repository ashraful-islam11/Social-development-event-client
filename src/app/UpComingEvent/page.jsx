import React from 'react';
import Link from 'next/link';
import { CalendarDays, PlusCircle } from 'lucide-react';
import EventsExplorer from './_components/EventCard';
import { useSession } from '@/lib/auth-client';

const UpcomingEventsHeader = async  () => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL}/socialEvent`,{cache: 'no-store'})
      const result = await response.json();
      console.log(result);

      // user information : 
     
   

  return (
    <header className="w-full bg-slate-50/70 dark:bg-slate-950 text-slate-800 dark:text-slate-200 py-8 sm:py-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#102B7B]/10 dark:bg-blue-500/15 border border-[#102B7B]/20 dark:border-blue-400/25 text-[#102B7B] dark:text-blue-400 text-xs font-semibold tracking-wide mb-3.5">
          <CalendarDays className="w-3.5 h-3.5 shrink-0" />
          <span>Future Community Drives</span>
        </div>

        {/* Title + Description & CTA Button Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div className="max-w-3xl space-y-2.5">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Upcoming Events
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Discover verified volunteer initiatives scheduled for upcoming dates. Past events are
              automatically excluded so you can focus on active drives that need support.
            </p>
          </div>

          {/* Primary Action Button (Logo Royal Blue) */}
          <div className="shrink-0">
            <Link
              href={'/CreateEvent'}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-xl bg-[#102B7B] hover:bg-[#16389e] dark:bg-[#102B7B] dark:hover:bg-blue-700 text-white text-sm font-semibold shadow-md shadow-[#102B7B]/20 dark:shadow-black/40 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#102B7B] dark:focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-950"
            >
              <PlusCircle className="w-4 h-4 shrink-0" />
              <span>Create Event</span>
            </Link>

          </div>

         
        </div>
      </div>


       <EventsExplorer result={result} />
    </header>
  );
};

export default UpcomingEventsHeader;