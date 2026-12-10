import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/motion/PageHero';
import { MagneticButton } from '@/motion/MagneticButton';
import { useToast } from '@/motion/Toast';
import { ease } from '@/motion/tokens';

interface FloatingFieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  textarea?: boolean;
  onChange: (val: string) => void;
}

const FloatingField: React.FC<FloatingFieldProps> = ({
  label,
  name,
  type = 'text',
  value,
  error,
  textarea = false,
  onChange,
}) => {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <motion.div
      animate={error ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: 0.3 }}
      className="relative pt-4"
    >
      <label
        htmlFor={name}
        className={`pointer-events-none absolute left-0 transition-all duration-200 ${
          lifted
            ? 'top-0 origin-left scale-85 font-mono text-[11px] uppercase tracking-[0.18em] text-rx-gold'
            : 'top-6 text-sm text-rx-cream/55'
        }`}
      >
        {label}
      </label>

      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={3}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full resize-none border-b border-rx-line bg-transparent py-2.5 text-sm text-rx-cream focus:outline-none"
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border-b border-rx-line bg-transparent py-2.5 text-sm text-rx-cream focus:outline-none"
        />
      )}

      {/* Center-outward ember focus border */}
      <span
        aria-hidden="true"
        className={`absolute bottom-0 left-0 h-[2px] w-full origin-center bg-rx-ember transition-transform duration-200 ${
          focused ? 'scale-x-100' : 'scale-x-0'
        }`}
      />

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-xs text-rx-ember"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
};

export const Contact: React.FC = () => {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', track: 'Ecosystem / Internship', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.includes('@')) nextErrors.email = 'Please enter a valid email.';
    if (!form.message.trim()) nextErrors.message = 'Tell us briefly what you want to build.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSent(true);
      showToast('Message received by Techroxx Hyderabad Hub.');
    }, 650);
  };

  const copyDetail = (label: string, val: string) => {
    navigator.clipboard.writeText(val);
    showToast(`${label} copied to clipboard`);
  };

  return (
    <main className="bg-rx-ink text-rx-cream">
      <PageHero
        breadcrumb="CONTACT"
        lines={['Start a project', 'or join a cohort.']}
        highlightWord="join a cohort."
        subtitle="Reach our Hyderabad R&D lab for corporate consultancy, campus bootcamps, or internship applications."
      />

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:px-14">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Form with Plate-Burst Success */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-rx-line bg-rx-wine-deep/30 p-8 sm:p-10"
            >
              <span className="rx-micro-label text-rx-gold">SEND A MESSAGE</span>
              <div className="mt-6 space-y-6">
                <FloatingField
                  label="Full Name"
                  name="name"
                  value={form.name}
                  error={errors.name}
                  onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                />
                <FloatingField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  error={errors.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                />
                <div className="pt-2">
                  <label className="block font-mono text-[11px] uppercase tracking-[0.18em] text-rx-gold">
                    Interest Track
                  </label>
                  <select
                    value={form.track}
                    onChange={(e) => setForm((f) => ({ ...f, track: e.target.value }))}
                    className="mt-2 w-full rounded-lg border border-rx-line bg-rx-ink px-3.5 py-2.5 text-sm text-rx-cream focus:border-rx-ember focus:outline-none"
                  >
                    <option>Ecosystem / Internship</option>
                    <option>Corporate Consultancy &amp; Automation</option>
                    <option>R&amp;D Hardware / PCB Prototyping</option>
                    <option>Campus Bootcamp / Hackathon</option>
                  </select>
                </div>
                <FloatingField
                  label="Project or Inquiry Details"
                  name="message"
                  textarea
                  value={form.message}
                  error={errors.message}
                  onChange={(v) => setForm((f) => ({ ...f, message: v }))}
                />
              </div>

              <div className="relative mt-8 inline-block">
                <MagneticButton
                  type="submit"
                  variant="primary"
                  loading={loading}
                  success={sent}
                >
                  Send Message
                </MagneticButton>

                {/* 12 tiny square plates bursting out on submit success */}
                {sent &&
                  Array.from({ length: 12 }).map((_, i) => {
                    const angle = (i / 12) * Math.PI * 2;
                    return (
                      <motion.span
                        key={i}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                        animate={{
                          x: Math.cos(angle) * 70,
                          y: Math.sin(angle) * 55,
                          opacity: 0,
                          rotate: i * 35,
                          scale: 0.4,
                        }}
                        transition={{ duration: 0.65, ease: ease.out }}
                        className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 rounded-[2px] bg-rx-ember"
                      />
                    );
                  })}
              </div>

              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-sm text-rx-gold"
                >
                  Thank you — our Hyderabad engineering team will respond within 24 hours.
                </motion.p>
              )}
            </form>
          </div>

          {/* Location & Copyable Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-rx-line bg-rx-steel/20 p-7">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rx-ember opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-rx-ember" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-rx-gold">
                  HYDERABAD R&amp;D HUB
                </span>
              </div>
              <p className="mt-4 flex items-start gap-3 text-sm text-rx-cream/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rx-ember" />
                <span>Techroxx Ecosystem Lab, Hyderabad, Telangana, India</span>
              </p>
            </div>

            {[
              { icon: Mail, label: 'Email', value: 'hello@techroxx.in' },
              { icon: Phone, label: 'Phone', value: '+91 90000 00000' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => copyDetail(item.label, item.value)}
                  className="flex w-full items-center justify-between rounded-xl border border-rx-line bg-rx-ink/60 p-5 text-left transition-colors hover:border-rx-ember/50"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-rx-ember" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rx-cream/45">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-rx-cream">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <Copy className="h-4 w-4 text-rx-cream/40" />
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};
