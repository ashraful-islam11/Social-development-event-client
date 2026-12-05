"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  MapPin,
  Tag,
  Eye,
  Pencil,
  Trash2,
  PlusCircle,
  Loader2,
  X,
  FolderKanban,
} from "lucide-react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

const EVENT_TYPES = [
  "Donation",
  "Cleanup",
  "Plantation",
  "Winter Relief",
  "Food Drive",
  "Health Camp",
  "Education",
];

export default function ManageEventsPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  // Edit Modal State
  const [editingEvent, setEditingEvent] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    type: "Health Camp",
    date: "",
    location: "",
    thumbnail: "",
    description: "",
  });

  useEffect(() => {
    if (!isPending && !user) {
      router.push("/sign-in");
      return;
    }

    const fetchMyEvents = async () => {
      if (!user?.email) return;

      try {
        setLoading(true);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL}/my-events?email=${encodeURIComponent(
            user.email
          )}`
        );
        const data = await res.json();

        if (Array.isArray(data)) {
          setEvents(data);
        }
      } catch (error) {
        console.error("Error loading events:", error);
        toast.error("Failed to load your events");
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchMyEvents();
    }
  }, [user, isPending, router]);

  // Open Edit Modal & prefill event values
  const handleOpenEdit = (event) => {
    setEditingEvent(event);

    // Date input (YYYY-MM-DD) ফরম্যাটে মান রূপান্তর
    let formattedInputDate = "";
    if (event.date) {
      const parsedDate = new Date(event.date);
      if (!isNaN(parsedDate.getTime())) {
        formattedInputDate = parsedDate.toISOString().split("T")[0];
      } else {
        formattedInputDate = event.date;
      }
    }

    setFormData({
      title: event.title || "",
      type: event.type || "Health Camp",
      date: formattedInputDate,
      location: event.location || "",
      thumbnail: event.thumbnail || "",
      description: event.description || "",
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Save Updated Event
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editingEvent?._id) return;

    try {
      setSavingEdit(true);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL}/socialEvent/${editingEvent._id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Failed to update event");
        return;
      }

      setEvents((prev) =>
        prev.map((item) =>
          item._id === editingEvent._id ? data.event || { ...item, ...formData } : item
        )
      );

      toast.success("Event updated successfully!");
      setEditingEvent(null);
    } catch (error) {
      console.error("Update error:", error);
      toast.error("Server error while updating event");
    } finally {
      setSavingEdit(false);
    }
  };

  // Delete Event
  const handleDeleteEvent = async (eventId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this event?"
    );
    if (!confirmDelete) return;

    try {
      setDeletingId(eventId);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SOCIAL_DEVELOPMENT_SERVER_BASE_URL}/socialEvent/${eventId}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Failed to delete event");
        return;
      }

      setEvents((prev) => prev.filter((item) => item._id !== eventId));
      toast.success("Event deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete event");
    } finally {
      setDeletingId(null);
    }
  };

  if (isPending || loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3 bg-background text-foreground">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-sm font-medium text-muted-foreground">
          Loading your created events...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-border pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-2">
              <FolderKanban className="w-4 h-4" />
              <span>ORGANIZER DASHBOARD</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Manage My Events ({events.length})
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              View, edit, or delete the social initiatives you have created.
            </p>
          </div>

          <Link href="/CreateEvent">
            <Button className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white gap-2 cursor-pointer">
              <PlusCircle className="w-4 h-4" />
              <span>Create New Event</span>
            </Button>
          </Link>
        </div>

        {/* Empty State */}
        {events.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-border bg-card">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <FolderKanban className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">
              No Events Created Yet
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
              You haven&apos;t created any events yet. Start a community initiative today!
            </p>
            <Link href="/CreateEvent">
              <Button className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white cursor-pointer">
                Create Your First Event
              </Button>
            </Link>
          </div>
        ) : (
          /* Events Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => {
              const formattedDate = new Date(event.date).toLocaleDateString(
                "en-US",
                {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }
              );

              return (
                <div
                  key={event._id}
                  className="group flex flex-col justify-between bg-card text-card-foreground rounded-2xl border border-border overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative h-48 w-full overflow-hidden">
                      <img
                        src={event.thumbnail}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1.5 bg-background/90 backdrop-blur-md text-foreground border border-border/50 text-xs font-semibold px-3 py-1 rounded-full">
                          <Tag className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                          {event.type}
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-5 space-y-3">
                      <h2 className="text-lg font-bold text-foreground line-clamp-1">
                        {event.title}
                      </h2>

                      <div className="space-y-1.5 text-xs font-medium text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span>{formattedDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                          <span className="truncate">{event.location}</span>
                        </div>
                      </div>

                      {event.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2 pt-1">
                          {event.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Card Footer: View, Edit, Delete */}
                  <div className="px-5 pb-5 pt-3 border-t border-border/60 flex items-center gap-2">
                    <Link
                      href={`/UpComingEvent/${event._id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-muted hover:bg-accent text-foreground transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleOpenEdit(event)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-blue-600/10 hover:bg-blue-600 text-blue-600 hover:text-white dark:text-blue-400 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      disabled={deletingId === event._id}
                      onClick={() => handleDeleteEvent(event._id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-red-600/10 hover:bg-red-600 text-red-600 hover:text-white dark:text-red-400 dark:hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {deletingId === event._id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Update Event Modal */}
      {editingEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-xl rounded-2xl border border-border bg-card text-card-foreground shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  Update Event
                </h2>
                <p className="text-xs text-muted-foreground">
                  Modify your event details and save changes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingEvent(null)}
                className="p-2 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form
              onSubmit={handleUpdateSubmit}
              className="p-6 space-y-4 overflow-y-auto"
            >
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Event Type
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  >
                    {EVENT_TYPES.map((typeOption) => (
                      <option key={typeOption} value={typeOption}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Event Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Thumbnail Image URL
                </label>
                <input
                  type="url"
                  name="thumbnail"
                  required
                  value={formData.thumbnail}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={4}
                  required
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingEvent(null)}
                  className="rounded-xl cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={savingEdit}
                  className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white cursor-pointer"
                >
                  {savingEdit ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}