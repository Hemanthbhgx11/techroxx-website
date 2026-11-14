import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import slide1 from '../assets/hero-slide-1.png';
import slide2 from '../assets/hero-slide-2.png';
import slide3 from '../assets/hero-slide-3.png';

const ORIGINAL_SLIDES = [
    {
        src: slide1,
        title: 'Real-World Project Prototyping',
        caption: 'Hands-on Hardware & Software Labs'
    },
    {
        src: slide2,
        title: 'Industry Mentorship & Sprints',
        caption: 'Learn Directly from Active Engineers'
    },
    {
        src: slide3,
        title: 'Direct Placement Pathways',
        caption: 'Verified Portfolio & Career Support'
    }
];

export const HomeHero = () => {
    const navigate = useNavigate();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    // Slide navigation handlers with direct state update - always reliable
    const handleNext = (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        setCurrentSlide((prev) => (prev + 1) % ORIGINAL_SLIDES.length);
    };

    const handlePrev = (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        setCurrentSlide((prev) => (prev === 0 ? ORIGINAL_SLIDES.length - 1 : prev - 1));
    };

    const handleDotClick = (idx, e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        setCurrentSlide(idx);
    };

    // Keyboard support for arrow navigation
    const handleKeyDown = (e) => {
        if (e.key === 'ArrowLeft') handlePrev(e);
        if (e.key === 'ArrowRight') handleNext(e);
    };

    // Autoplay: smooth crossfade every 5 seconds, paused on hover
    useEffect(() => {
        if (isHovered) return;

        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % ORIGINAL_SLIDES.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [isHovered]);

    return (
        <section
            className="relative w-full overflow-hidden select-none outline-hidden"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            style={{
                background: 'radial-gradient(ellipse 90% 80% at 20% 30%, #2A0917 0%, #14040C 45%, #080205 100%)',
                borderBottom: '1px solid rgba(201, 182, 192, 0.25)',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#521830]/35 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-1/3 -right-20 w-[550px] h-[550px] bg-[#C9B6C0]/12 rounded-full blur-[140px] pointer-events-none" />
            
            {/* Fine Geometric Dot Matrix Pattern */}
            <div
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: 'radial-gradient(rgba(201, 182, 192, 0.3) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                    maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)'
                }}
            />

            {/* Main Content Container - Perfect alignment with unified max-w-6xl site grid */}
            <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    
                    {/* LEFT COLUMN: Clear Typography & Action Callouts */}
                    <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-center text-left">
                        
                        {/* Eyebrow Badge */}
                        <div className="mb-5 sm:mb-6">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase text-[#C9B6C0] border border-[#C9B6C0]/40 bg-[#3B1021]/70 shadow-[0_4px_16px_rgba(59,16,33,0.35)] backdrop-blur-xs">
                                <span className="w-2 h-2 rounded-full bg-[#C9B6C0] animate-pulse" />
                                Practical Engineering &amp; Technology
                            </span>
                        </div>

                        {/* Main Hero Heading */}
                        <h1 className="text-4xl sm:text-5xl lg:text-[3.1rem] xl:text-[3.5rem] font-black text-white leading-[1.12] tracking-tight mb-6 font-heading">
                            Bridging <span className="text-[#C9B6C0]">Technology</span>,<br className="hidden sm:inline" />
                            <span className="text-[#C9B6C0]">Talent</span> &amp; Industry
                        </h1>

                        {/* Description */}
                        <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-xl mb-8 sm:mb-10 font-normal">
                            We empower students and early-career engineers with industry-vetted skills, real-world project sprints, and direct placement pathways into top engineering teams.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap items-center gap-4">
                            <button
                                type="button"
                                onClick={() => navigate('/services')}
                                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#3B1021] text-white font-bold text-base hover:bg-[#521830] transition-all duration-300 border border-[#C9B6C0]/50 shadow-[0_8px_24px_rgba(59,16,33,0.55)] hover:shadow-[0_10px_32px_rgba(201,182,192,0.3)] hover:-translate-y-0.5 cursor-pointer group"
                            >
                                <span>Explore Programs</span>
                                <ArrowRight className="w-5 h-5 text-[#C9B6C0] transition-transform duration-300 group-hover:translate-x-1" />
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/about')}
                                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white/5 text-white/90 font-bold text-base hover:text-white hover:bg-white/10 transition-all duration-200 border border-white/20 hover:border-[#C9B6C0] cursor-pointer"
                            >
                                Learn More
                            </button>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Enlarged Framed Interactive Showcase Card */}
                    <div className="lg:col-span-7 xl:col-span-7 flex justify-center items-center">
                        <div className="relative w-full max-w-2xl lg:max-w-none">
                            
                            {/* Decorative ambient backlight behind card */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-[#3B1021] to-[#C9B6C0]/35 rounded-3xl blur-2xl opacity-45 transition duration-500 pointer-events-none" />

                            {/* Outer Showcase Frame */}
                            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#C9B6C0]/35 bg-[#17050E] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9)]">
                                
                                {/* Enlarged Carousel Slider Screen */}
                                <div className="relative h-[360px] sm:h-[460px] lg:h-[500px] xl:h-[540px] w-full overflow-hidden bg-black/80">
                                    
                                    {/* Crossfade Slides */}
                                    {ORIGINAL_SLIDES.map((slide, idx) => {
                                        const isActive = idx === currentSlide;
                                        return (
                                            <div
                                                key={idx}
                                                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${
                                                    isActive
                                                        ? 'opacity-100 scale-100 z-10 pointer-events-auto'
                                                        : 'opacity-0 scale-105 z-0 pointer-events-none'
                                                }`}
                                            >
                                                <img
                                                    src={slide.src}
                                                    alt={slide.title}
                                                    style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                        objectPosition: 'center',
                                                        display: 'block',
                                                    }}
                                                    draggable={false}
                                                />
                                            </div>
                                        );
                                    })}

                                    {/* Bottom gradient shadow for readable captions */}
                                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none z-20" />

                                    {/* Floating Live Status Badge */}
                                    <div className="absolute top-4 left-4 z-20">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-black/65 backdrop-blur-md text-white border border-white/20 shadow-md">
                                            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                                            Active Training Ecosystem
                                        </span>
                                    </div>

                                    {/* Enlarged Left Arrow Button */}
                                    <button
                                        type="button"
                                        onClick={handlePrev}
                                        aria-label="Previous slide"
                                        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center bg-black/70 hover:bg-[#3B1021] text-white border border-white/30 hover:border-[#C9B6C0] backdrop-blur-md transition-all duration-200 cursor-pointer shadow-2xl hover:scale-105 active:scale-95 group"
                                    >
                                        <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-200 group-hover:-translate-x-0.5" />
                                    </button>

                                    {/* Enlarged Right Arrow Button */}
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        aria-label="Next slide"
                                        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center bg-black/70 hover:bg-[#3B1021] text-white border border-white/30 hover:border-[#C9B6C0] backdrop-blur-md transition-all duration-200 cursor-pointer shadow-2xl hover:scale-105 active:scale-95 group"
                                    >
                                        <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-200 group-hover:translate-x-0.5" />
                                    </button>

                                    {/* Pill Pagination Indicators */}
                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/65 backdrop-blur-md border border-white/20">
                                        {ORIGINAL_SLIDES.map((_, dotIdx) => {
                                            const isActive = currentSlide === dotIdx;
                                            return (
                                                <button
                                                    type="button"
                                                    key={dotIdx}
                                                    onClick={(e) => handleDotClick(dotIdx, e)}
                                                    aria-label={`Switch to slide ${dotIdx + 1}`}
                                                    className={`transition-all duration-300 rounded-full cursor-pointer ${
                                                        isActive
                                                            ? 'w-8 h-2.5 bg-[#C9B6C0] shadow-[0_0_10px_#C9B6C0]'
                                                            : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/80'
                                                    }`}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Card Footer Bar with Slide Context */}
                                <div className="px-6 py-4 bg-[#19050F] border-t border-[#C9B6C0]/25 flex items-center justify-between">
                                    <div className="flex items-center gap-2.5 min-w-0 pr-3">
                                        <Sparkles className="w-4 h-4 text-[#C9B6C0] shrink-0" />
                                        <span className="text-xs sm:text-sm font-semibold text-white/95 truncate">
                                            {ORIGINAL_SLIDES[currentSlide]?.title}
                                        </span>
                                    </div>
                                    <span className="text-xs font-mono text-[#C9B6C0] font-bold shrink-0 bg-[#3B1021]/70 px-3 py-1 rounded-md border border-[#C9B6C0]/25">
                                        0{currentSlide + 1} / 0{ORIGINAL_SLIDES.length}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HomeHero;
