import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import { LEARN_ARTICLES } from '@/data/siteData';
import { PageHero } from '@/motion/PageHero';
import { SplitHeading } from '@/motion/SplitHeading';
import { spring } from '@/motion/tokens';

export const LearnArticle: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article =
    LEARN_ARTICLES.find((a) => a.slug === slug) ?? LEARN_ARTICLES[0];

  const [activeId, setActiveId] = useState(article.sections[0]?.id ?? '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    article.sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [article]);

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <main className="bg-rx-ink text-rx-cream">
      <PageHero
        breadcrumb={`LEARN / ${article.topic.toUpperCase()}`}
        lines={[article.title]}
        subtitle={`${article.readTime} · ${article.summary}`}
      />

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 md:px-14">
        <Link
          to="/learn"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-rx-cream/60 hover:text-rx-ember transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all guides</span>
        </Link>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Signature Motion: Sticky live TOC with spring.snap indicator */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-xl border border-rx-line bg-rx-wine-deep/30 p-6">
              <p className="rx-micro-label mb-4">Table of Contents</p>
              <ul className="space-y-3">
                {article.sections.map((sec) => {
                  const active = activeId === sec.id;
                  return (
                    <li key={sec.id} className="relative pl-4">
                      {active && (
                        <motion.span
                          layoutId="toc-active-bar"
                          transition={spring.snap}
                          className="absolute left-0 top-1 bottom-1 w-[2px] bg-rx-ember"
                        />
                      )}
                      <a
                        href={`#${sec.id}`}
                        className={`block text-sm transition-colors ${
                          active
                            ? 'font-medium text-rx-cream'
                            : 'text-rx-cream/55 hover:text-rx-cream'
                        }`}
                      >
                        {sec.heading}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Article Body */}
          <article className="space-y-14 lg:col-span-8">
            {article.sections.map((sec) => (
              <div key={sec.id} id={sec.id} className="scroll-mt-28">
                <SplitHeading
                  as="h2"
                  lines={[sec.heading]}
                  duration={0.5}
                  className="font-display text-2xl font-semibold text-rx-cream sm:text-3xl"
                />
                <div className="mt-4 space-y-4 text-base leading-relaxed text-rx-cream/75">
                  {sec.body.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {sec.code && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="mt-6 overflow-hidden rounded-xl border border-rx-line bg-[#090708]"
                  >
                    <div className="flex items-center justify-between border-b border-rx-line px-4 py-2.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-rx-gold">
                        {sec.code.lang}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(sec.id, sec.code!.snippet)}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-rx-cream/60 hover:text-rx-cream"
                      >
                        {copiedId === sec.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-rx-ember" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-rx-cream/90">
                      <code>{sec.code.snippet}</code>
                    </pre>
                  </motion.div>
                )}
              </div>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
};
