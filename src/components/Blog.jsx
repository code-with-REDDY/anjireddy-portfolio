import React from 'react';

const certifications = [
    {
        id: 'cert-1',
        title: 'Artificial Intelligence Internship',
        issuer: 'Infosys Springboard',
        date: '2025',
        icon: '🤖',
        gradient: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
        tag: 'AI / Internship',
        description: 'Completed an intensive AI internship program covering machine learning fundamentals, model building, and real-world AI application development.',
    },
    {
        id: 'cert-2',
        title: 'Full Stack Web Development',
        issuer: 'Industry Certification',
        date: '2024',
        icon: '🌐',
        gradient: 'linear-gradient(135deg, #06b6d4, #10b981)',
        tag: 'Full Stack',
        description: 'Industry-recognized certification covering modern full stack development with React, Node.js, databases, and deployment best practices.',
    },
    {
        id: 'cert-3',
        title: 'Python Programming',
        issuer: 'Industry Certification',
        date: '2024',
        icon: '🐍',
        gradient: 'linear-gradient(135deg, #10b981, #7c3aed)',
        tag: 'Python',
        description: 'Certification in Python programming covering core concepts, data structures, OOP, and real-world scripting and automation use cases.',
    },
    {
        id: 'cert-4',
        title: 'Machine Learning Fundamentals',
        issuer: 'Industry Certification',
        date: '2025',
        icon: '🧠',
        gradient: 'linear-gradient(135deg, #ec4899, #7c3aed)',
        tag: 'AI / ML',
        description: 'Covers supervised and unsupervised learning, model evaluation, neural networks, and practical ML pipeline development.',
    },
];

export default function Blog() {
    return (
        <section className="section blog" id="blog">
            <div className="container">
                <div className="section-header">
                    <div className="section-tag">// certifications</div>
                    <h2 className="section-title">My Certifications</h2>
                    <p className="section-subtitle">
                        Industry-recognized certifications and programs that reflect my
                        commitment to continuous learning and professional growth.
                    </p>
                </div>

                <div className="blog-grid">
                    {certifications.map((cert) => (
                        <article key={cert.id} className="blog-card" id={cert.id}>
                            <div className="blog-header">
                                <div
                                    className="blog-header-bg"
                                    style={{ background: cert.gradient }}
                                ></div>
                                <span className="blog-header-icon">{cert.icon}</span>
                            </div>

                            <div className="blog-body">
                                <div className="blog-meta">
                                    <span className="blog-tag">{cert.tag}</span>
                                    <span className="blog-date">{cert.date}</span>
                                </div>

                                <h3 className="blog-title">{cert.title}</h3>
                                <p className="blog-excerpt">{cert.description}</p>

                                <div className="blog-footer">
                                    <span className="blog-read-time">🏛️ {cert.issuer}</span>
                                    <span
                                        style={{
                                            fontSize: '0.8rem',
                                            color: 'var(--accent-primary)',
                                            fontWeight: 600,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '4px',
                                        }}
                                    >
                                        ✅ Certified
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
