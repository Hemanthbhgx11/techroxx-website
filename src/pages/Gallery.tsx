import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PageHero } from '@/motion/PageHero';
import { MaskImage } from '@/motion/MaskImage';
import { spring } from '@/motion/tokens';

interface GalleryItem {
  id: number;
  title: string;
  category: 'All' | 'Events' | 'Lab' | 'Webinars';
  image: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: 10, title: 'Nextenti Strategic Collaboration', category: 'Events', image: '/assets/images/gallery/nextenti_collab.webp' },
  { id: 1, title: 'Tech Awareness Program', category: 'Lab', image: '/assets/images/gallery/workshop-1.webp' },
  { id: 2, title: 'Quantum Computing Webinar', category: 'Webinars', image: '/assets/images/gallery/webinar-3.webp' },
  { id: 4, title: 'Pharma Expo Showcase', category: 'Events', image: '/assets/images/gallery/expo-2.webp' },
  { id: 5, title: 'Hardware Prototype Booth', category: 'Events', image: '/assets/images/gallery/expo-1.webp' },
  { id: 6, title: 'Computer Science Webinar', category: 'Webinars', image: '/assets/images/gallery/webinar-4.webp' },
  { id: 9, title: 'IoT Telemetry Workshop', category: 'Lab', image: '/assets/images/gallery/workshop-2.webp' },
  { id: 8, title: 'Ecosystem Keynote', category: 'Webinars', image: '/assets/images/gallery/webinar-1.webp' },
];

const CATEGORIES: GalleryItem['category'][] = ['All', 'Events', 'Lab', 'Webinars'];

export const Gallery: React.FC = () => {
  const [cat, setCat] = useState<GalleryItem['category']>('All');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const filtered = GALLERY_ITEMS.filter((g) => cat === 'All' || g.category === cat);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight')
        setActiveIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setActiveIdx((i) =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, filtered.length]);

  const activeItem = activeIdx !== null ? filtered[activeIdx] : null;

  return (
    <main className="bg-rx-ink text-rx-cream">
      <PageHero
        breadcrumb="GALLERY"
        lines={['Inside the lab,', 'expos & sprints.']}
        highlightWord="expos & sprints."
        subtitle="Highlights from Techroxx hardware workshops, campus bootcamps, and industry showcases."
      />

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:px-14">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = cat === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCat(c);
                  setActiveIdx(null);
                }}
                className={`relative rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] ${
                  active ? 'text-white' : 'text-rx-cream/60 hover:text-rx-cream'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-cat-pill"
                    transition={spring.snap}
                    className="absolute inset-0 rounded-lg border border-rx-ember/40 bg-rx-wine"
                  />
                )}
                <span className="relative z-10">{c}</span>
              </button>
            );
          })}
        </div>

        {/* Masonry Grid */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filtered.map((item, idx) => (
            <motion.div
              key={item.id}
              layoutId={`gallery-img-${item.id}`}
              onClick={() => setActiveIdx(idx)}
              data-cursor="VIEW"
              className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-xl border border-rx-line bg-rx-steel/20"
            >
              <MaskImage
                src={item.image}
                alt={item.title}
                delay={idx * 0.04}
                hoverZoom
              />
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-sm font-medium text-rx-cream">
                  {item.title}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rx-gold">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Signature Motion: Shared-element Lightbox with drag/swipe */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-rx-ink/85 p-4 backdrop-blur-md"
            onClick={() => setActiveIdx(null)}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((i) =>
                  i === null ? null : (i - 1 + filtered.length) % filtered.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-4 z-10 rounded-full border border-rx-line bg-rx-ink/80 p-3 text-rx-cream hover:border-rx-ember"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              layoutId={`gallery-img-${activeItem.id}`}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) {
                  setActiveIdx((i) => (i === null ? null : (i + 1) % filtered.length));
                } else if (info.offset.x > 60) {
                  setActiveIdx((i) =>
                    i === null ? null : (i - 1 + filtered.length) % filtered.length
                  );
                }
              }}
              transition={spring.soft}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl border border-rx-line bg-rx-ink"
            >
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[75vh] w-auto object-contain"
              />
              <div className="flex items-center justify-between border-t border-rx-line px-6 py-4">
                <div>
                  <p className="font-display text-lg font-semibold text-rx-cream">
                    {activeItem.title}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-rx-gold">
                    {activeItem.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="Close lightbox"
                  className="rounded-lg border border-rx-line p-2 text-rx-cream/70 hover:text-rx-cream"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((i) => (i === null ? null : (i + 1) % filtered.length));
              }}
              aria-label="Next image"
              className="absolute right-4 z-10 rounded-full border border-rx-line bg-rx-ink/80 p-3 text-rx-cream hover:border-rx-ember"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
