// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import { Calendar, MapPin, Users, Sparkles, ArrowUpRight, Flame } from "lucide-react";

// const formatDate = (dateVal) => {
//   if (!dateVal) return "Coming Soon";
//   const str = String(dateVal);
//   const parsed = /^\d{4}-\d{2}-\d{2}$/.test(str)
//     ? new Date(`${str}T00:00:00`)
//     : new Date(str);

//   if (Number.isNaN(parsed.getTime())) return str;

//   return new Intl.DateTimeFormat("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   }).format(parsed);
// };

// export default function FeaturedUpcomingBannerCard() {
//   const [event, setEvent] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let active = true;

//     async function loadNextEvent() {
//       try {
//         const baseUrl =
//           process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
//         const res = await fetch(`${baseUrl}/api/events/upcoming-one`, {
//           cache: "no-store",
//         });

//         if (!res.ok) {
//           if (active) setEvent(null);
//           return;
//         }

//         const data = await res.json();
//         const item = Array.isArray(data) ? data[0] || null : data || null;
//      console.log(data,'kdjkskskljkljkjksjkjkj')
//         if (active) setEvent(item);
//       } catch (err) {
//         console.error("Failed to fetch upcoming banner event:", err);
//         if (active) setEvent(null);
//       } finally {
//         if (active) setLoading(false);
//       }
//     }

//     loadNextEvent();

//     return () => {
//       active = false;
//     };
//   }, []);

//   if (loading) {
//     return (
//       <div className="w-full animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900">
//         <div className="h-5 w-36 rounded-full bg-slate-200 dark:bg-slate-800" />
//         <div className="mt-4 h-7 w-4/5 rounded-lg bg-slate-200 dark:bg-slate-800" />
//         <div className="mt-2 h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
//         <div className="mt-5 h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800" />
//       </div>
//     );
//   }

//   if (!event) {
//     return (
//       <div className="w-full rounded-2xl border border-blue-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900">
//         <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#102B7B] dark:bg-blue-950/70 dark:text-blue-300">
//           <Sparkles className="h-3.5 w-3.5" />
//           <span>Next Upcoming Drive</span>
//         </div>
//         <h3 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
//           New Community Drives Launching Soon
//         </h3>
//         <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
//           Stay tuned for upcoming volunteer initiatives in your area.
//         </p>
//       </div>
//     );
//   }

//   const currentJoined = Number(
//     event?.volunteersJoined ??
//       event?.joinedCount ??
//       event?.participants?.length ??
//       0
//   );
//   const goal = Number(event?.volunteerGoal ?? event?.goal ?? 100) || 100;
//   const progressPercent = Math.min(
//     100,
//     Math.max(8, Math.round((currentJoined / goal) * 100))
//   );
//   const eventHref = `/UpComingEvent/${event?._id || event?.id || ""}`;

//   return (
//     <div className="relative w-full overflow-hidden rounded-2xl border-2 border-[#102B7B]/25 bg-white p-6 shadow-[0_22px_55px_-14px_rgba(16,43,123,0.28)] ring-2 ring-[#102B7B]/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#102B7B]/50 dark:border-blue-500/40 dark:bg-slate-900 dark:ring-blue-500/15 dark:shadow-none sm:p-7">
//       {/* Top Highlight Strip */}
//       <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#102B7B] via-blue-600 to-emerald-500" />

//       {/* Top Row: Urgent Badge + Date + Open Button */}
//       <div className="flex flex-wrap items-center justify-between gap-2">
//         <span className="inline-flex items-center gap-1.5 rounded-full bg-[#102B7B] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
//           <Flame className="h-3.5 w-3.5 text-amber-300" />
//           <span>Next Upcoming</span>
//         </span>

//         <div className="flex items-center gap-2">
//           <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 px-3 py-1 text-xs font-extrabold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
//             <Calendar className="h-3.5 w-3.5" />
//             <span>{formatDate(event?.date)}</span>
//           </span>

//           <Link
//             href={eventHref}
//             className="inline-flex items-center gap-1 rounded-xl bg-[#102B7B] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0c205c] dark:bg-blue-600 dark:hover:bg-blue-500"
//           >
//             <span>Open</span>
//             <ArrowUpRight className="h-3.5 w-3.5" />
//           </Link>
//         </div>
//       </div>

//       {/* Main Title & Description */}
//       <div className="mt-4 space-y-2">
//         <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
//           {event?.title || "Community Drive"}
//         </h3>
//         <p className="line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
//           {event?.description ||
//             "Join local volunteers and make a direct impact in your community."}
//         </p>
//       </div>

//       {/* Location & Joined Count */}
//       <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-300 sm:text-sm">
//         <div className="flex items-center gap-2">
//           <MapPin className="h-4 w-4 shrink-0 text-[#102B7B] dark:text-blue-400" />
//           <span className="line-clamp-1">{event?.location || "City Center"}</span>
//         </div>

//         <div className="flex items-center gap-2">
//           <Users className="h-4 w-4 shrink-0 text-[#102B7B] dark:text-blue-400" />
//           <span>
//             <strong className="font-extrabold text-slate-900 dark:text-white">
//               {currentJoined}
//             </strong>{" "}
//             Volunteers Already Joined
//           </span>
//         </div>
//       </div>

