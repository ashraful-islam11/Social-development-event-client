import Link from "next/link";
import { ArrowLeft, Tag, MapPin, Calendar } from "lucide-react";
import EventInteractiveSection from "./_components/EventInteractiveSection";

const eventDetailsPage = async ({ params }) => {
    const { eventDetails } = await params;
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL}/socialEvent/${eventDetails}`,
        { cache: "no-store" }
    );
    const result = await res.json();

    const formattedDate = new Date(result.date).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    return (
        <div className="min-h-screen bg-[#f8fafc] py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <Link 
                    href="/upcoming-events" 
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800 mb-6 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Upcoming Events
                </Link>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    {/* Hero Banner Section */}
                    <div className="relative h-[340px] sm:h-[400px] w-full">
                        <img
                            src={result.thumbnail}
                            alt={result.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                        <div className="absolute top-6 left-6">
                            <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-slate-800 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm">
                                <Tag className="w-3.5 h-3.5 text-teal-600" />
                                {result.type}
                            </span>
                        </div>

                        <div className="absolute bottom-6 left-6 right-6 text-white">
                            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
                                {result.title}
                            </h1>
                            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-200 font-medium">
                                <div className="flex items-center gap-1.5">
                                    <MapPin className="w-4 h-4 text-teal-400" />
                                    <span>{result.location}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="w-4 h-4 text-teal-400" />
                                    <span>{formattedDate}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Interactive Content Body */}
                    <EventInteractiveSection event={result} />
                </div>
            </div>
        </div>
    );
};

export default eventDetailsPage;