import React from 'react';

export default function About() {
    return (
        <section className="section about" id="about">
            <div className="container">
                <div className="about-grid">
                    {/* Image / Avatar Side */}
                    <div className="about-image-wrapper">
                        <div className="about-avatar">
                            <div className="about-avatar-inner">👨‍💻</div>
                        </div>
                        <div className="about-badges">
                            <div className="about-badge">
                                <span className="about-badge-icon">⭐</span>
                                Top Rated Developer
                            </div>
                            <div className="about-badge">
                                <span className="about-badge-icon">🌍</span>
                                Open To Remote Work
                            </div>
                            <div className="about-badge">
                                <span className="about-badge-icon">☕</span>
                                Coffee = Code
                            </div>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="about-content">
                        <div className="section-tag">// about me</div>
                        <h2 className="about-title">
                            Turning ideas into <span>reality</span>, one commit at a time
                        </h2>

                        <p className="about-bio">
                            I'm a passionate Full Stack Developer and AI enthusiast currently pursuing B.Tech
                            in Computer Science and Engineering at Kalasalingam University. I build scalable
                            web applications using modern technologies and enjoy transforming ideas into
                            real-world digital solutions.
                        </p>

                        <p className="about-bio">
                            I'm deeply interested in Artificial Intelligence, cloud deployment, and building
                            intelligent systems that enhance user experience. I have completed an Artificial
                            Intelligence internship through Infosys Springboard, earned industry-recognized
                            certifications, and actively work on real-world projects to strengthen my
                            practical skills.
                        </p>

                        <p className="about-bio">
                            When I'm not coding, I explore emerging technologies, contribute to projects,
                            and continuously improve my development and problem-solving abilities.
                        </p>

                        <div className="about-highlights">
                            <div className="about-highlight">
                                <div className="about-highlight-dot"></div>
                                B.Tech in CSE — Kalasalingam University
                            </div>
                            <div className="about-highlight">
                                <div className="about-highlight-dot"></div>
                                AI Internship — Infosys Springboard
                            </div>
                            <div className="about-highlight">
                                <div className="about-highlight-dot"></div>
                                Industry-Recognized Certifications in AI & Cloud
                            </div>
                            <div className="about-highlight">
                                <div className="about-highlight-dot"></div>
                                Full Stack Developer — Real-World Projects
                            </div>
                        </div>

                        <div className="about-actions">
                            <a
                                id="about-resume"
                                className="btn btn-primary"
                                href="#"
                                download
                            >
                                📄 Download Resume
                            </a>
                            <a
                                id="about-github"
                                className="btn btn-outline"
                                href="https://github.com/code-with-REDDY/portfolio"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                🐙 GitHub Profile
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
