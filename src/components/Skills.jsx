import React from 'react';

const skillCategories = [
    {
        icon: '⚛️',
        title: 'Frontend Development',
        color: 'cyan',
        skills: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux', 'React Query', 'Framer Motion', 'Tailwind CSS'],
    },
    {
        icon: '🖥️',
        title: 'Backend Development',
        color: 'purple',
        skills: ['Node.js', 'Express.js', 'REST APIs', 'Python'],
    },
    {
        icon: '🗄️',
        title: 'Databases & Storage',
        color: 'emerald',
        skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Supabase'],
    },
    {
        icon: '🛠️',
        title: 'Tools & Workflow',
        color: 'cyan',
        skills: ['Git & GitHub', 'VS Code', 'Figma', 'Webpack', 'Antigravity'],
    },
];

export default function Skills() {
    return (
        <section className="section skills" id="skills">
            <div className="container">
                <div className="section-header">
                    <div className="section-tag">// skills & technologies</div>
                    <h2 className="section-title">My Tech Arsenal</h2>
                    <p className="section-subtitle">
                        A curated stack of tools and technologies I use to build fast,
                        scalable, and beautiful web applications.
                    </p>
                </div>

                <div className="skills-grid stagger">
                    {skillCategories.map((cat, idx) => (
                        <div key={idx} className="skill-category animate-fadeInUp">
                            <span className="skill-category-icon">{cat.icon}</span>
                            <h3 className="skill-category-title">{cat.title}</h3>
                            <div className="skill-tags">
                                {cat.skills.map((skill) => (
                                    <span key={skill} className={`skill-tag ${cat.color}`}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
