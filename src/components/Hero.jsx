import React from 'react';

export default function Hero() {
    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero" id="hero">
            <div className="hero-bg"></div>
            <div className="hero-orb hero-orb-1"></div>
            <div className="hero-orb hero-orb-2"></div>
            <div className="hero-orb hero-orb-3"></div>

            <div className="hero-content">
                <div className="hero-badge">
                    <span className="status-dot"></span>
                    Available for new opportunities
                </div>

                <h1 className="hero-headline">
                    Hi, I'm <span>Anjireddy</span>
                    <br />
                    I Build Digital Experiences
                </h1>

                <p className="hero-tagline">
                    Full Stack Developer &amp; <em>React Specialist</em>
                </p>

                <p className="hero-description">
                    I craft high-performance web applications with modern technologies.
                    Passionate about clean code, great UX, and turning complex problems
                    into elegant solutions.
                </p>

                <div className="hero-actions">
                    <button
                        id="hero-view-projects"
                        className="btn btn-primary"
                        onClick={() => scrollTo('projects')}
                    >
                        🚀 View My Projects
                    </button>
                    <button
                        id="hero-contact"
                        className="btn btn-outline"
                        onClick={() => scrollTo('contact')}
                    >
                        📬 Get In Touch
                    </button>
                </div>

                <div className="hero-stats">
                    <div className="hero-stat">
                        <span className="hero-stat-number">3+</span>
                        <span className="hero-stat-label">Years Experience</span>
                    </div>
                    <div className="hero-stat">
                        <span className="hero-stat-number">20+</span>
                        <span className="hero-stat-label">Projects Built</span>
                    </div>
                    <div className="hero-stat">
                        <span className="hero-stat-number">10+</span>
                        <span className="hero-stat-label">Happy Clients</span>
                    </div>
                    <div className="hero-stat">
                        <span className="hero-stat-number">5K+</span>
                        <span className="hero-stat-label">GitHub Commits</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
