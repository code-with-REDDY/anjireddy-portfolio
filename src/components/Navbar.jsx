import React, { useState, useEffect } from 'react';

const navItems = ['About', 'Skills', 'Projects', 'Blog', 'Contact'];

export default function Navbar({ activeSection }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        const el = document.getElementById(id.toLowerCase());
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        setMobileOpen(false);
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-inner">
                <div className="nav-logo">{'<DevPortfolio />'}</div>

                <div className={`nav-links ${mobileOpen ? 'mobile-open' : ''}`}>
                    {navItems.map((item) => (
                        <button
                            key={item}
                            id={`nav-${item.toLowerCase()}`}
                            className={`nav-link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
                            onClick={() => scrollTo(item)}
                        >
                            {item}
                        </button>
                    ))}
                    <button id="nav-hire" className="nav-cta" onClick={() => scrollTo('Contact')}>
                        Hire Me ✨
                    </button>
                </div>

                <button
                    id="nav-mobile-toggle"
                    className="nav-mobile-toggle"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    <span style={{ transform: mobileOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
                    <span style={{ opacity: mobileOpen ? 0 : 1 }}></span>
                    <span style={{ transform: mobileOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}></span>
                </button>
            </div>
        </nav>
    );
}
