import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        // Check for scrollTo param
        const params = new URLSearchParams(location.search);
        const scrollToId = params.get('scrollTo');
        if (scrollToId && location.pathname === '/') {
            setTimeout(() => {
                const element = document.getElementById(scrollToId);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
                // Clean up URL
                window.history.replaceState({}, document.title, window.location.pathname);
            }, 100);
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, [location]);

    const handleNavClick = (target) => {
        if (target.startsWith('/')) {
            navigate(target);
        } else {
            if (location.pathname === '/') {
                const element = document.getElementById(target);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                navigate(`/?scrollTo=${target}`);
            }
        }
    };

    const linkColor = isScrolled ? '#444' : (location.pathname === '/' ? '#ffffff' : '#444');
    const isHome = location.pathname === '/';
    // Force white background if not on home, or if scrolled
    const navBackground = !isHome || isScrolled ? 'rgba(255, 255, 255, 0.85)' : 'transparent';
    const navShadow = !isHome || isScrolled ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none';
    const navBorder = !isHome || isScrolled ? '1px solid rgba(0,0,0,0.05)' : 'none';
    const navBackdrop = !isHome || isScrolled ? 'blur(12px)' : 'none';

    // Adjust link color for non-home pages where bg is white
    const effectiveLinkColor = !isHome ? '#444' : linkColor;

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 1000,
            transition: 'all 0.3s ease',
            backgroundColor: navBackground,
            backdropFilter: navBackdrop,
            borderBottom: navBorder,
            boxShadow: navShadow
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '72px'
            }}>
                <div
                    className="nav-logo"
                    onClick={() => navigate('/')}
                    style={{
                        fontWeight: '800',
                        fontSize: '22px',
                        color: !isHome || isScrolled ? '#1a1a1a' : '#ffffff',
                        letterSpacing: '-0.5px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        cursor: 'pointer'
                    }}
                >
                        PT INVENS
                </div>
                <ul className="nav-links" style={{ display: 'flex', listStyle: 'none', gap: '48px', margin: 0, padding: 0, alignItems: 'center' }}>
                    {[
                        { label: 'Layanan', target: 'benefits' },
                        { label: 'Reservasi', target: 'reservation' },
                        { label: 'Lokasi', target: 'location' },
                        { label: 'Produk', target: '/products', isBold: true }
                    ].map((item, index) => (
                        <li key={index}>
                            <a
                                onClick={(e) => { e.preventDefault(); handleNavClick(item.target); }}
                                href="#"
                                style={{
                                    textDecoration: 'none',
                                    color: effectiveLinkColor,
                                    fontWeight: item.isBold ? '700' : '500',
                                    fontSize: item.isBold ? '15px' : '14px',
                                    transition: 'all 0.2s',
                                    letterSpacing: '0.2px',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => { e.target.style.color = 'var(--accent-purple)'; }}
                                onMouseLeave={(e) => { e.target.style.color = effectiveLinkColor; }}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
