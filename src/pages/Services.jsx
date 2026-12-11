import { useEffect, useState } from 'react';
import '../styles/pages/Services.css';
import { useNavigate } from 'react-router-dom';
import { consultancyData } from '../data/constants';
import { loadGlobalData } from '../utils/dataLoader';
import { Reveal } from '../motion/Reveal';
import { 
    Presentation, Globe, Video, Code, Users, FolderGit2, Briefcase, 
    Compass, Award, Target, ArrowRight, ChevronRight, Home, 
    GraduationCap, ShoppingBag, FlaskConical, Atom 
} from 'lucide-react';

const departmentImages = {
    cse: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=400',
    ece: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400',
    'arts-management': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400'
};

const renderConsultancyIcon = (key) => {
    switch (key) {
        case 'real-estate': return <Home size={28} className="text-[#3B1021]" />;
        case 'admissions': return <GraduationCap size={28} className="text-[#3B1021]" />;
        case 'foreign-education': return <Globe size={28} className="text-[#3B1021]" />;
        case 'product-sales': return <ShoppingBag size={28} className="text-[#3B1021]" />;
        case 'r-and-d': return <FlaskConical size={28} className="text-[#3B1021]" />;
        case 'stem': return <Atom size={28} className="text-[#3B1021]" />;
        default: return <Briefcase size={28} className="text-[#3B1021]" />;
    }
};

