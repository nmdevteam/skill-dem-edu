import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SiteLayout } from '../components/SiteLayout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogs';
import { fadeUp, viewportOnce } from '../animations/motion';

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof BLOG_CATEGORIES)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQ =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <SiteLayout>
      {({ openEnquiry }) => (
        <>
          <SeoHead
            title="Education Blog & Insights | Skill Dem Malappuram, Kerala & India"
            description="Practical guides for students and parents in Malappuram, Kerala and across India on course selection after Plus Two, healthcare admissions, MBBS abroad checklists, and verifying colleges."
            keywords="education blog Kerala, Plus Two course guide Malappuram, college verification guide India, MBBS abroad checklist"
            path="/blog"
          />

          <PageHeader
            badge="Skill Dem Insights"
            badgeIcon="bx-news"
            title="Practical Guides for Students & Parents."
            description="Thoughtful, honest articles to help families compare courses, verify official college details, and plan admission steps calmly."
            breadcrumbLabel="Blog"
            primaryCta={{ label: 'Get Free Guidance', onClick: () => openEnquiry() }}
          />

          <section className="bg-white py-14 lg:py-20">
            <div className="section-container">
              {/* Filter & Search Bar */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="flex flex-col gap-4 rounded-2xl border border-line bg-mint-soft/50 p-4 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Blog categories">
                  {BLOG_CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(category)}
                        className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                          active
                            ? 'text-white'
                            : 'border border-line bg-white text-body hover:border-teal-primary/40 hover:text-navy'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="blogCategoryPill"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-xl bg-teal-gradient shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{category}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72">
                  <i
                    className="bx bx-search pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search articles..."
                    aria-label="Search blog articles"
                    className="w-full rounded-xl border border-line bg-white py-2.5 pl-10 pr-4 text-sm text-navy placeholder:text-muted/80 focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint"
                  />
                </div>
              </motion.div>

              {/* Articles Grid */}
              <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filteredPosts.map((post) => (
                    <motion.article
                      key={post.slug}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      whileHover={{ y: -6 }}
                      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-shadow hover:border-mint hover:shadow-card"
                    >
                      <div className="relative h-44 overflow-hidden bg-mint-soft">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/10 to-transparent"
                        />
                        <span className="absolute left-4 top-4 rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-primary shadow-sm">
                          {post.category}
                        </span>
                        <span className="absolute bottom-3 right-3 rounded-lg bg-navy/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                          {post.readTime}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-xs font-medium text-muted">
                          {new Date(post.publishedAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}{' '}
                          &bull; {post.author}
                        </p>
                        <h2 className="mt-2 font-heading text-lg font-bold leading-snug text-navy transition-colors group-hover:text-teal-primary">
                          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                        </h2>
                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-body">
                          {post.excerpt}
                        </p>
                        <div className="mt-5 border-t border-line pt-4">
                          <Link
                            to={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-primary transition hover:text-navy"
                          >
                            Read Full Article
                            <i
                              className="bx bx-right-arrow-alt text-lg transition-transform group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>

              {filteredPosts.length === 0 && (
                <div className="mt-10 rounded-3xl border border-dashed border-line bg-mint-soft/50 p-10 text-center">
                  <p className="font-heading text-lg font-bold text-navy">No articles found</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchQuery('');
                    }}
                    className="mt-4 rounded-full bg-teal-primary px-5 py-2 text-xs font-semibold text-white"
                  >
                    Show All Articles
                  </button>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </SiteLayout>
  );
};
