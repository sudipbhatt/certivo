import React from 'react';
import EventCard from '../components/EventCard';
import { events } from '../data/mockData';
import './Events.css';

const Events = () => {
    // Split events into upcoming and past (mock logic)
    const upcomingEvents = events;
    const pastEvents = [
        {
            id: 101,
            title: "Spring Gala 2024",
            date: "2024-04-15",
            location: "Grand Hotel",
            image: "https://images.unsplash.com/photo-1519671482538-518b5c2bf1c6?auto=format&fit=crop&w=800&q=80",
            description: "A night of elegance and charity.",
            category: "Social"
        },
        {
            id: 102,
            title: "Tech Expo 2023",
            date: "2023-11-20",
            location: "Exhibition Center",
            image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80",
            description: "Showcasing the latest in technology.",
            category: "Business"
        }
    ];

    return (
        <div className="events-page">
            <div className="page-header">
                <div className="container">
                    <h1>Upcoming <span className="text-gradient">Events</span></h1>
                    <p>Join us for our next big adventure.</p>
                </div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div className="events-grid">
                        {upcomingEvents.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-padding bg-light">
                <div className="container">
                    <h2 className="section-title mb-5">Past <span className="text-gradient">Events</span></h2>
                    <div className="events-grid">
                        {pastEvents.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Events;
