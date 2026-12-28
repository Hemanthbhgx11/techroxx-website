import { Link, useLocation } from 'react-router-dom';
import logo from '../img/logo_techroxx.webp';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    const location = useLocation();
    const hasSidebar = location.pathname.startsWith('/learn/') && location.pathname !== '/learn';

    return (
        <footer className={`rx-footer bg-[var(--bg-primary)] border-t-2 border-t-[#c8f266] pt-20 pb-8 ${hasSidebar ? 'ml-0 md:ml-64' : ''}`}>
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
                    <div className="md:col-span-5">
                        <Link to="/" className="inline-flex items-center gap-3 mb-6">
                            <img src={logo} alt="Tech Roxx" className="h-10 w-10 object-contain rounded-md" loading="lazy" />
                            <span className="text-2xl font-black font-heading text-[var(--text-main)] tracking-wider">Tech Roxx</span>
                        </Link>
                        <p className="text-[var(--text-muted)] text-base mb-8 max-w-sm leading-relaxed">
                            Tech Roxx connects academic learning with industry practice through software, electronics and IoT, business skills, events, mentorship, research, prototyping, and career portfolios. Based in Hyderabad, India.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://www.linkedin.com/in/tech-roxxln/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[var(--surface-primary)] border border-[#c8f266]/50 flex items-center justify-center text-[var(--text-main)] hover:bg-[#171715] hover:text-white hover:border-[#171715] transition-all">
                                <i className="fab fa-linkedin-in"></i>
                            </a>
                            <a href="https://instagram.com/tech_roxx.ig" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[var(--surface-primary)] border border-[#c8f266]/50 flex items-center justify-center text-[var(--text-main)] hover:bg-[#171715] hover:text-white hover:border-[#171715] transition-all">
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="https://youtube.com/@techroxxyt" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[var(--surface-primary)] border border-[#c8f266]/50 flex items-center justify-center text-[var(--text-main)] hover:bg-[#171715] hover:text-white hover:border-[#171715] transition-all">
                                <i className="fab fa-youtube"></i>
                            </a>
                        </div>
                    </div>
                    
                    <div className="md:col-span-3 md:col-start-6">
                        <h4 className="text-[var(--text-main)] font-bold mb-6 uppercase tracking-wider text-sm">Explore</h4>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-[var(--text-muted)] hover:text-[#171715] transition-colors">Our Story</Link></li>
                            <li><Link to="/services" className="text-[var(--text-muted)] hover:text-[#171715] transition-colors">Programs</Link></li>
                            <li><Link to="/events" className="text-[var(--text-muted)] hover:text-[#171715] transition-colors">Workshops &amp; Sprints</Link></li>
                            <li><Link to="/gallery" className="text-[var(--text-muted)] hover:text-[#171715] transition-colors">Community</Link></li>
                        </ul>
                    </div>
                    
                    <div className="md:col-span-4">
                        <h4 className="text-[var(--text-main)] font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-4">
                                <div className="mt-1 text-[#171715]"><MapPin size={16} /></div>
                                <span className="text-[var(--text-muted)]">Hyderabad, India<br/>Innovation Hub</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="text-[#171715]"><Phone size={16} /></div>
                                <a href="tel:+919550251208" className="text-[var(--text-muted)] hover:text-[#171715] transition-colors">+91 9550251208</a>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="text-[#171715]"><Mail size={16} /></div>
                                <a href="mailto:outreach@techroxx.in" className="text-[var(--text-muted)] hover:text-[#171715] transition-colors">outreach@techroxx.in</a>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div className="border-t border-[var(--border)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[var(--text-muted)] text-sm">&copy; {new Date().getFullYear()} Tech Roxx. All Rights Reserved.</p>
                    <div className="flex gap-6 text-sm">
                        <Link to="/privacy-policy" className="text-[var(--text-muted)] hover:text-[#171715] transition-colors">Privacy Policy</Link>
                        <Link to="/terms-of-service" className="text-[var(--text-muted)] hover:text-[#171715] transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
