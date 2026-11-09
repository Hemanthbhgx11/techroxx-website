import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Target, UserPlus, Briefcase, ArrowRight, Settings, CheckCircle2, Calendar, Cpu, Rocket } from 'lucide-react';
import { loadGlobalData } from '../utils/dataLoader';
import { ParticipantExperiences, parsePerformersJSON } from '../components/AchievementPortal';
import {
    HeroArcEcosystem,
    CosmicSmokeCanvas,
    EcosystemDetailModal,
    EcosystemOverviewDrawer
} from '../components/HeroArcEcosystem';
import { HomeHero } from '../components/HomeHero';
import '../styles/pages/EventDetails.css';

const whatWeDoData = [
    { title: "Industry-oriented Training", desc: "Gain practical skills directly mapped to modern industry needs. Every topic we teach is chosen based on what hiring teams actually look for.", icon: <><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></> },
    { title: "Real-world Project Development", desc: "Build portfolios that prove your ability to execute complex ideas from scratch to working product.", icon: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></> },
    { title: "AI & Emerging Tech", desc: "Master AI, IoT, programming and digital transformation tools through structured, project-based modules.", icon: <><rect x="4" y="4" width="16" height="16" rx="2" ry="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" /></> },
    { title: "Innovation Programs", desc: "Participate in hackathons, incubators, and startup collaborations to sharpen your problem-solving edge.", icon: <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /> },
    { title: "Technical Services", desc: "We provide dedicated R&D and tech solutions for businesses that need engineering depth without overhead.", icon: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 9.36l-6.9 6.9a2.12 2.12 0 0 1-3-3l6.9-6.9a6 6 0 0 1 9.36-7.94l-3.79 3.79a1 1 0 0 0-1.4 0Z" /> },
    { title: "Employability & Skills", desc: "Dedicated programs focused purely on getting you hired — from resume building to technical interview prep.", icon: <><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></> }
];

const staticStars = [
    { id: 0, tx: '420px', ty: '0px', delay: '0.5s', duration: '3.2s', size: '3.5px' },
    { id: 1, tx: '328px', ty: '119px', delay: '1.2s', duration: '2.4s', size: '2.1px' },
    { id: 2, tx: '390px', ty: '327px', delay: '0.2s', duration: '3.8s', size: '4.0px' },
    { id: 3, tx: '155px', ty: '268px', delay: '1.8s', duration: '2.1s', size: '2.5px' },
    { id: 4, tx: '80px', ty: '453px', delay: '0.9s', duration: '3.5s', size: '3.1px' },
    { id: 5, tx: '-66px', ty: '374px', delay: '2.1s', duration: '2.8s', size: '2.3px' },
    { id: 6, tx: '-265px', ty: '459px', delay: '0.4s', duration: '3.9s', size: '4.2px' },
    { id: 7, tx: '-252px', ty: '212px', delay: '1.5s', duration: '2.2s', size: '2.7px' },
    { id: 8, tx: '-451px', ty: '164px', delay: '0.7s', duration: '3.6s', size: '3.3px' },
    { id: 9, tx: '-360px', ty: '0px', delay: '2.3s', duration: '2.6s', size: '2.2px' },
    { id: 10, tx: '-470px', ty: '-171px', delay: '0.1s', duration: '3.7s', size: '3.8px' },
    { id: 11, tx: '-245px', ty: '-205px', delay: '1.9s', duration: '2.3s', size: '2.6px' },
    { id: 12, tx: '-225px', ty: '-390px', delay: '0.8s', duration: '3.4s', size: '3.2px' },
    { id: 13, tx: '-67px', ty: '-384px', delay: '2.0s', duration: '2.9s', size: '2.4px' },
    { id: 14, tx: '90px', ty: '-512px', delay: '0.3s', duration: '4.0s', size: '4.5px' },
    { id: 15, tx: '170px', ty: '-294px', delay: '1.6s', duration: '2.5s', size: '2.8px' },
    { id: 16, tx: '360px', ty: '-302px', delay: '0.6s', duration: '3.3s', size: '3.0px' },
    { id: 17, tx: '347px', ty: '-126px', delay: '2.2s', duration: '2.7s', size: '2.1px' }
];

/* ── Shared badge component ── */
const SectionBadge = ({ children }) => (
    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase text-[#3B1021] bg-[#C9B6C0]/30 border border-[#C9B6C0]/70 mb-5">
        {children}
    </span>
);

const Home = () => {
    const navigate = useNavigate();
    const [events, setEvents] = useState([]);
    const [eventMetrics, setEventMetrics] = useState({ eventsOrganized: 0, participantsReached: 0 });
    const [gallery, setGallery] = useState([]);
    const [performers, setPerformers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showIntro, setShowIntro] = useState(false);
    const [introStage, setIntroStage] = useState(2);
    const [selectedHeroNode, setSelectedHeroNode] = useState(null);
    const [isOverviewDrawerOpen, setIsOverviewDrawerOpen] = useState(false);

    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 991);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        loadGlobalData()
            .then(data => {
                const activeUpcoming = (data.events || [])
                    .filter(e => e.status === 'upcoming' || e.status === 'ongoing')
                    .sort((a, b) => new Date(a.date) - new Date(b.date) || a.priority - b.priority);

                if (activeUpcoming.length > 0) {
                    setEvents(activeUpcoming);
                } else {
                    const pastEvents = (data.events || [])
                        .filter(e => e.status === 'completed')
                        .sort((a, b) => new Date(b.date) - new Date(a.date));
                    setEvents(pastEvents);
                }
                if (data.eventMetrics) {
                    setEventMetrics(data.eventMetrics);
                }

                fetch('/data/gallery.json')
                    .then(res => {
                        if (!res.ok) throw new Error('Failed to load gallery.json');
                        return res.json();
                    })
                    .then(galleryData => {
                        const imagesOnly = (galleryData || []).filter(item => !item.isVideo);
                        setGallery(imagesOnly);
                        setLoading(false);
                    })
                    .catch(err => {
                        console.error("Error loading gallery.json in Home:", err);
                        setGallery(data.eventGallery || []);
                        setLoading(false);
                    });
            })
            .catch(err => {
                console.error("Error loading events in Home:", err);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        const sheetId = '1zsORrfEIWBAZWVrCgNPw_HofDLnMdVb6PUhQSfaPB3E';
        const cacheKey = `techroxx_performers_ignite-ai-2026`;
        const cached = localStorage.getItem(cacheKey);
        const cachedTime = localStorage.getItem(`${cacheKey}_time`);
        const oneDay = 24 * 60 * 60 * 1000;

        if (cached && cachedTime && (Date.now() - parseInt(cachedTime) < oneDay)) {
            try {
                setPerformers(JSON.parse(cached));
                return;
            } catch (e) {
                console.error("Error parsing cached performers on Home", e);
            }
        }

        const sheetUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json`;
        fetch(sheetUrl)
            .then(res => res.text())
            .then(text => {
                const parsed = parsePerformersJSON(text, "Ignite AI 2026");
                if (parsed && parsed.length > 0) {
                    setPerformers(parsed);
                    localStorage.setItem(cacheKey, JSON.stringify(parsed));
                    localStorage.setItem(`${cacheKey}_time`, Date.now().toString());
                }
            })
            .catch(err => {
                console.error("Error fetching performers sheet data on Home:", err);
                if (cached) {
                    try {
                        setPerformers(JSON.parse(cached));
                    } catch (e) { }
                }
            });
    }, []);

    useEffect(() => {
        if (!showIntro) return;
        const timer1 = setTimeout(() => { setIntroStage(1); }, 300);
        const timer2 = setTimeout(() => { setIntroStage(2); }, 1500);
        const timer3 = setTimeout(() => {
            setShowIntro(false);
            sessionStorage.setItem('techroxx_intro_played', 'true');
        }, 1900);
        return () => { clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3); };
    }, [showIntro]);

    useEffect(() => {
        if (showIntro) { document.body.classList.add('intro-active'); }
        else { document.body.classList.remove('intro-active'); }
        return () => { document.body.classList.remove('intro-active'); };
    }, [showIntro]);

    const stars = isMobile ? staticStars.slice(0, 8) : staticStars;

    return (
        <div style={{ backgroundColor: 'var(--bg-dark)', overflow: 'hidden', position: 'relative' }}>
            {showIntro && (
                <div className={`cinematic-splash-screen stage-${introStage}`}>
                    <div className="splash-cosmic-bg">
                        <div className="splash-aurora aurora-red"></div>
                        <div className="splash-aurora aurora-blue"></div>
                        {stars.map((star) => {
                            const starStyle = {
                                position: 'absolute', left: '50%', top: '50%',
                                width: star.size, height: star.size,
                                background: '#ffffff', borderRadius: '50%',
                                boxShadow: '0 0 10px #ffffff, 0 0 4px #ffffff',
                                opacity: 0, zIndex: 2,
                                '--tx': star.tx, '--ty': star.ty,
                                animation: `warpStar ${star.duration} linear infinite`,
                                animationDelay: star.delay,
                            };
                            return <div key={star.id} style={starStyle} />;
                        })}
                    </div>
                    <div className="splash-content-container">
                        <div className="splash-holo-rings">
                            <div className="holo-ring hr-1"></div>
                            <div className="holo-ring hr-2"></div>
                            <div className="holo-ring hr-3"></div>
                        </div>
                        <h1 className="splash-title">
                            <span className="splash-word-tech">Tech</span>
                            <span className="splash-word-roxx">Roxx</span>
                        </h1>
                        <div className="splash-sub-bar">
                            <span className="splash-pill">ECOSYSTEM</span>
                            <div className="splash-loading-laser"></div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── 1. HERO ── */}
            <HomeHero />

            {/* ── 2. ABOUT — with accent bar cards + stat strip ── */}
            <section className="w-full py-24 md:py-32 px-6" style={{ background: 'var(--bg-primary)', scrollMarginTop: '80px' }}>
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    {/* Left copy */}
                    <div>
                        <SectionBadge>About TechRoxx</SectionBadge>
                        <h2 className="text-4xl md:text-5xl font-black text-[var(--text-main)] mb-6 font-heading leading-tight">
                            Bridging the Gap Between<br />
                            <span style={{ color: '#3B1021' }}>College and Career</span>
                        </h2>
                        <p className="text-[var(--text-muted)] text-lg mb-6 leading-relaxed">
                            TechRoxx is a practical engineering and technology academy based in Hyderabad. We help students and early-career engineers build job-ready skills through hands-on project sprints and direct mentorship.
                        </p>
                        <p className="text-[var(--text-muted)] text-base mb-10 leading-relaxed">
                            No endless theory — just real engineering that prepares you for top industry roles.
                        </p>

                        {/* Stat strip */}
                        <div className="flex flex-wrap gap-8 mb-10">
                            {[
                                { num: '5+', label: 'Years Active' },
                                { num: '10K+', label: 'Engineers Trained' },
                                { num: '50+', label: 'Partners' },
                            ].map(({ num, label }) => (
                                <div key={label}>
                                    <div className="text-3xl font-black text-[#3B1021] font-heading leading-none">{num}</div>
                                    <div className="text-xs text-[var(--text-muted)] font-semibold uppercase tracking-wider mt-1">{label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-4 flex-wrap">
                            <button
                                onClick={() => navigate('/about')}
                                className="bg-[#3B1021] hover:bg-[#521830] text-white px-8 py-3 rounded-lg font-bold transition-all border border-[#C9B6C0]/35 shadow-[0_4px_16px_rgba(59,16,33,0.25)] hover:shadow-[0_8px_28px_rgba(59,16,33,0.35)] hover:-translate-y-0.5"
                            >
                                Our Story
                            </button>
                            <button
                                onClick={() => navigate('/contact')}
                                className="bg-transparent border-2 border-[#C9B6C0] text-[var(--text-main)] hover:border-[#3B1021] hover:text-[#3B1021] px-8 py-3 rounded-lg font-bold transition-colors"
                            >
                                Join Us
                            </button>
                        </div>
                    </div>

                    {/* Right: accent-bar cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {[
                            { icon: <Sparkles size={22} />, title: 'Hands-on Learning', body: 'Build working projects instead of memorizing textbook slides.' },
                            { icon: <Target size={22} />, title: 'Practical Skills', body: 'Focus on modern tools and coding standards used in real teams.', offset: true },
                            { icon: <UserPlus size={22} />, title: 'Mentorship', body: 'Learn directly from engineers who guide you through real challenges.' },
                            { icon: <Briefcase size={22} />, title: 'Career Support', body: 'Build a verified portfolio that proves your capabilities to employers.', offset: true },
                        ].map(({ icon, title, body, offset }) => (
                            <div
                                key={title}
                                className={`bg-[var(--surface-primary)] rounded-2xl border border-[var(--border)] hover:border-[#3B1021] hover:shadow-[0_8px_32px_rgba(59,16,33,0.1)] transition-all duration-300 overflow-hidden group${offset ? ' sm:translate-y-6' : ''}`}
                            >
                                {/* Burgundy left accent bar */}
                                <div className="flex">
                                    <div className="w-1 bg-[#3B1021] group-hover:bg-[#521830] transition-colors shrink-0 rounded-l-2xl" />
                                    <div className="p-6">
                                        <div className="w-11 h-11 rounded-xl bg-[#C9B6C0]/25 text-[#3B1021] group-hover:bg-[#3B1021] group-hover:text-white flex items-center justify-center mb-4 transition-all duration-300">
                                            {icon}
                                        </div>
                                        <h3 className="text-[var(--text-main)] font-bold mb-1.5">{title}</h3>
                                        <p className="text-[var(--text-muted)] text-sm leading-relaxed">{body}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 3. WHAT WE DO — tab system with left-border highlight ── */}
            <section
                className="w-full py-24 px-6"
                style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', scrollMarginTop: '80px' }}
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <SectionBadge>What We Do</SectionBadge>
                        <h2 className="text-4xl font-black text-[var(--text-main)] mb-5 font-heading">
                            Practical Programs for Real Growth
                        </h2>
                        <p className="text-[var(--text-muted)] text-lg">
                            Clear, hands-on tracks designed to help you gain technical confidence and get hired.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Tab list */}
                        <div className="lg:col-span-1 flex flex-col gap-2">
                            {whatWeDoData.map((item, idx) => {
                                const isActive = hoveredIndex === idx || (hoveredIndex === null && idx === 0);
                                return (
                                    <button
                                        key={idx}
                                        onMouseEnter={() => setHoveredIndex(idx)}
                                        onClick={() => setHoveredIndex(idx)}
                                        className={`text-left px-5 py-4 rounded-xl font-bold transition-all duration-200 flex items-center gap-3 border-l-4 ${
                                            isActive
                                                ? 'border-l-[#3B1021] bg-[#3B1021] text-white border border-[#C9B6C0]/30 shadow-lg'
                                                : 'border-l-transparent bg-[var(--surface-primary)] text-[var(--text-main)] border border-[var(--border)] hover:border-l-[#C9B6C0] hover:border-[#C9B6C0]/50'
                                        }`}
                                    >
                                        <span className={`text-xs font-black font-mono ${isActive ? 'text-[#C9B6C0]' : 'text-[#C9B6C0]/60'}`}>
                                            {String(idx + 1).padStart(2, '0')}
                                        </span>
                                        {item.title}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Panel */}
                        <div className="lg:col-span-2 bg-[var(--surface-primary)] rounded-2xl border border-[var(--border)] p-10 flex flex-col justify-center min-h-[320px] shadow-sm">
                            {(() => {
                                const activeItem = whatWeDoData[hoveredIndex !== null ? hoveredIndex : 0];
                                return (
                                    <div className="animate-fade-in" key={activeItem.title}>
                                        <div className="w-16 h-16 bg-[#C9B6C0]/20 border border-[#C9B6C0]/40 rounded-2xl flex items-center justify-center text-[#3B1021] mb-6">
                                            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                {activeItem.icon}
                                            </svg>
                                        </div>
                                        <h3 className="text-3xl font-bold text-[var(--text-main)] mb-4 font-heading">{activeItem.title}</h3>
                                        <p className="text-[var(--text-muted)] text-xl leading-relaxed mb-8">{activeItem.desc}</p>
                                        <button
                                            onClick={() => navigate('/services')}
                                            className="inline-flex items-center gap-2 text-[#3B1021] font-bold hover:gap-4 transition-all w-max hover:text-[#521830] group"
                                        >
                                            Explore Programs <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                );
                            })()}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 4. UPCOMING EVENTS ── */}
            <section
                className="w-full py-24 px-6 overflow-hidden"
                style={{ background: 'var(--bg-primary)', scrollMarginTop: '80px' }}
            >
                <div className="max-w-7xl mx-auto mb-12 flex justify-between items-end">
                    <div>
                        <SectionBadge>Events &amp; Workshops</SectionBadge>
                        <h2 className="text-3xl md:text-4xl font-black text-[var(--text-main)] font-heading">
                            Upcoming Workshops &amp; Sprints
                        </h2>
                        <p className="text-[var(--text-muted)] mt-2 text-lg">
                            Hands-on technical bootcamps, workshops, and student sprints you can join right now.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate('/events')}
                        className="hidden sm:flex text-[#3B1021] font-bold items-center gap-2 hover:gap-3 transition-all mb-2 hover:text-[#521830] group"
                    >
                        View All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div className="max-w-7xl mx-auto">
                    <div
                        className="flex overflow-x-auto pb-6 gap-6 snap-x snap-mandatory"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {events.length > 0 ? events.map((event, idx) => (
                            <div
                                key={idx}
                                onClick={() => navigate(`/events/${event.slug || event.id}`)}
                                className="snap-start shrink-0 w-[300px] sm:w-[340px] bg-[var(--surface-primary)] rounded-2xl border border-[var(--border)] overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(59,16,33,0.14)] hover:border-[#3B1021]"
                            >
                                <div className="h-48 relative overflow-hidden">
                                    <img
                                        src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800'}
                                        alt={event.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {/* Type pill */}
                                    <div className="absolute top-4 left-4 bg-[#C9B6C0]/90 backdrop-blur-sm text-[#3B1021] text-xs font-bold px-3 py-1 rounded-full">
                                        {event.type || 'Workshop'}
                                    </div>
                                    {/* Date pill */}
                                    <div className="absolute top-4 right-4 bg-[var(--bg-primary)]/90 backdrop-blur-sm text-[var(--text-main)] text-xs font-bold px-3 py-1 rounded-full border border-[var(--border)]">
                                        {event.status === 'completed' ? 'Completed' : new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-bold text-[var(--text-main)] mb-2 line-clamp-1">{event.title}</h3>
                                    <p className="text-[var(--text-muted)] text-sm mb-4 line-clamp-2">{event.shortDescription || event.description || 'Join us for this hands-on technical event.'}</p>
                                    <div className="flex justify-between items-center text-sm border-t border-[var(--border)] pt-4">
                                        <span className="flex items-center gap-1.5 text-[var(--text-muted)] font-medium">
                                            <Calendar size={13} /> {event.location || event.venue || 'Hybrid'}
                                        </span>
                                        <span className="text-[#3B1021] font-bold group-hover:translate-x-1 transition-transform inline-block">Details →</span>
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <div className="w-full text-center py-16 text-[var(--text-muted)] border-2 border-dashed border-[var(--border)] rounded-2xl bg-[var(--surface-primary)]">
                                <Calendar size={44} className="mx-auto mb-4 opacity-40 text-[#3B1021]" />
                                <h3 className="text-xl font-bold text-[var(--text-main)] mb-2">New cohorts announcing soon</h3>
                                <p>Check back for upcoming workshops and sprints.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* ── 5. TECHNOLOGY EXPERTISE ── */}
            <section
                className="w-full py-24 px-6"
                style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', scrollMarginTop: '80px' }}
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <SectionBadge>Technologies</SectionBadge>
                        <h2 className="text-3xl md:text-4xl font-black text-[var(--text-main)] mb-5 font-heading">
                            Technologies You'll Master
                        </h2>
                        <p className="text-[var(--text-muted)] text-lg">
                            We teach the practical tools driving modern software and hardware engineering.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                icon: <Cpu size={30} />,
                                label: 'Artificial Intelligence',
                                items: ['Machine Learning', 'Generative AI & LLMs', 'Computer Vision', 'AI Automation'],
                            },
                            {
                                icon: <Rocket size={30} />,
                                label: 'Web & Cloud',
                                items: ['Full-Stack Development', 'Cloud Architecture', 'DevOps & CI/CD', 'API Systems'],
                            },
                            {
                                icon: <Target size={30} />,
                                label: 'Data & Analytics',
                                items: ['Data Engineering', 'Data Processing', 'Business Dashboards', 'Predictive Analytics'],
                            },
                            {
                                icon: <Settings size={30} />,
                                label: 'Embedded & IoT',
                                items: ['Microcontrollers & ESP32', 'IoT Protocols & Sensors', 'Circuit & PCB Design', 'Hardware Prototyping'],
                            },
                        ].map(({ icon, label, items }) => (
                            <div
                                key={label}
                                className="bg-[var(--surface-primary)] p-7 rounded-2xl border border-[var(--border)] group hover:border-[#3B1021] hover:shadow-[0_8px_32px_rgba(59,16,33,0.12)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                            >
                                {/* Top accent bar — fills on hover */}
                                <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C9B6C0] group-hover:bg-[#3B1021] transition-colors duration-300" />
                                <div className="w-12 h-12 rounded-xl bg-[#C9B6C0]/20 text-[#3B1021] group-hover:bg-[#3B1021] group-hover:text-white flex items-center justify-center mb-5 transition-all duration-300">
                                    {icon}
                                </div>
                                <h3 className="text-lg font-bold text-[var(--text-main)] mb-4">{label}</h3>
                                <ul className="space-y-2.5">
                                    {items.map(item => (
                                        <li key={item} className="flex items-center gap-2 text-[var(--text-muted)] text-sm font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#C9B6C0] group-hover:bg-[#3B1021] transition-colors shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 6. TESTIMONIALS ── */}
            <ParticipantExperiences performers={performers} />

            {/* ── 7. PROGRAMS FOR EVERY STAGE ── */}
            <section
                className="w-full py-24 px-6 relative overflow-hidden"
                style={{ background: 'var(--bg-primary)', scrollMarginTop: '80px' }}
            >
                {/* Subtle ambient glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full pointer-events-none" style={{ background: 'rgba(59,16,33,0.04)', filter: 'blur(120px)' }} />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <SectionBadge>Our Programs &amp; Pathways</SectionBadge>
                        <h2 className="text-3xl md:text-5xl font-black text-[var(--text-main)] mb-5 font-heading leading-tight">
                            Programs for Every Stage
                        </h2>
                        <p className="text-[var(--text-muted)] text-lg leading-relaxed">
                            Whether you're a college student building your first project or a company looking for skilled engineers, we have a pathway for you.
                        </p>
                    </div>

                    {/* Impact Metrics Banner */}
                    <div className="bg-[var(--surface-primary)] border border-[#C9B6C0]/50 rounded-2xl p-6 sm:p-8 mb-12 shadow-lg flex flex-wrap justify-between items-center gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-[#3B1021] text-white flex items-center justify-center border border-[#C9B6C0]/40 shadow-[0_0_20px_rgba(59,16,33,0.25)] shrink-0">
                                <Sparkles size={22} className="text-[#C9B6C0]" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-[var(--text-main)] font-heading">Empowering Practical Tech Talent</h3>
                                <p className="text-[var(--text-muted)] text-sm">Direct pathways connecting motivated learners with real corporate opportunities.</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-6 sm:gap-10 border-t sm:border-t-0 sm:border-l border-[var(--border)] pt-4 sm:pt-0 sm:pl-10">
                            {[['10,000+', 'Engineers & Learners'], ['50+', 'Industry Partners'], ['100+', 'Projects Built']].map(([num, label]) => (
                                <div key={label} className="text-center sm:text-left">
                                    <div className="text-2xl font-black text-[#3B1021] font-heading">{num}</div>
                                    <div className="text-xs text-[var(--text-muted)] font-semibold uppercase tracking-wider">{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 4 Pillar Cards with numbered backgrounds */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {[
                            {
                                num: '01', icon: <Cpu size={22} />, title: 'For Students & Learners',
                                body: 'Turn classroom knowledge into real capability through project sprints, AI tools, and mentorship.',
                                bullets: ['Project Portfolio Building', 'Real-World Tooling Exposure', '1-on-1 Mentor Guidance'],
                                cta: 'Explore Courses', path: '/learn',
                            },
                            {
                                num: '02', icon: <Briefcase size={22} />, title: 'For Companies & Recruiters',
                                body: 'Connect with verified technical talent trained on modern stacks, frameworks, and best practices.',
                                bullets: ['Pre-Vetted Candidate Pipeline', 'Custom Corporate Upskilling', 'Direct Project Sponsorship'],
                                cta: 'Hire Talent', path: '/careers',
                            },
                            {
                                num: '03', icon: <Rocket size={22} />, title: 'For Startups & Ventures',
                                body: 'Accelerate prototyping and testing for early-stage ventures with practical engineering support.',
                                bullets: ['MVP Architecture & Build', 'AI & Automation Integration', 'Hackathons & Prototyping'],
                                cta: 'Partner With Us', path: '/services',
                            },
                            {
                                num: '04', icon: <Target size={22} />, title: 'For Colleges & Institutions',
                                body: 'Bring hands-on bootcamps, workshops, and certified industry training directly to your campus.',
                                bullets: ['Campus Workshops & Hackathons', 'Faculty Enablement Programs', 'Industry Curriculum Alignment'],
                                cta: 'Host a Workshop', path: '/contact',
                            },
                        ].map(({ num, icon, title, body, bullets, cta, path }) => (
                            <div
                                key={num}
                                className="bg-[var(--surface-primary)] p-7 rounded-2xl border border-[var(--border)] hover:border-[#3B1021] transition-all duration-300 shadow-sm hover:shadow-[0_12px_40px_rgba(59,16,33,0.12)] hover:-translate-y-1.5 group flex flex-col justify-between relative overflow-hidden"
                            >
                                {/* Large faded number behind card */}
                                <span
                                    className="absolute -top-3 -right-1 text-[7rem] font-black font-heading leading-none select-none pointer-events-none transition-colors duration-300"
                                    style={{ color: 'rgba(59,16,33,0.055)' }}
                                >
                                    {num}
                                </span>

                                <div className="relative z-10">
                                    <div className="w-11 h-11 rounded-xl bg-[#C9B6C0]/25 text-[#3B1021] group-hover:bg-[#3B1021] group-hover:text-white transition-all flex items-center justify-center mb-5">
                                        {icon}
                                    </div>
                                    <h3 className="text-lg font-bold text-[var(--text-main)] mb-3 font-heading leading-snug">{title}</h3>
                                    <p className="text-[var(--text-muted)] text-sm mb-5 leading-relaxed">{body}</p>
                                    <ul className="space-y-2 mb-7 text-xs font-semibold text-[var(--text-muted)]">
                                        {bullets.map(b => (
                                            <li key={b} className="flex items-center gap-2">
                                                <CheckCircle2 size={13} className="text-[#3B1021] shrink-0" />
                                                <span>{b}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <button
                                    onClick={() => navigate(path)}
                                    className="relative z-10 w-full py-2.5 px-4 rounded-xl border border-[#C9B6C0] text-[var(--text-main)] font-bold text-xs hover:bg-[#3B1021] hover:text-white hover:border-[#3B1021] transition-all flex items-center justify-center gap-2"
                                >
                                    {cta} <ArrowRight size={13} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 8. PARTNERS ── */}
            <section
                className="w-full py-20 px-6"
                style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', scrollMarginTop: '80px' }}
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <SectionBadge>Trusted Collaborations</SectionBadge>
                        <h3 className="text-2xl font-black text-[var(--text-main)] font-heading">
                            Working With Forward-Thinking Partners
                        </h3>
                    </div>
                    <div className="flex flex-wrap justify-center gap-6 md:gap-10 items-center">
                        <a
                            href="https://syraglobal.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 bg-[var(--surface-primary)] px-8 py-4 rounded-xl border border-[#C9B6C0]/50 hover:border-[#3B1021] hover:shadow-md transition-all group no-underline"
                        >
                            <Sparkles className="text-[#3B1021] group-hover:scale-110 transition-transform" size={22} />
                            <span className="text-xl font-black text-[var(--text-main)] font-heading group-hover:text-[#3B1021] transition-colors">SyraGlobal</span>
                        </a>
                        <div className="flex items-center gap-3 bg-[var(--surface-primary)] px-8 py-4 rounded-xl border border-[#C9B6C0]/50 hover:border-[#3B1021] hover:shadow-md transition-all">
                            <Target className="text-[#3B1021]" size={22} />
                            <span className="text-xl font-black text-[var(--text-main)] font-heading">Nextenti</span>
                        </div>
                        <div className="flex items-center gap-3 bg-[var(--surface-primary)] px-8 py-4 rounded-xl border border-[#C9B6C0]/50 hover:border-[#3B1021] hover:shadow-md transition-all">
                            <Briefcase className="text-[#3B1021]" size={22} />
                            <span className="text-xl font-black text-[var(--text-main)] font-heading">EdTech Partners</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 9. FINAL CTA — burgundy with diagonal stripe texture ── */}
            <section
                className="w-full py-28 px-6 text-white text-center relative overflow-hidden"
                style={{ background: '#3B1021', borderTop: '2px solid #C9B6C0', scrollMarginTop: '80px' }}
            >
                {/* Diagonal stripe overlay */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-[0.045]"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(135deg, #fff 0px, #fff 1px, transparent 1px, transparent 24px)',
                    }}
                />
                {/* Soft radial glow centre */}
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse, rgba(201,182,192,0.12) 0%, transparent 70%)' }}
                />

                <div className="max-w-4xl mx-auto relative z-10">
                    <SectionBadge>Start Learning Today</SectionBadge>
                    <h2 className="text-4xl md:text-6xl font-black mb-6 font-heading leading-tight">
                        Build real skills.<br />Launch your career.
                    </h2>
                    <p className="text-lg md:text-xl mb-10 text-white/85 font-normal max-w-2xl mx-auto leading-relaxed">
                        Join students and engineers learning practical technology, building working prototypes, and securing tech careers with TechRoxx.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button
                            onClick={() => navigate('/services')}
                            className="bg-white text-[#3B1021] hover:bg-[#C9B6C0] px-9 py-4 rounded-xl font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
                        >
                            Explore Programs
                        </button>
                        <button
                            onClick={() => navigate('/contact')}
                            className="bg-transparent border-2 border-[#C9B6C0]/70 text-white hover:bg-white/10 hover:border-[#C9B6C0] px-9 py-4 rounded-xl font-bold transition-all"
                        >
                            Partner with Us
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
