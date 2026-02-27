import React from 'react';

export default function Footer() {
    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-logo">{'<DevPortfolio />'}</div>
                <p className="footer-copy">
                    © 2026 Anjireddy · Built with React & ❤️
                </p>
                <div className="footer-links">
                    {['about', 'projects', 'blog', 'contact'].map((item) => (
                        <button
                            key={item}
                            id={`footer-${item}`}
                            className="footer-link"
                            onClick={() => scrollTo(item)}
                        >
                            {item.charAt(0).toUpperCase() + item.slice(1)}
                        </button>
                    ))}
                </div>
            </div>
        </footer>
    );
}
