import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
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

    // Close menu when route changes
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    const handleNavClick = (target) => {
        if (target.startsWith('/')) {
            navigate(target);
        } else {
            console.log('Scrolling to:', target);
            if (location.pathname === '/') {
                const element = document.getElementById(target);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                navigate(`/?scrollTo=${target}`);
            }
        }
        setIsMenuOpen(false);
    };

    const isHome = location.pathname === '/';
    const navBackground = !isHome || isScrolled || isMenuOpen ? 'rgba(255, 255, 255, 0.95)' : 'transparent';
    const navShadow = !isHome || isScrolled || isMenuOpen ? '0 4px 12px -1px rgba(0, 0, 0, 0.08)' : 'none';
    const effectiveLinkColor = !isHome || isScrolled || isMenuOpen ? '#1a1a1a' : '#ffffff';

    const menuItems = [
        { label: 'Layanan', target: 'benefits' },
        { label: 'Reservasi', target: 'reservation' },
        { label: 'Lokasi', target: 'location' },
        { label: 'Produk', target: '/products', isBold: true }
    ];

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 1000,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            backgroundColor: navBackground,
            backdropFilter: isHome && !isScrolled && !isMenuOpen ? 'none' : 'blur(12px)',
            borderBottom: !isHome || isScrolled || isMenuOpen ? '1px solid rgba(0,0,0,0.05)' : 'none',
            boxShadow: navShadow,
            height: '72px'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '100%'
            }}>
                <div
                    className="nav-logo"
                    onClick={() => navigate('/')}
                    style={{
                        fontWeight: '800',
                        fontSize: '22px',
                        color: effectiveLinkColor,
                        letterSpacing: '-0.5px',
                        cursor: 'pointer',
                        zIndex: 1002
                    }}
                >
                    PT INVENS
                </div>

                {/* Hamburger Button */}
                <button
                    className="menu-toggle"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    style={{ color: effectiveLinkColor }}
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Navigation Links */}
                <ul className={`nav-links ${isMenuOpen ? 'nav-links-mobile active' : 'nav-links-desktop'}`} style={{
                    listStyle: 'none',
                    gap: isMenuOpen ? '32px' : '48px',
                    margin: 0,
                    padding: 0,
                    alignItems: 'center'
                }}>
                    {menuItems.map((item, index) => (
                        <li key={index} style={{ width: isMenuOpen ? '100%' : 'auto', textAlign: 'center' }}>
                            <a
                                onClick={(e) => { e.preventDefault(); handleNavClick(item.target); }}
                                href="#"
                                style={{
                                    textDecoration: 'none',
                                    color: (isMenuOpen && window.innerWidth <= 768) ? '#111827' : effectiveLinkColor,
                                    fontWeight: item.isBold ? '700' : '500',
                                    fontSize: isMenuOpen ? '18px' : '14px',
                                    transition: 'all 0.2s',
                                    letterSpacing: '0.2px',
                                    cursor: 'pointer',
                                    display: 'block',
                                    padding: isMenuOpen ? '12px 0' : '0'
                                }}
                                onMouseEnter={(e) => { e.target.style.color = 'var(--accent-purple)'; }}
                                onMouseLeave={(e) => { e.target.style.color = (isMenuOpen && window.innerWidth <= 768) ? '#111827' : effectiveLinkColor; }}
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
