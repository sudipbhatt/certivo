import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import EventCard from '../components/EventCard';
import TestimonialCard from '../components/TestimonialCard';
import { events, testimonials } from '../data/mockData';
import { motion } from 'framer-motion';
import { FaStar, FaGlassCheers, FaPlane } from 'react-icons/fa';
import './Home.css';

const Home = () => {
    const featuredEvents = events.slice(0, 3);

    return (
        <div className="home-page">
            <Hero />

            {/* Services Highlights */}
            <section className="section-padding services-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="section-title">Why Choose <span className="text-gradient">Certivo</span>?</h2>
                        <p className="section-subtitle">We bring your dreams to life with precision and passion.</p>
                    </div>

                    <div className="services-grid">
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="service-card"
                        >
                            <div className="service-icon icon-pink"><FaGlassCheers /></div>
                            <h3>Event Planning</h3>
                            <p>From intimate gatherings to grand galas, we handle every detail.</p>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="service-card"
                        >
                            <div className="service-icon icon-purple"><FaStar /></div>
                            <h3>Premium Catering</h3>
                            <p>Exquisite culinary experiences tailored to your taste.</p>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="service-card"
                        >
                            <div className="service-icon icon-blue"><FaPlane /></div>
                            <h3>Luxury Tourism</h3>
                            <p>Curated travel packages to the world's most stunning destinations.</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Featured Events */}
            <section className="section-padding bg-light">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Upcoming <span className="text-gradient">Events</span></h2>
                        <Link to="/events" className="btn-text">View All Events &rarr;</Link>
                    </div>
                    <div className="events-grid">
                        {featuredEvents.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-padding">
                <div className="container">
                    <h2 className="section-title text-center mb-5">What Our <span className="text-gradient">Clients Say</span></h2>
                    <div className="testimonials-grid">
                        {testimonials.map(testimonial => (
                            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container cta-content text-center">
                    <h2>Ready to Create Memories?</h2>
                    <p>Whether it's a wedding, a corporate event, or a dream vacation, we are here to make it happen.</p>
                    <Link to="/contact" className="btn btn-primary btn-lg">Enquire Now</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
