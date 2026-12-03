import React from 'react';
import { Globe, Zap, ShieldCheck, BarChart3 } from 'lucide-react';

const PlatformFeatures = () => {
  const features = [
    {
      icon: <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "Global & Local Drives",
      description:
        "Launch local neighborhood cleanups or coordinate international relief efforts in minutes with multi-timezone support.",
    },
    {
      icon: <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "One-Click Participation",
      description:
        "Join verified initiatives—both on-site and virtual—with a single click and connect directly with global volunteer leaders.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "Smart Creator Controls",
      description:
        "Manage schedules, track volunteer milestones, and communicate seamlessly with your team using built-in organizer tools.",
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "Verified Global Impact",
      description:
        "Measure real-time contributions, track community growth, and showcase transparent impact metrics across borders.",
    },
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400">
            Platform Features
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Built for Global & Local Action
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            A seamless platform empowering compassionate citizens to drive meaningful change across neighborhoods and borders.
          </p>
        </div>

        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-slate-800/80 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/50 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Card Title */}
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                {feature.title}
              </h3>

              {/* Card Description */}
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PlatformFeatures;