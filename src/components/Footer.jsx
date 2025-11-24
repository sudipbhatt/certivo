import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-col">
                    <Link to="/" className="footer-logo">
                        Certivo<span className="dot">.</span>
                    </Link>
                    <p className="footer-desc">
                        Creating unforgettable memories through exceptional tourism, catering, and event organizing services.
                    </p>
                    <div className="social-icons">
                        <a href="#" className="social-icon"><FaFacebook /></a>
                        <a href="#" className="social-icon"><FaInstagram /></a>
                        <a href="#" className="social-icon"><FaTwitter /></a>
                        <a href="#" className="social-icon"><FaLinkedin /></a>
                    </div>
                </div>

                <div className="footer-col">
                    <h4>Quick Links</h4>
                    <ul className="footer-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/events">Events</Link></li>
                        <li><Link to="/gallery">Gallery</Link></li>
                        <li><Link to="/blog">Blog</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Services</h4>
                    <ul className="footer-links">
                        <li><a href="#">Event Planning</a></li>
                        <li><a href="#">Catering</a></li>
                        <li><a href="#">Tourism Packages</a></li>
                        <li><a href="#">Corporate Events</a></li>
                        <li><a href="#">Weddings</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Contact Us</h4>
                    <div className="contact-item">
                        <FaMapMarkerAlt className="contact-icon" />
                        <span>123 Event Horizon Blvd, New York, NY 10001</span>
                    </div>
                    <div className="contact-item">
                        <FaPhone className="contact-icon" />
                        <span>+1 (555) 123-4567</span>
                    </div>
                    <div className="contact-item">
                        <FaEnvelope className="contact-icon" />
                        <span>hello@certivo.com</span>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Certivo. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
