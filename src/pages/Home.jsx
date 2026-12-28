import { ArrowDown, ArrowRight, ArrowUpRight, MoveRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/home-kringle.css';

const moments = [
    { image: '/assets/images/gallery/workshop-2.webp', alt: 'Students collaborating on a hands-on technology project', className: 'rx-ribbon-one' },
    { image: '/assets/images/gallery/webinar-1.webp', alt: 'A Tech Roxx learning session', className: 'rx-ribbon-two' },
    { image: '/assets/images/gallery/expo-2.webp', alt: 'Tech Roxx students at an industry expo', className: 'rx-ribbon-three' },
    { image: '/assets/images/gallery/workshop-1.webp', alt: 'Students learning together at a workshop', className: 'rx-ribbon-four' },
    { image: '/assets/images/gallery/webinar-4.webp', alt: 'A community technology event', className: 'rx-ribbon-five' },
    { image: '/assets/images/gallery/expo-1.webp', alt: 'Students presenting at an expo', className: 'rx-ribbon-six' },
];

const pathways = [
    { number: '01', title: 'Build real skills', body: 'Learn by making. Project sprints turn the tools and concepts you study into work you can show.', image: '/assets/images/gallery/workshop-2.webp', color: 'lime', tag: 'LEARN BY DOING', href: '/learn' },
    { number: '02', title: 'Find your people', body: 'Meet mentors and teammates, share ideas, and grow through a community that builds together.', image: '/assets/images/gallery/webinar-1.webp', color: 'pink', tag: 'COMMUNITY', href: '/events' },
    { number: '03', title: 'Move your career', body: 'Get practical guidance, build a portfolio, and take your next step toward the work you want.', image: '/assets/images/gallery/expo-2.webp', color: 'orange', tag: 'CAREER GROWTH', href: '/careers' },
];

const tracks = [
    { n: '01', title: 'Engineering & AI', copy: 'Programming, artificial intelligence, IoT and emerging technology.', image: '/hero/tech.webp', color: '#ff4b23', href: '/services/cse' },
    { n: '02', title: 'Career pathways', copy: 'Build confidence, portfolio projects and skills employers value.', image: '/hero/career.webp', color: '#2444e8', href: '/careers' },
    { n: '03', title: 'Innovation programs', copy: 'Turn curiosity into prototypes through guided, hands-on programs.', image: '/hero/innovation.webp', color: '#0f6b4c', href: '/events' },
    { n: '04', title: 'Industry connections', copy: 'Collaborate with teams and get closer to real engineering work.', image: '/hero/industry.webp', color: '#f1c644', href: '/services' },
];

function Home() {
    return (
        <main className="rx-home">
            <section className="rx-hero" id="top">
                <div className="rx-hero-art" aria-label="Tech Roxx students, workshops and projects">
                    <div className="rx-ribbon">
                        {moments.map((item) => <div className={`rx-photo ${item.className}`} key={item.className}><img src={item.image} alt={item.alt} /></div>)}
                    </div>
                    <h1 className="rx-wordmark">Tech<span> Roxx</span><sup>®</sup></h1>
                    <span className="rx-orbit rx-orbit-a" aria-hidden="true">BUILD<br />WHAT’S<br />NEXT</span>
                    <span className="rx-orbit rx-orbit-b" aria-hidden="true">LEARN<br />BY DOING</span>
                </div>
                <div className="rx-hero-foot">
                    <p>Real skills. Real projects.<br />A future you build yourself.</p>
                    <a href="#rx-manifesto" className="rx-drag-hint"><span>↗</span> Your next chapter starts here</a>
                    <a href="#rx-pathways" className="rx-scroll-cue">Scroll to explore <span><ArrowDown size={15} /></span></a>
                </div>
            </section>

            <section className="rx-manifesto" id="rx-manifesto">
                <div className="rx-manifesto-title">
                    <span>We</span><span className="rx-inline-photo"><img src="/assets/images/gallery/workshop-1.webp" alt="A student workshop" /></span>
                    <span>make</span><span>technology</span><span>feel</span><span>possible</span><span className="rx-inline-photo rx-inline-photo-alt"><img src="/assets/images/gallery/expo-1.webp" alt="Students sharing their work" /></span>
                    <span>for everyone.</span>
                </div>
                <div className="rx-manifesto-foot">
                    <p>Tech Roxx is a practical technology and engineering ecosystem. We connect learning with real projects, mentors and opportunities, so students can take confident steps from college into their careers.</p>
                    <Link className="rx-round-link" to="/about">Meet Tech Roxx <span><ArrowUpRight size={18} /></span></Link>
                </div>
            </section>

            <section className="rx-pathways" id="rx-pathways">
                <div className="rx-section-heading">
                    <h2>Make your<br /><em>next move.</em></h2>
                    <p>Wherever you are starting from, there’s a practical way forward.</p>
                    <Link className="rx-outline-link" to="/services">Explore all programs <ArrowUpRight size={16} /></Link>
                </div>
                <div className="rx-project-list">
                    {pathways.map((item) => (
                        <Link className={`rx-project-card ${item.color}`} to={item.href} key={item.number}>
                            <div className="rx-project-image"><img src={item.image} alt="" /><span className="rx-year">TECH ROXX</span></div>
                            <div className="rx-project-copy"><span className="rx-project-number">{item.number}</span><span className="rx-card-stamp">{item.tag}</span><div><h3>{item.title}</h3><p>{item.body}</p></div><span className="rx-project-tag">{item.tag}</span><span className="rx-card-arrow"><ArrowUpRight size={20} /></span></div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="rx-tracks" id="rx-programs">
                <div className="rx-tracks-heading"><h2>Good things<br />grow from <em>here.</em></h2><p>Explore the ways we bring learning, innovation and opportunity together.</p></div>
                <div className="rx-track-grid">
                    {tracks.map((track) => <Link to={track.href} className="rx-track-card" key={track.n} style={{ '--track-color': track.color }}>
                        <div className="rx-track-top"><span>{track.n}</span><span className="rx-track-plus">↗</span></div>
                        <img src={track.image} alt="" />
                        <div className="rx-track-copy"><h3>{track.title}</h3><p>{track.copy}</p></div>
                    </Link>)}
                </div>
            </section>

            <section className="rx-quote-section">
                <div className="rx-quote-intro"><span className="rx-kicker">FROM THE COMMUNITY</span><h2>Good work<br />gets <em>shared.</em></h2><p>Curiosity is contagious. Take a look at the people, projects and moments moving our community forward.</p><Link className="rx-round-link" to="/gallery">Explore the gallery <span><ArrowUpRight size={18} /></span></Link></div>
                <Link to="/gallery" className="rx-quote-card"><img src="/assets/images/gallery/workshop-2.webp" alt="Tech Roxx students working together" /><div className="rx-quote-overlay"><span>LEARNING IN ACTION</span><h3>Big ideas start<br />around a table.</h3><span className="rx-quote-arrow"><MoveRight size={21} /></span></div></Link>
            </section>

            <section className="rx-cta">
                <div className="rx-cta-spark" aria-hidden="true">✳</div><span className="rx-kicker">YOUR NEXT CHAPTER</span><h2>Ready to build<br />something <em>real?</em></h2><p>Bring your curiosity. We’ll help you turn it into momentum.</p><Link to="/contact" className="rx-cta-button">Let’s get started <ArrowRight size={17} /></Link>
            </section>
        </main>
    );
}

export default Home;
