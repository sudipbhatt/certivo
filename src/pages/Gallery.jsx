import React from 'react';
import { galleryImages } from '../data/mockData';
import { motion } from 'framer-motion';
import './Gallery.css';

const Gallery = () => {
    return (
        <div className="gallery-page">
            <div className="page-header">
                <div className="container">
                    <h1>Photo <span className="text-gradient">Gallery</span></h1>
                    <p>A glimpse into the magical moments we create.</p>
                </div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div className="gallery-grid">
                        {galleryImages.map((img, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="gallery-item"
                            >
                                <img src={img} alt={`Gallery ${index + 1}`} />
                                <div className="gallery-overlay">
                                    <span>View Image</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Gallery;
