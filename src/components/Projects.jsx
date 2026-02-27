import React from 'react';

const projects = [
    {
        id: 'proj-campus-assist',
        title: 'CampusAssist — AI-Powered Campus Assistant',
        category: 'AI / Full Stack',
        description:
            'An intelligent campus assistance platform that helps students navigate college life with ease. Features AI-driven Q&A, campus resource discovery, event notifications, and smart academic guidance — all in one place.',
        tech: ['React', 'Node.js', 'Python', 'Supabase', 'Authentication', 'AI/ML'],
        emoji: '🎓',
        gradient: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
        featured: true,
        live: '#',
        github: 'https://github.com/code-with-REDDY/portfolio',
    },
];

export default function Projects() {
    return (
        <section className="section projects" id="projects">
            <div className="container">
                <div className="section-header">
                    <div className="section-tag">// featured projects</div>
                    <h2 className="section-title">Things I've Built</h2>
                    <p className="section-subtitle">
                        A selection of real-world projects showcasing my full-stack
                        expertise, creative problem-solving, and technical depth.
                    </p>
                </div>

                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.id} className="project-card" id={project.id}>
                            <div className="project-thumbnail">
                                <div
                                    className="project-thumbnail-bg"
                                    style={{ background: project.gradient, opacity: 0.2 }}
                                ></div>
                                <div
                                    className="project-thumbnail-emoji"
                                    style={{ filter: `drop-shadow(0 0 24px rgba(124,58,237,0.6))` }}
                                >
                                    {project.emoji}
                                </div>
                                {project.featured && (
                                    <span className="project-featured-badge">⭐ Featured</span>
                                )}
                            </div>

                            <div className="project-body">
                                <p className="project-category">{project.category}</p>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="project-tech-stack">
                                    {project.tech.map((t) => (
                                        <span key={t} className="tech-pill">{t}</span>
                                    ))}
                                </div>

                                <div className="project-links">
                                    <a
                                        id={`${project.id}-live`}
                                        className="project-link project-link-live"
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        🔗 Live Demo
                                    </a>
                                    <a
                                        id={`${project.id}-github`}
                                        className="project-link project-link-github"
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        🐙 Source Code
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
