import React from 'react';
import ContactForm from '../components/ContactForm';
import MapComponent from '../components/MapComponent';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="page-header">
                <div className="container">
                    <h1>Get in <span className="text-gradient">Touch</span></h1>
                    <p>We'd love to hear from you. Let's start planning.</p>
                </div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-info">
                            <h2>Contact Information</h2>
                            <p className="contact-intro">Reach out to us for any inquiries or to schedule a consultation.</p>

                            <div className="info-item">
                                <div className="icon-box"><FaPhone /></div>
                                <div>
                                    <h4>Phone</h4>
                                    <p>+1 (555) 123-4567</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="icon-box"><FaEnvelope /></div>
                                <div>
                                    <h4>Email</h4>
                                    <p>hello@certivo.com</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="icon-box"><FaMapMarkerAlt /></div>
                                <div>
                                    <h4>Address</h4>
                                    <p>123 Event Horizon Blvd, New York, NY 10001</p>
                                </div>
                            </div>

                            <div className="map-wrapper">
                                <MapComponent />
                            </div>
                        </div>

                        <div className="contact-form-wrapper">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
