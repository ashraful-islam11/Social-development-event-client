// "use client";

// import { useState } from "react";
// import { Users, Share2, HeartHandshake, CheckCircle2 } from "lucide-react";

// const EventActionBar = ({ event }) => {
//     const [joined, setJoined] = useState(false);
//     const [volunteerCount, setVolunteerCount] = useState(event?.volunteersCount || 0);

//     const handleJoinToggle = () => {
//         // এখানে আপনার ব্যাকএন্ড API কল করতে পারেন
//         if (joined) {
//             setJoined(false);
//             setVolunteerCount((prev) => Math.max(0, prev - 1));
//         } else {
//             setJoined(true);
//             setVolunteerCount((prev) => prev + 1);
//         }
//     };

//     const handleShare = () => {
//         if (typeof window !== "undefined") {
//             navigator.clipboard.writeText(window.location.href);
//             alert("Event link copied to clipboard!");
//         }
//     };

//     return (
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:px-6 bg-slate-50/70 border border-slate-200/80 rounded-2xl">
//             {/* Left Side: Volunteer Count */}
//             <div className="flex items-center gap-3.5">
//                 <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shrink-0">
//                     <Users className="w-5 h-5" />
//                 </div>
//                 <div>
//                     <p className="font-bold text-slate-900 text-sm sm:text-base">
//                         {volunteerCount} {volunteerCount === 1 ? "Volunteer" : "Volunteers"} Joined
//                     </p>
//                     <p className="text-xs text-slate-500">
//                         {joined 
//                             ? "You are confirmed for this initiative" 
//                             : "Sign up to join hands for this drive"}
//                     </p>
//                 </div>
//             </div>

//             {/* Right Side: Share & Join Button */}
//             <div className="flex items-center gap-3">
//                 <button
//                     onClick={handleShare}
//                     title="Share Event"
//                     className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
//                 >
//                     <Share2 className="w-4 h-4" />
//                 </button>

//                 <button
//                     onClick={handleJoinToggle}
//                     className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all cursor-pointer shadow-xs ${
//                         joined
//                             ? "bg-emerald-600 hover:bg-emerald-700"
//                             : "bg-teal-600 hover:bg-teal-700"
//                     }`}
//                 >
//                     {joined ? (
//                         <>
//                             <CheckCircle2 className="w-4 h-4" />
//                             <span>Joined (Click to Leave)</span>
//                         </>
//                     ) : (
//                         <>
//                             <HeartHandshake className="w-4 h-4" />
//                             <span>Join Event</span>
//                         </>
//                     )}
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default EventActionBar;

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Users, 
  Share2, 
  HeartHandshake, 
  CheckCircle2, 
  Settings, 
  Loader2 
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client"; // আপনার Better Auth client-এর সঠিক পাথ দিন

const EventActionBar = ({ event, volunteers, setVolunteers }) => {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const [loading, setLoading] = useState(false);
    const [joined, setJoined] = useState(false);

    // ইউজার আগে থেকেই জয়েন করা আছে কি না তা চেক করা
    useEffect(() => {
        if (user?.email && Array.isArray(volunteers)) {
            const hasJoined = volunteers.some((v) => v.email === user.email);
            setJoined(hasJoined);
        } else {
            setJoined(false);
        }
    }, [user, volunteers]);

    // চেক করা বর্তমান ইউজার এই ইভেন্টের অর্গানাইজার কি না
    const isOrganizer = user?.email && event?.organizerEmail === user.email;

    const handleJoinToggle = async () => {
        // ১. লগইন না থাকলে সাইন-ইন পেজে নিয়ে যাবে
        if (!user) {
            toast.info("Please sign in to join this event");
            router.push("/login"); // আপনার সাইন-ইন রাউট অনুযায়ী পরিবর্তন করুন (যেমন /sign-in)
            return;
        }

        try {
            setLoading(true);
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL}/socialEvent/${event._id}/join`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        userId: user.id,
                        name: user.name,
                        email: user.email,
                        image: user.image,
                    }),
                }
            );

            const data = await res.json();

            if (!res.ok) {
                toast.error(data.message || "Something went wrong");
                return;
            }

            // স্টেট ও নিচের Confirmed Volunteers লিস্ট আপডেট করা
            setVolunteers(data.volunteers);
            setJoined(data.action === "joined");

            if (data.action === "joined") {
                toast.success("You have successfully joined this event! Thank you for gathering hands for good!");
            } else {
                toast.info("You have left the event.");
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to connect to the server");
        } finally {
            setLoading(false);
        }
    };

    const handleShare = () => {
        if (typeof window !== "undefined") {
            navigator.clipboard.writeText(window.location.href);
            toast.success("Event link copied to clipboard!");
        }
    };

    const volunteerCount = volunteers?.length || 0;

    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:px-6 bg-slate-50/70 border border-slate-200/80 rounded-2xl">
            {/* Left Side: Volunteer Count */}
            <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shrink-0">
                    <Users className="w-5 h-5" />
                </div>
                <div>
                    <p className="font-bold text-slate-900 text-sm sm:text-base">
                        {volunteerCount} {volunteerCount === 1 ? "Volunteer" : "Volunteers"} Joined
                    </p>
                    <p className="text-xs text-slate-500">
                        {isOrganizer
                            ? "You are the organizer of this initiative"
                            : joined
                            ? "You are confirmed for this initiative"
                            : "Sign up to join hands for this drive"}
                    </p>
                </div>
            </div>

            {/* Right Side: Share & Action Button */}
            <div className="flex items-center gap-3">
                <button
                    onClick={handleShare}
                    title="Share Event"
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
                >
                    <Share2 className="w-4 h-4" />
                </button>

                {!isPending && isOrganizer ? (
                    // অর্গানাইজার হলে Manage Event বাটন দেখাবে
                    <Link
                        href={`/manage-events/${event._id}`} // আপনার ম্যানেজ ইভেন্ট রাউট অনুযায়ী দিন
                        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-slate-800 hover:bg-slate-900 transition-all shadow-xs"
                    >
                        <Settings className="w-4 h-4" />
                        <span>Manage Event</span>
                    </Link>
                ) : (
                    // সাধারণ ইউজার বা লগআউট অবস্থায় Join / Joined বাটন দেখাবে
                    <button
                        onClick={handleJoinToggle}
                        disabled={loading || isPending}
                        className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all cursor-pointer shadow-xs disabled:opacity-60 ${
                            joined
                                ? "bg-emerald-600 hover:bg-emerald-700"
                                : "bg-teal-600 hover:bg-teal-700"
                        }`}
                    >
                        {loading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : joined ? (
                            <>
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Joined (Click to Leave)</span>
                            </>
                        ) : (
                            <>
                                <HeartHandshake className="w-4 h-4" />
                                <span>Join Event</span>
                            </>
                        )}
                    </button>
                )}
            </div>
        </div>
    );
};

export default EventActionBar;