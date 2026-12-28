import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, LogOut } from 'lucide-react';
import logo from '../img/logo_techroxx.webp';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const { user, isAuthenticated, logout } = useAuth();

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', 'light');
        try { localStorage.setItem('theme', 'light'); } catch (e) {}
    }, []);

    const isHomePage = location.pathname === '/';

    const [isDesktop, setIsDesktop] = useState(
        typeof window !== 'undefined' ? window.innerWidth >= 768 : true
    );

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };
        const handleResize = () => {
            setIsDesktop(window.innerWidth >= 768);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize, { passive: true });
        handleScroll();
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const isEnlargedBrand = isHomePage && !isScrolled;
    const brandTransform = isEnlargedBrand
        ? isDesktop
            ? 'scale(1.65) translateY(6px)'
            : 'scale(1.16) translateY(2px)'
        : 'scale(1) translateY(0px)';

    return (
        <nav
            className={`site-navbar nav-light rx-kringle-nav ${isScrolled ? 'scrolled' : ''} ${isHomePage && !isScrolled ? 'home-transparent' : ''}`}
        >
            <div className="nav-container">
                <Link
                    to="/"
                    className="logo"
                    onClick={() => setIsMenuOpen(false)}
                    style={{
                        transform: brandTransform,
                        transformOrigin: 'top left',
                        transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                >
                    <img
                        src={logo}
                        alt="Tech Roxx logo"
                        className="h-10 w-10 object-contain"
                        style={{ borderRadius: '50%' }}
                        fetchPriority="high"
                    />
                    <span
                        className="logo-text"
                        style={{
                            textTransform: 'none',
                            color: isHomePage || isScrolled ? '#171715' : '#FFFFFF',
                        }}
                    >
                        Tech Roxx
                    </span>
                </Link>
                <div className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <i className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
                </div>
                <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                    {isHomePage ? <>
                    <li><a href="#rx-pathways" onClick={() => setIsMenuOpen(false)}>Explore</a></li>
                    <li><a href="#rx-programs" onClick={() => setIsMenuOpen(false)}>Programs</a></li>
                    <li><Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link></li>
                    <li><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
                    </> : <>
                    <li className={location.pathname === '/' ? 'active' : ''}>
                        <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    </li>
                    <li className={location.pathname === '/about' ? 'active' : ''}>
                        <Link to="/about" onClick={() => setIsMenuOpen(false)}>About Us</Link>
                    </li>
                    <li className={location.pathname.startsWith('/learn') ? 'active' : ''}>
                        <Link to="/learn" onClick={() => setIsMenuOpen(false)}>Learn</Link>
                    </li>
                    <li className={location.pathname.startsWith('/services') ? 'active' : ''}>
                        <Link to="/services" onClick={() => setIsMenuOpen(false)}>Services</Link>
                    </li>
                    <li className={location.pathname.startsWith('/events') ? 'active' : ''}>
                        <Link to="/events" onClick={() => setIsMenuOpen(false)}>Events</Link>
                    </li>
                    <li className={location.pathname === '/careers' ? 'active' : ''}>
                        <Link to="/careers" onClick={() => setIsMenuOpen(false)}>Careers</Link>
                    </li>
                    <li className={location.pathname === '/contact' ? 'active' : ''}>
                        <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                    </li>
                    </>}

                    {/* Apple UI Light Auth Actions */}
                    {isAuthenticated ? (
                        <li className="apple-nav-auth-logged">
                            <Link
                                to="/dashboard"
                                onClick={() => setIsMenuOpen(false)}
                                className="apple-nav-dash-btn"
                            >
                                <LayoutDashboard size={14} />
                                <span>{user?.firstName ? user.firstName : 'Dashboard'}</span>
                            </Link>
                            <button
                                onClick={() => {
                                    logout();
                                    setIsMenuOpen(false);
                                }}
                                className="apple-nav-logout-btn"
                                title="Sign Out"
                            >
                                <LogOut size={15} />
                            </button>
                        </li>
                    ) : (
                        <li className="apple-nav-auth-group">
                            <Link
                                to="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className="apple-nav-login"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/signup"
                                onClick={() => setIsMenuOpen(false)}
                                className="apple-nav-signup"
                            >
                                Sign Up
                            </Link>
                        </li>
                    )}
                </ul>
            </div>

            <style>{`
                nav.site-navbar.home-transparent {
                    background: transparent !important;
                    backdrop-filter: none !important;
                    -webkit-backdrop-filter: none !important;
                    border-bottom-color: transparent !important;
                    box-shadow: none !important;
                }

                nav.site-navbar.home-transparent .nav-links > li:not(.apple-nav-auth-group):not(.apple-nav-auth-logged) {
                    color: #171715 !important;
                }

                nav.site-navbar.home-transparent .nav-links > li:not(.apple-nav-auth-group):not(.apple-nav-auth-logged):hover,
                nav.site-navbar.home-transparent .nav-links > li.active:not(.apple-nav-auth-group):not(.apple-nav-auth-logged),
                nav.site-navbar.home-transparent .nav-links > li.active:not(.apple-nav-auth-group):not(.apple-nav-auth-logged) a {
                    color: #171715 !important;
                    text-shadow: none !important;
                }

                nav.site-navbar.home-transparent .mobile-toggle {
                    color: #171715 !important;
                }

                @media (max-width: 1024px) {
                    nav.site-navbar.home-transparent .nav-links {
                        background: rgba(255, 255, 255, 0.98) !important;
                        border-bottom: 1px solid rgba(0, 0, 0, 0.08);
                    }
                }

                nav.site-navbar.home-transparent .apple-nav-login {
                    color: #171715 !important;
                    border: 1px solid rgba(23, 23, 21, 0.22);
                    background: rgba(255, 255, 255, 0.65);
                }

                .apple-nav-auth-group {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-left: 12px;
                }

                .apple-nav-login {
                    color: rgba(255, 255, 255, 0.9) !important;
                    font-weight: 700;
                    font-size: 13px;
                    letter-spacing: 0.2px;
                    text-decoration: none;
                    padding: 8px 14px;
                    border-radius: 10px;
                    border: 1px solid rgba(200, 242, 102, 0.3);
                    background: rgba(255, 255, 255, 0.05);
                    transition: all 0.2s ease;
                }

                .apple-nav-login:hover {
                    color: #FFFFFF !important;
                    background: rgba(255, 255, 255, 0.15);
                    border-color: rgba(200, 242, 102, 0.6);
                }

                nav.site-navbar.scrolled .apple-nav-login {
                    color: #171715 !important;
                    border: 1px solid rgba(0, 0, 0, 0.12);
                    background: transparent;
                }

                nav.site-navbar.scrolled .apple-nav-login:hover {
                    color: #171715 !important;
                    background: rgba(23, 23, 21, 0.06);
                    border-color: #171715;
                }

                .apple-nav-signup {
                    background: #171715;
                    border: 1px solid rgba(200, 242, 102, 0.45);
                    color: #ffffff !important;
                    font-weight: 700;
                    font-size: 12px;
                    letter-spacing: 0.6px;
                    text-transform: uppercase;
                    padding: 8px 18px;
                    border-radius: 10px;
                    text-decoration: none;
                    box-shadow: 0 2px 8px rgba(23, 23, 21, 0.2);
                    transition: all 0.2s ease;
                }

                .apple-nav-signup:hover {
                    background: #ff4b23;
                    transform: translateY(-1px);
                    box-shadow: 0 4px 14px rgba(23, 23, 21, 0.35);
                    border-color: #c8f266;
                }

                .apple-nav-auth-logged {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-left: 12px;
                }

                .apple-nav-dash-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    background: #171715;
                    color: #ffffff !important;
                    padding: 7px 16px;
                    border-radius: 10px;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.3px;
                    text-decoration: none;
                    box-shadow: 0 2px 8px rgba(23, 23, 21, 0.2);
                    transition: all 0.2s ease;
                }

                .apple-nav-dash-btn:hover {
                    background: #ff4b23;
                    transform: translateY(-1px);
                }

                .apple-nav-logout-btn {
                    background: #FEE2E2;
                    border: 1px solid #FCA5A5;
                    color: #B91C1C;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .apple-nav-logout-btn:hover {
                    background: #FCA5A5;
                }

                @media (max-width: 1024px) {
                    .apple-nav-auth-group,
                    .apple-nav-auth-logged {
                        margin-left: 0;
                        margin-top: 14px;
                        flex-direction: column;
                        width: 100%;
                    }
                    .apple-nav-signup,
                    .apple-nav-dash-btn,
                    .apple-nav-login {
                        width: 100%;
                        text-align: center;
                        justify-content: center;
                    }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
