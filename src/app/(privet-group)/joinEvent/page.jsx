'use client';

import { useState } from 'react';
// import { useSession } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import { toast } from 'sonner';
import { useSession } from '@/lib/auth-client';

export default function JoinEventButton({ event, onVolunteerUpdate }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  const volunteers = Array.isArray(event?.volunteers) ? event.volunteers : [];
  const currentUserEmail = session?.user?.email;
  const isJoined = Boolean(
    currentUserEmail && volunteers.some((v) => v.email === currentUserEmail)
  );

  const handleJoinClick = async () => {
    if (status === 'loading' || loading) return;

    // লগইন না থাকলে লগইন পেজে রিডাইরেক্ট
    if (!session?.user) {
      toast.info('Please sign in first to join this event.');
      router.push(`/sign-in?callbackUrl=${encodeURIComponent(pathname)}`);
      return;
    }

    try {
      setLoading(true);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

      const res = await fetch(`${apiUrl}/socialEvent/${event._id}/volunteer`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user: {
            name: session.user.name || 'Volunteer',
            email: session.user.email,
            image: session.user.image || '',
          },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || 'Failed to update join status');
      }

      if (onVolunteerUpdate) {
        onVolunteerUpdate(data.volunteers);
      }

      if (data.joined) {
        toast.success('You have joined the event!');
      } else {
        toast.info('You left the event.');
      }
    } catch (err) {
      toast.error(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleJoinClick}
      disabled={loading}
      className={`px-4 py-2 rounded-md font-medium transition cursor-pointer disabled:opacity-60 ${
        isJoined
          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
          : 'bg-teal-600 text-white hover:bg-teal-700'
      }`}
    >
      {loading
        ? 'Processing...'
        : isJoined
          ? 'Joined (Click to Leave)'
          : 'Join Event'}
    </button>
  );
}