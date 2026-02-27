import React, { useState } from 'react';

const socialLinks = [
    { id: 'social-github', icon: '🐙', label: 'GitHub', href: 'https://github.com/code-with-REDDY/portfolio' },
    { id: 'social-linkedin', icon: '💼', label: 'LinkedIn', href: 'https://www.linkedin.com/in/lellaanjireddy' },
    { id: 'social-twitter', icon: '🐦', label: 'Twitter', href: 'https://twitter.com' },
    { id: 'social-dev', icon: '📝', label: 'Dev.to', href: 'https://dev.to' },
];

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        setTimeout(() => setSubmitted(true), 600);
    };

    return (
        <section className="section contact" id="contact">
            <div className="container">
                <div className="section-header">
                    <div className="section-tag">// contact me</div>
                    <h2 className="section-title">Let's Work Together</h2>
                    <p className="section-subtitle">
                        Have a project in mind? Let's build something amazing together.
                    </p>
                </div>

                <div className="contact-grid">
                    {/* Info Side */}
                    <div className="contact-info">
                        <h3 className="contact-tagline">
                            Ready to turn your vision into <span>reality?</span>
                        </h3>
                        <p className="contact-desc">
                            Whether you're looking for a freelance developer, want to collaborate on
                            an open-source project, or just want to chat about tech — my inbox is
                            always open. I'll get back to you within 24 hours!
                        </p>

                        <div className="contact-details">
                            <div className="contact-detail">
                                <div className="contact-detail-icon">📧</div>
                                <div className="contact-detail-content">
                                    <div className="contact-detail-label">Email</div>
                                    <div className="contact-detail-value">anjireddylella66@gmail.com</div>
                                </div>
                            </div>
                            <div className="contact-detail">
                                <div className="contact-detail-icon">📍</div>
                                <div className="contact-detail-content">
                                    <div className="contact-detail-label">Location</div>
                                    <div className="contact-detail-value">Madurai, Chennai, Tamil Nadu</div>
                                </div>
                            </div>
                            <div className="contact-detail">
                                <div className="contact-detail-icon">🕐</div>
                                <div className="contact-detail-content">
                                    <div className="contact-detail-label">Response Time</div>
                                    <div className="contact-detail-value">Within 24 hours</div>
                                </div>
                            </div>
                            <div className="contact-detail">
                                <div className="contact-detail-icon">💼</div>
                                <div className="contact-detail-content">
                                    <div className="contact-detail-label">Availability</div>
                                    <div className="contact-detail-value">Open to Freelance & Full-time</div>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.id}
                                    id={link.id}
                                    className="social-link"
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={link.label}
                                >
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="contact-form-wrapper">
                        {submitted ? (
                            <div className="form-success">
                                <span className="form-success-icon">🎉</span>
                                <h3 className="form-success-title">Message Sent!</h3>
                                <p className="form-success-text">
                                    Thanks for reaching out! I'll get back to you within 24 hours.
                                </p>
                                <button
                                    id="contact-send-another"
                                    className="btn btn-outline"
                                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="contact-name">Your Name</label>
                                        <input
                                            id="contact-name"
                                            className="form-input"
                                            type="text"
                                            name="name"
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="contact-email">Email Address</label>
                                        <input
                                            id="contact-email"
                                            className="form-input"
                                            type="email"
                                            name="email"
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="contact-subject">Subject</label>
                                    <input
                                        id="contact-subject"
                                        className="form-input"
                                        type="text"
                                        name="subject"
                                        placeholder="Let's build something amazing!"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="contact-message">Message</label>
                                    <textarea
                                        id="contact-message"
                                        className="form-textarea"
                                        name="message"
                                        placeholder="Tell me about your project, timeline, budget, or just say hi! 👋"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <button id="contact-submit" type="submit" className="btn btn-primary form-submit">
                                    🚀 Send Message
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
