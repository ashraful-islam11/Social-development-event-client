"use client"
import Link from 'next/link';
import {
  Globe,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Calendar,
  PlusCircle,
  LayoutDashboard,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { useEffect, useState } from 'react';


const FooterSection = () => {
  const exploreLinks = [
    { name: 'Upcoming Events', href: '/UpComingEvent', icon: Calendar },
    { name: 'Create an Event', href: '/CreateEvent', icon: PlusCircle },
    { name: 'Manage My Events', href: '/manage-Events', icon: LayoutDashboard },
    { name: 'My Joined Events', href: '/joinedEvent', icon: CheckCircle2 },
  ];

  const activeCauses = [
    { title: 'Winter Warmth & Relief', tag: 'Local' },
    { title: 'Urban River Cleanup', tag: 'Local' },
    { title: 'Mass Tree Plantation', tag: 'Local' },
    { title: 'Emergency Food & Medical Aid', tag: 'Global' },
    { title: 'Displaced Youth Education', tag: 'Global' },
    { title: 'Mobile Medical Camps', tag: 'Global' },
  ];



  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Column 1: Brand & Mission (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Civic<span className="text-emerald-400">Care</span>
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              A community-driven event management &amp; philanthropic platform empowering everyday citizens to create, join, and track impactful social development drives—locally and across borders.
            </p>

            {/* Impact Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                <p className="text-lg font-bold text-white">50+ Drives</p>
                <p className="text-xs text-slate-400">Local &amp; Global Reach</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                <p className="text-lg font-bold text-emerald-400">100% Direct</p>
                <p className="text-xs text-slate-400">Community Verified</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Dhaka, Bangladesh • Worldwide Humanitarian Network</span>
            </div>
          </div>

          {/* Column 2: Explore Platform (Exact Match - 3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Explore Platform
            </h3>
            <ul className="space-y-3">
              {exploreLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2.5 text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                    >
                      <Icon className="w-4 h-4 text-slate-500" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Active Causes - Local & Global (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Active Causes
            </h3>
            <ul className="space-y-2.5">
              {activeCauses.map((cause) => (
                <li
                  key={cause.title}
                  className="flex items-center justify-between gap-2 text-sm text-slate-400"
                >
                  <span className="truncate">{cause.title}</span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                      cause.tag === 'Local'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    }`}
                  >
                    {cause.tag}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Community Spirit (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Community Spirit
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Every action counts. Connect with local volunteers and global humanitarian missions to create lasting change.
            </p>
            <div className="space-y-2.5 pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% Volunteer Driven</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs font-medium">
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span>Global &amp; Local Impact</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p >© CivicCare. 2026 Built for social impact &amp; community action.</p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Transparent &amp; Verified Initiatives
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;