//       {/* Volunteer Goal Progress Bar */}
//       <div className="mt-5 rounded-xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70 dark:bg-slate-800/60 dark:ring-slate-700/60">
//         <div className="mb-2 flex items-center justify-between text-xs font-bold">
//           <span className="text-slate-600 dark:text-slate-300">Volunteer Goal</span>
//           <span className="text-[#102B7B] dark:text-blue-400">
//             {currentJoined} / {goal} Joined
//           </span>
//         </div>
//         <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
//           <div
//             className="h-full rounded-full bg-gradient-to-r from-[#102B7B] via-blue-600 to-emerald-500 transition-all duration-500"
//             style={{ width: `${progressPercent}%` }}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, MapPin, Users, Sparkles, ArrowUpRight, Flame } from "lucide-react";

const formatDate = (dateVal) => {
  if (!dateVal) return "Coming Soon";
  const str = String(dateVal);
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(str)
    ? new Date(`${str}T00:00:00`)
    : new Date(str);

  if (Number.isNaN(parsed.getTime())) return str;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
};

const getJoinedVolunteersCount = (event) => {
  if (!event) return 0;

  if (Array.isArray(event.volunteersJoined)) return event.volunteersJoined.length;
  if (Array.isArray(event.joinedVolunteers)) return event.joinedVolunteers.length;
  if (Array.isArray(event.participants)) return event.participants.length;
  if (Array.isArray(event.volunteers)) return event.volunteers.length;

  const candidates = [
    event.volunteersJoined,
    event.joinedVolunteers,
    event.volunteersCount,
    event.joinedCount,
    event.totalVolunteers,
  ];

  for (const val of candidates) {
    if (typeof val === "number" && !Number.isNaN(val)) return val;
    if (typeof val === "string" && val.trim() !== "" && !Number.isNaN(Number(val))) {
      return Number(val);
    }
  }

  return 0;
};

const getVolunteerGoal = (event) => {
  if (!event) return 100;

  const candidates = [
    event.volunteerGoal,
    event.goal,
    event.targetVolunteers,
    event.maxVolunteers,
    event.capacity,
  ];

  for (const val of candidates) {
    const num = Number(val);
    if (!Number.isNaN(num) && num > 0) return num;
  }

  return 100;
};

export default function FeaturedUpcomingBannerCard() {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadNextEvent() {
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
        const res = await fetch(`${baseUrl}/api/events/upcoming-one`, {
          cache: "no-store",
        });

        if (!res.ok) {
          if (active) setEvent(null);
          return;
        }

        const data = await res.json();
        const item = Array.isArray(data) ? data[0] || null : data || null;

        if (active) setEvent(item);
      } catch (err) {
        console.error("Failed to fetch upcoming banner event:", err);
        if (active) setEvent(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadNextEvent();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="w-full animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900">
        <div className="h-5 w-36 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="mt-4 h-7 w-4/5 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="mt-2 h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
        <div className="mt-5 h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="w-full rounded-2xl border border-blue-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#102B7B] dark:bg-blue-950/70 dark:text-blue-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Next Upcoming Drive</span>
        </div>
        <h3 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
          New Community Drives Launching Soon
        </h3>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Stay tuned for upcoming volunteer initiatives in your area.
        </p>
      </div>
    );
  }

  const currentJoined = getJoinedVolunteersCount(event);
  const goal = getVolunteerGoal(event);
  const progressPercent =
    currentJoined <= 0
      ? 0
      : Math.min(100, Math.max(6, Math.round((currentJoined / goal) * 100)));
  const eventHref = `/UpComingEvent/${event?._id || event?.id || ""}`;

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border-2 border-[#102B7B]/25 bg-white p-6 shadow-[0_22px_55px_-14px_rgba(16,43,123,0.28)] ring-2 ring-[#102B7B]/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#102B7B]/50 dark:border-blue-500/40 dark:bg-slate-900 dark:ring-blue-500/15 dark:shadow-none sm:p-7">
      {/* Top Highlight Strip */}
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#102B7B] via-blue-600 to-emerald-500" />

      {/* Top Row: Urgent Badge + Date + Open Button */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#102B7B] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
          <Flame className="h-3.5 w-3.5 text-amber-300" />
          <span>Next Upcoming</span>
        </span>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/90 px-3 py-1 text-xs font-extrabold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
            <Calendar className="h-3.5 w-3.5" />
            <span>{formatDate(event?.date)}</span>
          </span>

          <Link
            href={eventHref}
            className="inline-flex items-center gap-1 rounded-xl bg-[#102B7B] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0c205c] dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <span>Open</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Main Title & Description */}
      <div className="mt-4 space-y-2">
        <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
          {event?.title || "Community Drive"}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {event?.description ||
            "Join local volunteers and make a direct impact in your community."}
        </p>
      </div>

      {/* Location & Joined Count */}
      <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-300 sm:text-sm">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0 text-[#102B7B] dark:text-blue-400" />
          <span className="line-clamp-1">{event?.location || "City Center"}</span>
        </div>

        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 shrink-0 text-[#102B7B] dark:text-blue-400" />
          <span>
            <strong className="font-extrabold text-slate-900 dark:text-white">
              {currentJoined}
            </strong>{" "}
            Volunteers Already Joined
          </span>
        </div>
      </div>

      {/* Volunteer Goal Progress Bar */}
      <div className="mt-5 rounded-xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70 dark:bg-slate-800/60 dark:ring-slate-700/60">
        <div className="mb-2 flex items-center justify-between text-xs font-bold">
          <span className="text-slate-600 dark:text-slate-300">Volunteer Goal</span>
          <span className="text-[#102B7B] dark:text-blue-400">
            {currentJoined} / {goal} Joined
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#102B7B] via-blue-600 to-emerald-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}