import { Reveal } from '../motion/Reveal';
import { Mail, MapPin, MessageSquare, Phone, Sparkles } from 'lucide-react';

const Contact = () => (
    <div className="animate-fade-in">
        <div className="page-header-banner" style={{ '--header-bg-img': "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600')" }}>
            <div className="container relative z-10">
                <div className="page-header-content">
                    <span className="page-header-badge">
                        <Sparkles size={14} className="inline mr-1" /> Direct Channels
                    </span>
                    <h1 className="page-header-title">Connect with Tech Roxx</h1>
                    <p className="page-header-desc">
                        Have questions about our programs, workshops, or partnerships? Reach our team directly by email or phone.
                    </p>
                </div>
            </div>
        </div>

        <section className="py-16 px-6" style={{ background: 'var(--bg-primary)' }}>
            <Reveal>
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        <div className="lg:col-span-7 bg-[var(--surface-primary)] border border-[var(--border)] rounded-2xl p-7 sm:p-9 shadow-sm">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#171715] block mb-2">Talk to our team</span>
                            <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-main)] font-heading mb-3">We’re here to help</h2>
                            <p className="text-[var(--text-muted)] text-sm mb-7 leading-relaxed">
                                For questions about learning tracks, events, or collaborations, contact us directly. We’ll get back to you as soon as possible.
                            </p>

                            <div className="space-y-4">
                                <a href="tel:+919550251208" className="flex items-center gap-3 p-4 rounded-xl border border-[var(--border)] hover:border-[#171715] bg-[var(--surface-secondary)] hover:bg-[#171715]/5 transition-all group">
                                    <div className="w-11 h-11 rounded-lg bg-[#171715]/10 text-[#171715] flex items-center justify-center shrink-0"><Phone size={18} /></div>
                                    <div>
                                        <div className="text-xs text-[var(--text-muted)] font-medium">Call us</div>
                                        <div className="text-base font-bold text-[var(--text-main)] group-hover:text-[#171715] transition-colors">+91 9550251208</div>
                                    </div>
                                </a>

                                <a href="mailto:outreach@techroxx.in" className="flex items-center gap-3 p-4 rounded-xl border border-[var(--border)] hover:border-[#171715] bg-[var(--surface-secondary)] hover:bg-[#171715]/5 transition-all group">
                                    <div className="w-11 h-11 rounded-lg bg-[#171715]/10 text-[#171715] flex items-center justify-center shrink-0"><Mail size={18} /></div>
                                    <div>
                                        <div className="text-xs text-[var(--text-muted)] font-medium">Email us</div>
                                        <div className="text-base font-bold text-[var(--text-main)] group-hover:text-[#171715] transition-colors">outreach@techroxx.in</div>
                                    </div>
                                </a>

                                <a href="https://whatsapp.com/channel/0029VaDqiVd0rGiIrgvc0s3T" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl border border-[var(--border)] hover:border-[#10B981] bg-[var(--surface-secondary)] hover:bg-[#10B981]/5 transition-all group">
                                    <div className="w-11 h-11 rounded-lg bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0"><MessageSquare size={18} /></div>
                                    <div>
                                        <div className="text-xs text-[var(--text-muted)] font-medium">WhatsApp Community</div>
                                        <div className="text-base font-bold text-[var(--text-main)] group-hover:text-[#10B981] transition-colors">Join Tech Roxx Official Channel</div>
                                    </div>
                                </a>

                                <div className="flex items-center gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)]">
                                    <div className="w-11 h-11 rounded-lg bg-[#171715]/10 text-[#171715] flex items-center justify-center shrink-0"><MapPin size={18} /></div>
                                    <div>
                                        <div className="text-xs text-[var(--text-muted)] font-medium">Headquarters</div>
                                        <div className="text-sm font-bold text-[var(--text-main)]">Tech Roxx Innovation Labs, Hyderabad, India</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5 bg-[var(--surface-primary)] border border-[var(--border)] rounded-2xl p-6 shadow-sm">
                            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] block mb-4">Official Media Handles</span>
                            <div className="grid grid-cols-3 gap-3">
                                <a href="https://www.linkedin.com/in/tech-roxxln/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-3 rounded-xl border border-[var(--border)] hover:border-[#0077B5] hover:bg-[#0077B5]/5 transition-all group">
                                    <i className="fab fa-linkedin text-lg text-[#0077B5] mb-1 group-hover:scale-110 transition-transform"></i>
                                    <span className="text-xs font-bold text-[var(--text-main)]">LinkedIn</span>
                                </a>
                                <a href="https://www.instagram.com/tech_roxx.ig" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-3 rounded-xl border border-[var(--border)] hover:border-[#E4405F] hover:bg-[#E4405F]/5 transition-all group">
                                    <i className="fab fa-instagram text-lg text-[#E4405F] mb-1 group-hover:scale-110 transition-transform"></i>
                                    <span className="text-xs font-bold text-[var(--text-main)]">Instagram</span>
                                </a>
                                <a href="https://youtube.com/@techroxxyt" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-3 rounded-xl border border-[var(--border)] hover:border-[#FF0000] hover:bg-[#FF0000]/5 transition-all group">
                                    <i className="fab fa-youtube text-lg text-[#FF0000] mb-1 group-hover:scale-110 transition-transform"></i>
                                    <span className="text-xs font-bold text-[var(--text-main)]">YouTube</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    </div>
);

export default Contact;
