import { useState } from 'react';
import { Reveal } from '../motion/Reveal';
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        track: 'Computing & Systems (CSE / MCA)',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitting(true);
        setTimeout(() => {
            setSubmitting(false);
            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                setFormData({ name: '', email: '', track: 'Computing & Systems (CSE / MCA)', message: '' });
            }, 5000);
        }, 1000);
    };

    return (
        <div className="animate-fade-in">
            {/* Unified Page Header Banner */}
            <div className="page-header-banner" style={{ '--header-bg-img': "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600')" }}>
                <div className="container relative z-10">
                    <div className="page-header-content">
                        <span className="page-header-badge">
                            <Sparkles size={14} className="inline mr-1" /> Direct Channels
                        </span>
                        <h1 className="page-header-title">Connect with Tech Roxx</h1>
                        <p className="page-header-desc">
                            Have questions about our practical tracks, workshops, or corporate partnerships? Send an inquiry or reach our team directly.
                        </p>
                    </div>
                </div>
            </div>

            <section className="py-16 px-6" style={{ background: 'var(--bg-primary)' }}>
                <Reveal>
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        
                        {/* Left Column: Direct Communication & Channels (5 cols) */}
                        <div className="lg:col-span-5 flex flex-col gap-6">
                            
                            {/* Primary Direct Box */}
                            <div className="bg-[var(--surface-primary)] border border-[var(--border)] rounded-2xl p-7 shadow-sm">
                                <span className="text-xs font-bold uppercase tracking-wider text-[#171715] block mb-2">Direct Hotline</span>
                                <h2 className="text-2xl font-black text-[var(--text-main)] font-heading mb-4">Speak with an Advisor</h2>
                                <p className="text-[var(--text-muted)] text-sm mb-6 leading-relaxed">
                                    Our admissions and technical counseling desk is active Monday through Saturday, 9:00 AM – 7:00 PM IST.
                                </p>

                                <div className="space-y-4">
                                    <a
                                        href="tel:+917659906008"
                                        className="flex items-center gap-3 p-3.5 rounded-xl border border-[var(--border)] hover:border-[#171715] bg-[var(--surface-secondary)] hover:bg-[#171715]/5 transition-all text-decoration-none group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-[#171715]/10 text-[#171715] flex items-center justify-center shrink-0">
                                            <Phone size={18} />
                                        </div>
                                        <div>
                                            <div className="text-xs text-[var(--text-muted)] font-medium">Telephone Direct</div>
                                            <div className="text-base font-bold text-[var(--text-main)] group-hover:text-[#171715] transition-colors">+91 7659906008</div>
                                        </div>
                                    </a>

                                    <a
                                        href="https://whatsapp.com/channel/0029VaDqiVd0rGiIrgvc0s3T"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 p-3.5 rounded-xl border border-[var(--border)] hover:border-[#10B981] bg-[var(--surface-secondary)] hover:bg-[#10B981]/5 transition-all text-decoration-none group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0">
                                            <MessageSquare size={18} />
                                        </div>
                                        <div>
                                            <div className="text-xs text-[var(--text-muted)] font-medium">WhatsApp Community</div>
                                            <div className="text-base font-bold text-[var(--text-main)] group-hover:text-[#10B981] transition-colors">Join Tech Roxx Official Channel</div>
                                        </div>
                                    </a>

                                    <div className="flex items-center gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)]">
                                        <div className="w-10 h-10 rounded-lg bg-[#171715]/10 text-[#171715] flex items-center justify-center shrink-0">
                                            <Mail size={18} />
                                        </div>
                                        <div>
                                            <div className="text-xs text-[var(--text-muted)] font-medium">Official Inquiry Email</div>
                                            <div className="text-sm font-bold text-[var(--text-main)]">support@techroxx.in</div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)]">
                                        <div className="w-10 h-10 rounded-lg bg-[#171715]/10 text-[#171715] flex items-center justify-center shrink-0">
                                            <MapPin size={18} />
                                        </div>
                                        <div>
                                            <div className="text-xs text-[var(--text-muted)] font-medium">Headquarters</div>
                                            <div className="text-sm font-bold text-[var(--text-main)]">Tech Roxx Innovation Labs, Hyderabad, India</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Social Channels Strip */}
                            <div className="bg-[var(--surface-primary)] border border-[var(--border)] rounded-2xl p-6 shadow-sm">
                                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] block mb-3">Official Media Handles</span>
                                <div className="grid grid-cols-3 gap-3">
                                    <a
                                        href="https://www.linkedin.com/in/tech-roxxln/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-[var(--border)] hover:border-[#0077B5] hover:bg-[#0077B5]/5 transition-all text-decoration-none group"
                                    >
                                        <i className="fab fa-linkedin text-lg text-[#0077B5] mb-1 group-hover:scale-110 transition-transform"></i>
                                        <span className="text-xs font-bold text-[var(--text-main)]">LinkedIn</span>
                                    </a>
                                    <a
                                        href="https://www.instagram.com/tech_roxx.ig"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-[var(--border)] hover:border-[#E4405F] hover:bg-[#E4405F]/5 transition-all text-decoration-none group"
                                    >
                                        <i className="fab fa-instagram text-lg text-[#E4405F] mb-1 group-hover:scale-110 transition-transform"></i>
                                        <span className="text-xs font-bold text-[var(--text-main)]">Instagram</span>
                                    </a>
                                    <a
                                        href="https://youtube.com/@techroxxyt"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-[var(--border)] hover:border-[#FF0000] hover:bg-[#FF0000]/5 transition-all text-decoration-none group"
                                    >
                                        <i className="fab fa-youtube text-lg text-[#FF0000] mb-1 group-hover:scale-110 transition-transform"></i>
                                        <span className="text-xs font-bold text-[var(--text-main)]">YouTube</span>
                                    </a>
                                </div>
                            </div>

                        </div>

                        {/* Right Column: Apple-styled Inquiry Form (7 cols) */}
                        <div className="lg:col-span-7">
                            <div className="bg-[var(--surface-primary)] border border-[var(--border)] rounded-2xl p-8 sm:p-10 shadow-sm relative overflow-hidden">
                                
                                <div className="mb-8">
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#171715] block mb-2">Fast-Response Form</span>
                                    <h2 className="text-3xl font-black text-[var(--text-main)] font-heading mb-2">Send an Inquiry</h2>
                                    <p className="text-[var(--text-muted)] text-sm">
                                        Fill in your details below and an academic advisor will get back to you with the complete syllabus and schedule within 24 hours.
                                    </p>
                                </div>

                                {submitted ? (
                                    <div className="p-8 text-center rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 animate-fade-in">
                                        <CheckCircle2 size={48} className="text-[#10B981] mx-auto mb-3" />
                                        <h3 className="text-xl font-bold text-[var(--text-main)] mb-1">Inquiry Dispatched Successfully</h3>
                                        <p className="text-[var(--text-muted)] text-sm">
                                            Thank you, <strong>{formData.name}</strong>. Our counselors have received your request and will contact you at <strong>{formData.email}</strong> shortly.
                                        </p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-main)] mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="e.g. Rahul Sharma"
                                                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] text-[var(--text-main)] text-sm focus:outline-none focus:border-[#171715] focus:ring-1 focus:ring-[#171715] transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-main)] mb-2">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="e.g. rahul@example.com"
                                                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] text-[var(--text-main)] text-sm focus:outline-none focus:border-[#171715] focus:ring-1 focus:ring-[#171715] transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-main)] mb-2">
                                                Track of Interest
                                            </label>
                                            <select
                                                name="track"
                                                value={formData.track}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] text-[var(--text-main)] text-sm focus:outline-none focus:border-[#171715] focus:ring-1 focus:ring-[#171715] transition-all"
                                            >
                                                <option>Computing &amp; Systems (CSE / MCA)</option>
                                                <option>Electra Engineering (IoT &amp; Embedded ESP32)</option>
                                                <option>Generative AI &amp; Agentic Systems</option>
                                                <option>Full-Stack Web &amp; App Development</option>
                                                <option>Corporate Hiring &amp; Candidate Pipeline</option>
                                                <option>Institutional Campus Workshop</option>
                                                <option>General Support / Other</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-main)] mb-2">
                                                Your Message / Questions *
                                            </label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                rows="4"
                                                placeholder="Tell us what you'd like to achieve or any specific questions you have..."
                                                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] text-[var(--text-main)] text-sm focus:outline-none focus:border-[#171715] focus:ring-1 focus:ring-[#171715] transition-all"
                                            ></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="w-full py-3.5 px-6 rounded-xl bg-[#171715] hover:bg-[#ff4b23] text-white font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                                        >
                                            {submitting ? (
                                                <>Sending...</>
                                            ) : (
                                                <>
                                                    Submit Inquiry <Send size={15} />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
                </Reveal>
            </section>
        </div>
    );
};

export default Contact;
