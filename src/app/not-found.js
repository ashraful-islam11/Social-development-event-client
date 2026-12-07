import Link from "next/link";
import { Compass, Home, ArrowLeft, CalendarSearch } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-16 text-slate-800 dark:bg-slate-950 dark:text-slate-200">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200/90 bg-white p-8 text-center shadow-[0_12px_40px_-12px_rgba(16,43,123,0.12)] sm:p-10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
        {/* Top Icon */}
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102B7B]/10 text-[#102B7B] dark:bg-blue-500/15 dark:text-blue-400">
          <Compass className="h-7 w-7" />
        </div>

        {/* 404 Badge */}
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#102B7B] dark:text-blue-400">
          Error 404
        </p>

        {/* Heading */}
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Page Not Found
        </h1>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          The page or drive link you are looking for does not exist, was moved,
          or the URL has a typo.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#102B7B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0c205c] dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/UpComingEvent"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80"
          >
            <CalendarSearch className="h-4 w-4" />
            <span>Upcoming Events</span>
          </Link>
        </div>

        {/* Subtle Helper Link */}
        <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#102B7B] dark:text-slate-400 dark:hover:text-blue-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to safe route</span>
          </Link>
        </div>
      </div>
    </main>
  );
}