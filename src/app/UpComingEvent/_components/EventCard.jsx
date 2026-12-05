'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  Tag,
  Calendar,
  MapPin,
  User,
  ArrowRight,
  CalendarX2,
  RotateCcw,
} from 'lucide-react';
import Image from 'next/image';

const FILTER_CATEGORIES = [
  'All',
  'Donation',
  'Cleanup',
  'Plantation',
  'Winter Relief',
  'Food Drive',
  'Health Camp',
  'Education',
];

const parseEventDate = (dateStr) => {
  if (!dateStr) return null;

  // YYYY-MM-DD ফরম্যাট হলে লোকাল মিডনাইটে পার্স করা নিরাপদ
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const [year, month, day] = dateStr.split('-').map(Number);
    const localDate = new Date(year, month - 1, day, 0, 0, 0, 0);
    return Number.isNaN(localDate.getTime()) ? null : localDate;
  }

  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  parsed.setHours(0, 0, 0, 0);
  return parsed;
};

const formatEventDate = (dateStr) => {
  if (!dateStr) return 'Upcoming Date';
  const parsed = parseEventDate(dateStr);
  if (!parsed) return dateStr;

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
};

const EventsExplorer = ({ result }) => {
  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // শুধু আজকের তারিখ বা তার পরের (upcoming/future) ইভেন্টগুলো রাখা হচ্ছে
  const eventsList = useMemo(() => {
    if (!Array.isArray(result)) return [];

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    return result.filter((event) => {
      const eventDate = parseEventDate(event?.date);
      // তারিখ না থাকলে বা আজকের/ভবিষ্যতের তারিখ হলে দেখাবে; অতীতের তারিখ হলে বাদ দেবে
      if (!eventDate) return true;
      return eventDate >= todayStart;
    });
  }, [result]);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return eventsList.filter((event) => {
      const matchesType =
        selectedType === 'All' ||
        event?.type?.toLowerCase() === selectedType.toLowerCase();

      if (!matchesType) return false;
      if (!query) return true;

      const titleMatch = event?.title?.toLowerCase().includes(query);
      const locationMatch = event?.location?.toLowerCase().includes(query);
      const typeMatch = event?.type?.toLowerCase().includes(query);
      const descMatch = event?.description?.toLowerCase().includes(query);

      return Boolean(titleMatch || locationMatch || typeMatch || descMatch);
    });
  }, [eventsList, selectedType, searchQuery]);

  const handleResetFilters = () => {
    setSelectedType('All');
    setSearchQuery('');
  };

  return (
    <section className="w-full bg-slate-50/70 dark:bg-slate-950 text-slate-800 dark:text-slate-200 py-8 sm:py-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Filter Pills & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
            {FILTER_CATEGORIES.map((category) => {
              const isActive = selectedType === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedType(category)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#102B7B] text-white border-[#102B7B] dark:bg-[#102B7B] dark:text-white dark:border-blue-500/60 shadow-sm shadow-[#102B7B]/25'
                      : 'bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#102B7B]/40 dark:hover:border-blue-400/40 hover:text-[#102B7B] dark:hover:text-blue-400'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events or areas..."
              aria-label="Search events or areas"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-1 focus:ring-[#102B7B] dark:focus:ring-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Events Grid or Empty State */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event, index) => {
              const eventKey = event?._id || event?.id || `${event?.title}-${index}`;
              const organizerName =
                event?.organizerName ||
                (event?.organizerEmail ? event.organizerEmail.split('@')[0] : 'CivicCare Team');

              return (
                <article
                  key={eventKey}
                  className="group flex flex-col bg-white dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-black/50 hover:border-[#102B7B]/30 dark:hover:border-blue-500/30 transition-all duration-200"
                >
                  {/* Thumbnail + Overlay Badges */}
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

                    {/* Top-Left Category Badge */}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 dark:bg-slate-900/90 text-[#102B7B] dark:text-blue-400 border border-slate-200/80 dark:border-slate-700/80 shadow-sm backdrop-blur-md absolute top-3.5 left-3.5 z-10">
                      <Tag className="w-3 h-3 shrink-0" />
                      <span>{event?.type || 'Community'}</span>
                    </span>

                    {/* Bottom-Left Date Badge */}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-950/80 text-white border border-white/15 backdrop-blur-md absolute bottom-3.5 left-3.5 z-10">
                      <Calendar className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                      <span>{formatEventDate(event?.date)}</span>
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="space-y-2.5">
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-[#102B7B] dark:group-hover:text-blue-400 transition-colors">
                        {event?.title}
                      </h2>

                      <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#102B7B] dark:text-blue-400">
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span className="line-clamp-1">{event?.location}</span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {event?.description}
                      </p>
                    </div>

                    {/* Organizer & Action Button */}
                    <div className="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800/90">
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        <User className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                        <span className="truncate">{organizerName}</span>
                      </div>

                      <Link
                        href={`/UpComingEvent/${event._id}`}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#102B7B] hover:bg-[#16389e] dark:bg-[#102B7B] dark:hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm shadow-[#102B7B]/20 transition-all duration-200"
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
          /* Empty State */
          <div className="flex flex-col items-center justify-center text-center py-16 px-4 rounded-2xl bg-white dark:bg-slate-900/80 border border-dashed border-slate-300 dark:border-slate-800 space-y-3">
            <CalendarX2 className="w-10 h-10 text-[#102B7B] dark:text-blue-400" />
            <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
              No matching events found
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
              Try switching to another category pill or clearing your search keyword to view available drives.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#102B7B] hover:bg-[#16389e] dark:hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventsExplorer;