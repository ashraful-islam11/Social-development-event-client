"use client";

import { useState } from "react";
import { Mail, ShieldCheck, Users } from "lucide-react";
import EventActionBar from "./EventBar";

const EventInteractiveSection = ({ event }) => {
    const [volunteers, setVolunteers] = useState(event?.volunteers || []);

    return (
        <div className="p-6 sm:p-8 space-y-8">
            {/* Volunteer Join & Share Bar */}
            <EventActionBar 
                event={event} 
                volunteers={volunteers} 
                setVolunteers={setVolunteers} 
            />

            {/* Two Column Layout: Description & Organizer + Confirmed Volunteers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
                
                {/* Left Column: About & Guidelines */}
                <div className="lg:col-span-2 space-y-6">
                    <div>
                        <h2 className="text-xl font-bold text-foreground mb-3">
                            About this Social Initiative
                        </h2>
                        <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                            {event.description}
                        </p>
                    </div>

                    <hr className="border-border" />

                    {/* Volunteer Guidelines */}
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                            VOLUNTEER GUIDELINES
                        </h3>
                        <ul className="space-y-2.5 text-sm text-muted-foreground">
                            <li className="flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 shrink-0" />
                                <span>Please arrive 15 minutes before the scheduled time at the designated location.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 shrink-0" />
                                <span>Wear comfortable clothing suitable for physical social work and distribution.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 shrink-0" />
                                <span>Bring any pre-coordinated relief packages or distribution items if requested.</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Right Column: Initiative Organizer & Confirmed Volunteers */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Organizer Card */}
                    <div className="border border-border rounded-2xl p-5 bg-card text-card-foreground shadow-2xs transition-colors duration-300">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
                            INITIATIVE ORGANIZER
                        </h3>

                        <div className="flex items-center gap-3.5">
                            <img
                                src={event.organizerImage || "https://i.ibb.co/4pDNDk1/avatar.png"}
                                alt={event.organizerName}
                                className="w-12 h-12 rounded-full object-cover border border-border shrink-0"
                            />
                            <div className="min-w-0">
                                <p className="font-bold text-foreground text-base truncate">
                                    {event.organizerName}
                                </p>
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5 truncate">
                                    <Mail className="w-3.5 h-3.5 shrink-0 text-muted-foreground" />
                                    <span className="truncate">{event.organizerEmail}</span>
                                </div>
                            </div>
                        </div>

                        <hr className="my-4 border-border" />

                        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                            <ShieldCheck className="w-4 h-4 text-teal-500 shrink-0" />
                            <span>Verified Platform Member</span>
                        </div>
                    </div>

                    {/* Confirmed Volunteers Card */}
                    {volunteers.length > 0 && (
                        <div className="border border-border rounded-2xl p-5 bg-card text-card-foreground shadow-2xs transition-colors duration-300">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                    CONFIRMED VOLUNTEERS ({volunteers.length})
                                </h3>
                                <Users className="w-4 h-4 text-teal-500" />
                            </div>

                            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                                {volunteers.map((volunteer, idx) => (
                                    <div 
                                        key={volunteer.email || idx} 
                                        className="flex items-center gap-3 p-2.5 rounded-xl bg-muted/50 border border-border/60 transition-colors"
                                    >
                                        <img
                                            src={volunteer.image || "https://i.ibb.co/4pDNDk1/avatar.png"}
                                            alt={volunteer.name}
                                            className="w-9 h-9 rounded-full object-cover border border-border shrink-0"
                                        />
                                        <div className="min-w-0">
                                            <p className="font-semibold text-foreground text-sm truncate">
                                                {volunteer.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground truncate">
                                                {volunteer.email}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default EventInteractiveSection;