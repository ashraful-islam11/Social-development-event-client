'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Sparkles,
  Type,
  Tag,
  Calendar,
  MapPin,
  Image as ImageIcon,
  PlusCircle,
  Mail,
  AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { useSession } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
// import { useRouter } from 'next/router';

const CreateEventPage = () => {

  // আপনার Auth সিস্টেম (BetterAuth / Session) থেকে ইউজারের ইমেইল এখানে বসিয়ে দেবেন
  const {data:session} = useSession()
  const user = session?.user
  console.log(user, 'use e ki ki asbe')
  const organizerEmail = user?.email ;

  const organizerInfo =[user?.name, user?.image] 
  console.log(organizerInfo);

   const router = useRouter()

  // আজকের তারিখ YYYY-MM-DD ফরম্যাটে (ক্যালেন্ডারের min অ্যাট্রিবিউটের জন্য)
  const [todayStr, setTodayStr] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    type: 'Donation',
    date: '',
    location: '',
    thumbnail: '',
    description: '',
  });

  const [dateError, setDateError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const eventCategories = [
    'Donation',
    'Cleanup',
    'Plantation',
    'Winter Relief',
    'Food Drive',
    'Health Camp',
    'Education',
  ];

  // Quick photo presets (ক্লিক করলেই ইনপুট ফিল্ডে ইমেজ URL বসে যাবে)
  const photoPresets = [
    {
      label: 'Winter Clothes',
      url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80',
    },
    {
      label: 'Blanket Relief',
      url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80',
    },
    {
      label: 'Cleanup',
      url: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1000&q=80',
    },
    {
      label: 'Tree Plantation',
      url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  // ডেট ইনপুটে ফোকাস/ক্লিক করলে আজকের তারিখ min হিসেবে সেট করবে
  const handleDateFocus = () => {
    if (!todayStr) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      setTodayStr(`${yyyy}-${mm}-${dd}`);
    }
  };

  // Future Date চেক করার ফাংশন
  const validateFutureDate = (selectedDate) => {
    if (!selectedDate) return 'Event date is required.';
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const chosen = new Date(selectedDate + 'T00:00:00');
    if (chosen < today) {
      return 'Past dates are not allowed. Please select today or a future date.';
    }
    return '';
  };

  const handleDateChange = (e) => {
    const val = e.target.value;
    setFormData((prev) => ({ ...prev, date: val }));
    setDateError(validateFutureDate(val));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errorMsg = validateFutureDate(formData.date);
    if (errorMsg) {
      setDateError(errorMsg);
      toast.error(errorMsg);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        organizerName : user?.name, 
        organizerImage: user?.image,

        organizerEmail,
        createdAt: new Date().toISOString(),

      };

      console.log('Submitting Event:', payload);
      // এখানে আপনার Express API তে POST রিকোয়েস্ট পাঠাবেন
      // await fetch('http://localhost:5000/events', { method: 'POST', ... })

      const response = await fetch(`${process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL}/socialEvent`,{
           method: 'POST',
           headers: {
             'Content-Type': 'application/json'
           },
           body: JSON.stringify(payload)      
      })
      const result = await response.json() ;
      console.log(result);

      if(result.acknowledged){
           toast.success('Community event published successfully!');
           router.push('/UpComingEvent')

     
      }
        setFormData({
        title: '',
        type: 'Donation',
        date: '',
        location: '',
        thumbnail: '',
        description: '',
      });


   
    } catch (error) {
      toast.error('Failed to publish event. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-2xl mx-auto">
        {/* Top Back Navigation */}
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#102B7B] dark:hover:text-blue-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Upcoming Events</span>
        </Link>

        {/* Main Form Card */}
        <div className="bg-white dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl dark:shadow-2xl shadow-slate-200/70 dark:shadow-black/50 p-6 sm:p-10 transition-colors duration-200">
          {/* Header Badge & Title */}
          <div className="space-y-2 mb-8">
            {/* Logo-inspired Blue Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#102B7B]/10 dark:bg-blue-500/15 border border-[#102B7B]/25 dark:border-blue-400/30 text-[#102B7B] dark:text-blue-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Social Service Drive</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Create a Community Event
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Organize a local relief effort, environmental cleanup, or community support drive.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Event Title */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Event Title <span className="text-[#102B7B] dark:text-blue-400">*</span>
              </label>
              <div className="relative">
                <Type className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Winter Clothes Distribution - Mirpur 10, Dhaka"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-1 focus:ring-[#102B7B] dark:focus:ring-blue-500 transition-colors"
                />
              </div>
            </div>

            {/* Event Type & Event Date (2 Columns) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Event Type */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Event Type <span className="text-[#102B7B] dark:text-blue-400">*</span>
                </label>
                <div className="relative">
                  <Tag className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-1 focus:ring-[#102B7B] dark:focus:ring-blue-500 transition-colors"
                  >
                    {eventCategories.map((cat) => (
                      <option
                        key={cat}
                        value={cat}
                        className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      >
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Event Date (Must be Future Date) */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Event Date <span className="text-[#102B7B] dark:text-blue-400">*</span>
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    name="date"
                    required
                    min={todayStr || undefined}
                    value={formData.date}
                    onFocus={handleDateFocus}
                    onChange={handleDateChange}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-1 transition-colors dark:[color-scheme:dark] ${
                      dateError
                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500'
                        : 'border-slate-200 dark:border-slate-800 focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-[#102B7B] dark:focus:ring-blue-500'
                    }`}
                  />
                </div>
                {dateError ? (
                  <p className="flex items-center gap-1 text-xs text-rose-500 dark:text-rose-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{dateError}</span>
                  </p>
                ) : (
                  <p className="text-[11px] text-slate-500">
                    Dates must be in the future (today or later)
                  </p>
                )}
              </div>
            </div>

            {/* Location / Venue */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Location / Venue <span className="text-[#102B7B] dark:text-blue-400">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Mohammadpur Town Hall, Dhaka"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-1 focus:ring-[#102B7B] dark:focus:ring-blue-500 transition-colors"
                />
              </div>
            </div>

            {/* Thumbnail Image URL + Quick Presets */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Thumbnail Image URL <span className="text-[#102B7B] dark:text-blue-400">*</span>
              </label>
              <div className="relative">
                <ImageIcon className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  name="thumbnail"
                  required
                  value={formData.thumbnail}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-1 focus:ring-[#102B7B] dark:focus:ring-blue-500 transition-colors"
                />
              </div>

              {/* Quick photo presets */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 pt-1">
                <span>Quick photo presets:</span>
                {photoPresets.map((preset, idx) => (
                  <React.Fragment key={preset.label}>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, thumbnail: preset.url }))
                      }
                      className="text-[#102B7B] dark:text-blue-400 hover:underline font-medium transition-colors cursor-pointer"
                    >
                      {preset.label}
                    </button>
                    {idx < photoPresets.length - 1 && (
                      <span className="text-slate-400 dark:text-slate-600">•</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Event Description */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Event Description <span className="text-[#102B7B] dark:text-blue-400">*</span>
              </label>
              <textarea
                name="description"
                rows={4}
                required
                value={formData.description}
                onChange={handleChange}
                placeholder="Explain the purpose of the drive, volunteers required, items being distributed or tasks to complete..."
                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#102B7B] dark:focus:border-blue-500 focus:ring-1 focus:ring-[#102B7B] dark:focus:ring-blue-500 transition-colors resize-y"
              />
            </div>

            {/* Organizer Email Box */}
            <div className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-slate-100/90 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <Mail className="w-4 h-4 text-[#102B7B] dark:text-blue-400" />
                Organizer Email attached:
              </span>
              <span className="font-semibold text-[#102B7B] dark:text-blue-400">
                {organizerEmail}
              </span>
            </div>

            {/* Submit Button (Logo Royal Blue) */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-xl bg-[#102B7B] hover:bg-[#16389e] dark:bg-[#102B7B] dark:hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#102B7B]/25 dark:shadow-black/50 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{isSubmitting ? 'Publishing Event...' : 'Publish Event'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CreateEventPage;