import React from 'react';
import { blogPosts } from '../data/mockData';
import './Blog.css';

const Blog = () => {
    return (
        <div className="blog-page">
            <div className="page-header">
                <div className="container">
                    <h1>Our <span className="text-gradient">Blog</span></h1>
                    <p>News, updates, and stories from the world of Certivo.</p>
                </div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div className="blog-grid">
                        {blogPosts.map(post => (
                            <article key={post.id} className="blog-card">
                                <div className="blog-image">
                                    <img src={post.image} alt={post.title} />
                                </div>
                                <div className="blog-content">
                                    <span className="blog-date">{post.date}</span>
                                    <h3>{post.title}</h3>
                                    <p>{post.excerpt}</p>
                                    <a href="#" className="read-more">Read More &rarr;</a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Blog;
