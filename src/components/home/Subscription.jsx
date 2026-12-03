'use client';

import React, { useState } from 'react';
import { Bell, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';


const SubscriptionSection = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsSubscribed(true);
    toast.error("Thank you for subscribing to community alerts!");
  };

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
          <Bell className="w-3.5 h-3.5" />
          <span>Stay Connected</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Subscribe to Global & Local Alerts
        </h2>

        <p className="text-slate-300 text-base sm:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Never miss an opportunity to make a difference. Get notified about critical emergency relief, environmental drives, and community campaigns worldwide.
        </p>

        {/* Conditional Rendering: Form vs Success Badge */}
        {isSubscribed ? (
          <div className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold text-sm sm:text-base shadow-lg">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>You&apos;re subscribed to local / global community alerts!</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubscribe}
            className="max-w-md mx-auto flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-5 py-4 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-slate-800 transition-all text-base shadow-inner"
            />
            <button
              type="submit"
              className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base transition-all duration-200 shadow-lg shadow-blue-600/30 flex items-center justify-center cursor-pointer"
            >
              <span>Subscribe</span>
            </button>
          </form>
        )}

        <div className="mt-8 flex items-center justify-center space-x-6 text-xs text-slate-400">
          <span className="flex items-center">
            <ShieldCheck className="w-4 h-4 text-emerald-400 mr-1.5" />
            No spam guaranteed
          </span>
          <span>•</span>
          <span>Unsubscribe at any time</span>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionSection;