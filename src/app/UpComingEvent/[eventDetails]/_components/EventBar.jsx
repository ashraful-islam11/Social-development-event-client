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
import { authClient } from "@/lib/auth-client";

const EventActionBar = ({ event, volunteers, setVolunteers }) => {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const [loading, setLoading] = useState(false);
    const [joined, setJoined] = useState(false);

    useEffect(() => {
        if (user?.email && Array.isArray(volunteers)) {
            const hasJoined = volunteers.some((v) => v.email === user.email);
            setJoined(hasJoined);
        } else {
            setJoined(false);
        }
    }, [user, volunteers]);

    const isOrganizer = user?.email && event?.organizerEmail === user.email;

    const handleJoinToggle = async () => {
        if (!user) {
            toast.info("Please sign in to join this event");
            router.push("/sign-in");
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:px-6 bg-muted/40 border border-border rounded-2xl transition-colors duration-300">
            {/* Left Side: Volunteer Count */}
            <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Users className="w-5 h-5" />
                </div>
                <div>
                    <p className="font-bold text-foreground text-sm sm:text-base">
                        {volunteerCount} {volunteerCount === 1 ? "Volunteer" : "Volunteers"} Joined
                    </p>
                    <p className="text-xs text-muted-foreground">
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
                    className="p-2.5 rounded-xl border border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground transition-colors cursor-pointer"
                >
                    <Share2 className="w-4 h-4" />
                </button>

                {!isPending && isOrganizer ? (
                    <Link
                        href={`/manage-Events`}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border transition-all shadow-xs"
                    >
                        <Settings className="w-4 h-4" />
                        <span>Manage Event</span>
                    </Link>
                ) : (
                    <button
                        onClick={handleJoinToggle}
                        disabled={loading || isPending}
                        className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all cursor-pointer shadow-xs disabled:opacity-60 ${
                            joined
                                ? "bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                                : "bg-teal-600 hover:bg-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500"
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
