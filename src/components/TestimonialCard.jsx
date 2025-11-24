import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import './TestimonialCard.css';

const TestimonialCard = ({ testimonial }) => {
    return (
        <div className="testimonial-card">
            <FaQuoteLeft className="quote-icon" />
            <p className="testimonial-quote">{testimonial.quote}</p>
            <div className="testimonial-author">
                <img src={testimonial.image} alt={testimonial.name} className="author-image" />
                <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <span>{testimonial.role}</span>
                </div>
            </div>
        </div>
    );
};

export default TestimonialCard;