const Services = () => {
    const navigate = useNavigate();
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        loadGlobalData()
            .then(data => {
                setDepartments(data.departments);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError(true);
                setLoading(false);
            });
    }, []);

    // Training Programs list - Placement Guide has been moved to /guides!
    const trainingPrograms = [
        { id: 'workshops', icon: <Presentation size={22} className="text-[#3B1021]" />, text: 'Workshops', desc: 'Participate in hands-on practical masterclasses led by industry mentors.' },
        { id: 'webservices', icon: <Globe size={22} className="text-[#3B1021]" />, text: 'Web Services & Portfolio', desc: 'Accelerate your digital footprint with custom portfolio development and hosting services.' },
        { id: 'webinars', icon: <Video size={22} className="text-[#3B1021]" />, text: 'Webinars', desc: 'Join online sessions covering trending tech subjects, career roadmaps, and tool integrations.' },
        { id: 'hackathons', icon: <Code size={22} className="text-[#3B1021]" />, text: 'Hackathons', desc: 'Collaborate in real-time building coding prototypes solving physical user problems.' },
        { id: 'meetups', icon: <Users size={22} className="text-[#3B1021]" />, text: 'Meetups', desc: 'Connect with developers and electronics innovators in local community gatherings.' },
        { id: 'projects', icon: <FolderGit2 size={22} className="text-[#3B1021]" />, text: 'Real-Time Projects', desc: 'Elevate your portfolio with real production-grade corporate hardware and software solutions.' },
        { id: 'internships', icon: <Briefcase size={22} className="text-[#3B1021]" />, text: 'Internship Assist', desc: 'Gain access to premium verified internship openings and application coaching.' },
        { id: 'roadmaps', icon: <Compass size={22} className="text-[#3B1021]" />, text: 'Industry Roadmaps', desc: 'Follow structured curriculum paths mapped to top technical positions.' },
        { id: 'certifications', icon: <Award size={22} className="text-[#3B1021]" />, text: 'Certifications', desc: 'Earn verified credentials proving your expertise across emerging sectors.' },
        { id: 'job-architect', icon: <Target size={22} className="text-[#3B1021]" />, text: 'Job Architect', desc: 'Get expert guidance to mold your career architecture and land top technical roles.' }
    ];

    if (error) {
        return (
            <section className="section-padding animate-enter" style={{ background: 'var(--bg-dark)', textAlign: 'center' }}>
                <div className="container">
                    <h2 className="section-title">Failed to load services</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Something went wrong while retrieving our dynamic catalog. Please try again later.</p>
                    <button className="btn btn-primary" onClick={() => window.location.reload()} style={{ marginTop: '20px' }}>Retry</button>
                </div>
            </section>
        );
    }

    return (
        <>
            <div className="page-header-banner" style={{ '--header-bg-img': "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600')" }}>
                <div className="container relative z-10">
                    <div className="page-header-content">
                        <span className="page-header-badge">
                            <Briefcase size={14} className="inline mr-1" /> Enterprise &amp; Training Tracks
                        </span>
                        <h1 className="page-header-title">Our Services &amp; Pathways</h1>
                        <p className="page-header-desc">Explore comprehensive career training tracks, specialized learning domains, and corporate technical consultancies.</p>
                    </div>
                </div>
            </div>
            <section className="section-padding programs animate-enter" style={{ paddingTop: '60px' }}>
                <Reveal>
                <div className="container">
                    {/* 1. SERVICES BY DOMAIN / DEPARTMENTS SECTION (TOP) */}
                <div style={{ marginBottom: '60px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '10px', fontSize: '1.6rem', color: 'var(--text-main)', fontFamily: 'var(--font-head)', fontWeight: 800 }}>Services by Domain</h2>
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '35px', fontSize: '0.95rem' }}>Select a specialized technical domain to explore learning focus areas and dynamic events</p>
                    
                    {loading ? (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                            {[1, 2, 3].map(i => (
                                <div key={i} className="glass-panel" style={{ height: '180px', padding: '30px', position: 'relative', overflow: 'hidden' }}>
                                    <div className="skeleton-pulse" style={{ height: '30px', width: '60%', backgroundColor: 'rgba(139, 92, 246, 0.1)', borderRadius: '4px', marginBottom: '15px' }}></div>
                                    <div className="skeleton-pulse" style={{ height: '15px', width: '90%', backgroundColor: 'rgba(201, 182, 192, 0.2)', borderRadius: '4px', marginBottom: '10px' }}></div>
                                    <div className="skeleton-pulse" style={{ height: '15px', width: '80%', backgroundColor: 'rgba(201, 182, 192, 0.2)', borderRadius: '4px' }}></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }} className="staggered-fade-in">
                            {departments.map(dept => (
                                <div 
                                    key={dept.id} 
                                    className="glass-panel tilt-card" 
                                    onClick={() => navigate(`/services/${dept.slug}`)}
                                    style={{ 
                                        borderRadius: '16px', 
                                        cursor: 'pointer',
                                        border: '1px solid rgba(201, 182, 192, 0.35)',
                                        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.05)',
                                        background: 'var(--bg-panel)',
                                        backdropFilter: 'blur(16px)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        height: '100%',
                                        overflow: 'hidden'
                                    }}
                                >
                                    <div>
                                        {/* Top Image Header with Overlay Title */}
                                        <div style={{ position: 'relative', width: '100%', height: '180px', overflow: 'hidden' }}>
                                            <img 
                                                src={departmentImages[dept.slug] || 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=400'} 
                                                alt={dept.name} 
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                className="dept-card-image"
                                            />
                                            {/* Gradient overlay for high text contrast */}
                                            <div style={{ 
                                                position: 'absolute', 
                                                top: 0, 
                                                left: 0, 
                                                width: '100%', 
                                                height: '100%', 
                                                background: 'linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.4) 60%, rgba(0, 0, 0, 0.15) 100%)',
                                                zIndex: 1
                                            }}></div>
                                            
                                            {/* Text content absolute positioning */}
                                            <div style={{ 
                                                position: 'absolute', 
                                                bottom: 0, 
                                                left: 0, 
                                                width: '100%', 
                                                padding: '20px 25px', 
                                                zIndex: 2,
                                                textAlign: 'left'
                                            }}>
                                                <h3 style={{ 
                                                    fontSize: '1.25rem', 
                                                    color: '#ffffff', 
                                                    fontFamily: 'var(--font-head)', 
                                                    fontWeight: 800, 
                                                    margin: 0,
                                                    textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                                                }}>{dept.name}</h3>
                                                <p style={{ 
                                                    color: 'var(--secondary-blue)', 
                                                    fontWeight: 700, 
                                                    fontSize: '0.82rem', 
                                                    margin: '4px 0 0', 
                                                    letterSpacing: '0.3px', 
                                                    lineHeight: 1.3,
                                                    textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                                                }}>{dept.tagline}</p>
                                            </div>
                                        </div>
                                        
                                        {/* Card Body Description */}
                                        <div style={{ padding: '25px 25px 0' }}>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, margin: 0, textAlign: 'left' }}>{dept.description}</p>
                                        </div>
                                    </div>
                                    
                                    {/* Card Footer Link */}
                                    <div style={{ padding: '0 25px 25px' }}>
                                        <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-brand)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }} className="explore-domain-link">
                                            Explore Domain <ArrowRight size={14} style={{ transition: 'transform 0.3s' }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* 2. TRAINING PROGRAMS SECTION */}
                <h2 style={{ textAlign: 'center', margin: '40px 0 25px', fontSize: '1.5rem', color: 'var(--text-main)', fontFamily: 'var(--font-head)', fontWeight: 800, borderTop: '1px solid rgba(200, 184, 173, 0.3)', paddingTop: '40px' }}>Training Programs</h2>
                <div className="program-grid staggered-fade-in">
                    {trainingPrograms.map(item => (
                        <div key={item.id} className="neon-card" onClick={() => item.id === 'job-architect' ? navigate('/services/job-architect') : navigate(`/services/programs/${item.id}`)} style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '210px', height: '100%' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', minHeight: '50px', marginBottom: '10px' }}>
                                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(59, 16, 33, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {item.icon}
                                    </div>
                                    <div className="neon-text" style={{ fontSize: '1rem', fontWeight: 700 }}>{item.text}</div>
                                </div>
                                <hr style={{ border: 0, height: '1px', background: 'rgba(200, 184, 173, 0.45)', margin: '12px 0' }} />
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.5, marginTop: '5px' }}>{item.desc}</p>
                            </div>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary-brand)', fontWeight: 700, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '15px' }} className="explore-details-link">
                                Explore Details <ChevronRight size={14} style={{ transition: 'transform 0.3s' }} />
                            </div>
                            
                            {/* Added Ribbon For Popular Items */}
                            {item.id === 'internships' && (
                                <div className="ribbon-wrapper">
                                    <div className="ribbon">POPULAR</div>
                                </div>
                            )}
                            {item.id === 'job-architect' && (
                                <div className="ribbon-wrapper">
                                    <div className="ribbon" style={{backgroundColor: 'var(--primary-brand)'}}>NEW</div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* 3. CONSULTANCY SERVICES SECTION */}
                <h2 style={{ textAlign: 'center', margin: '60px 0 25px', fontSize: '1.5rem', color: 'var(--text-main)', fontFamily: 'var(--font-head)', fontWeight: 800, borderTop: '1px solid rgba(200, 184, 173, 0.3)', paddingTop: '40px' }}>Consultancy Services</h2>
                <div className="consultancy-grid staggered-fade-in">
                    {Object.entries(consultancyData).map(([key, data]) => (
                        <div 
                            key={key} 
                            className="consultancy-card" 
                            onClick={() => navigate(`/services/consultancy/${key}`)} 
                            style={{ 
                                background: 'var(--bg-panel)', 
                                borderRadius: '16px', 
                                border: '1px solid rgba(201, 182, 192, 0.35)', 
                                padding: '30px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                height: '100%',
                                textAlign: 'left'
                            }}
                        >
                            <div>
                                <div style={{ marginBottom: '15px' }}>
                                    {renderConsultancyIcon(key)}
                                </div>
                                <h3 className="consultancy-title" style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.2rem', minHeight: '55px', marginBottom: '10px' }}>{data.title}</h3>
                                <hr style={{ border: 0, height: '1px', background: 'rgba(200, 184, 173, 0.45)', margin: '15px 0' }} />
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{data.content}</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-brand)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '20px' }} className="consult-expert-link">
                                Contact Expert <ArrowRight size={14} style={{ transition: 'transform 0.3s' }} />
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="glass-panel" style={{
                    marginTop: '60px',
                    padding: '40px 30px',
                    borderRadius: '24px',
                    background: '#FFFFFF',
                    border: '1px solid rgba(200, 184, 173, 0.45)',
                    boxShadow: '0 4px 20px rgba(59, 16, 33, 0.04)',
                    textAlign: 'center',
                    maxWidth: '820px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    <h3 style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.4rem', color: '#1A0E14', marginBottom: '8px' }}>
                        Ready to Explore Production-Grade Engineering Projects?
                    </h3>
                    <p style={{ color: '#6B5B53', fontSize: '0.92rem', maxWidth: '580px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                        Discover live software, hardware, and embedded solutions built by Techroxx engineering cohorts and research fellows.
                    </p>
                    <button className="btn btn-primary inline-flex items-center gap-2" onClick={() => navigate('/services/programs/projects')}>
                        <FolderGit2 size={16} /> View Featured Projects <ArrowRight size={14} />
                    </button>
                </div>
            </div>
            </Reveal>

            {/* Custom Styles and Micro-Animations */}
            
        </section>
        </>
    );
};

export default Services;
