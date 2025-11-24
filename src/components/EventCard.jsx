import React from 'react';
import { FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import './EventCard.css';

const EventCard = ({ event }) => {
    return (
        <div className="event-card">
            <div className="event-image-container">
                <img src={event.image} alt={event.title} className="event-image" />
                <span className="event-category">{event.category}</span>
            </div>
            <div className="event-content">
                <div className="event-meta">
                    <span className="event-date"><FaCalendarAlt /> {new Date(event.date).toLocaleDateString()}</span>
                    <span className="event-location"><FaMapMarkerAlt /> {event.location}</span>
                </div>
                <h3 className="event-title">{event.title}</h3>
                <p className="event-desc">{event.description}</p>
                <button className="btn-text">View Details &rarr;</button>
            </div>
        </div>
    );
};

export default EventCard;
