import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SiteLayout } from '../components/SiteLayout';
import { SeoHead } from '../components/SeoHead';
import { BLOG_POSTS } from '../data/blogs';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return (
      <SiteLayout>
        <div className="section-container flex flex-col items-center justify-center py-24 text-center">
          <h1 className="font-heading text-3xl font-extrabold text-navy">Article Not Found</h1>
          <p className="mt-2 text-sm text-muted">
            This article could not be found. Browse all Skill Dem guides below.
          </p>
          <Link
            to="/blog"
            className="mt-6 rounded-full bg-teal-gradient px-6 py-3 text-sm font-semibold text-white shadow-button"
          >
            Back to Blog
          </Link>
        </div>
      </SiteLayout>
    );
  }

  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <SiteLayout>
      {({ openEnquiry }) => (
        <>
          <SeoHead
            title={`${post.title} | Skill Dem Blog`}
            description={post.excerpt}
            path={`/blog/${post.slug}`}
          />

          {/* Article Header with Real Photograph */}
          <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
            <img
              src={post.image}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-teal-primary/60"
            />
            <div className="section-container relative z-10 max-w-4xl">
              <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-white/80">
                <Link to="/" className="hover:text-white">Home</Link>
                <i className="bx bx-chevron-right" aria-hidden="true" />
                <Link to="/blog" className="hover:text-white">Blog</Link>
                <i className="bx bx-chevron-right" aria-hidden="true" />
                <span className="truncate font-semibold text-white">{post.category}</span>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex rounded-lg bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-primary">
                  {post.category}
                </span>
                <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
                  {post.title}
                </h1>
                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-white/85 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <i className="bx bx-user-circle text-lg" aria-hidden="true" />
                    {post.author}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i className="bx bx-calendar text-lg" aria-hidden="true" />
                    {new Date(post.publishedAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i className="bx bx-time-five text-lg" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Article Content */}
          <article className="bg-white py-12 lg:py-16">
            <div className="section-container max-w-4xl">
              {/* Key Takeaways Box */}
              <div className="rounded-3xl border border-mint bg-mint-light/60 p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-heading text-base font-bold text-navy">
                  <i className="bx bx-bulb text-xl text-teal-primary" aria-hidden="true" />
                  Key Takeaways
                </h2>
                <ul className="mt-3 space-y-2">
                  {post.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-body">
                      <i
                        className="bx bx-check-circle mt-0.5 shrink-0 text-lg text-teal-primary"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Main Body Sections */}
              <div className="mt-10 space-y-8">
                {post.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="font-heading text-2xl font-bold text-navy">
                      {section.heading}
                    </h2>
                    <div className="mt-3 space-y-3 text-base leading-relaxed text-body">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-4 space-y-2.5 rounded-2xl border border-line bg-mint-soft/50 p-5">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm text-body">
                            <i
                              className="bx bx-right-arrow-alt mt-0.5 shrink-0 text-lg text-teal-primary"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* Advisory Disclaimer */}
              <div className="mt-10 rounded-2xl border border-line bg-mint-soft p-5 text-xs leading-relaxed text-muted sm:text-sm">
                <strong className="text-navy">Important Reminder:</strong> {post.reminderNote}
              </div>

              {/* Article Consultation CTA */}
              <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-navy p-7 text-white sm:flex-row sm:items-center sm:p-8">
                <div>
                  <h3 className="font-heading text-xl font-bold text-white">
                    Need help applying this to your situation?
                  </h3>
                  <p className="mt-1 text-sm text-white/80">
                    Book a free discussion with Skill Dem in Malappuram, Kerala or online across
                    India.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openEnquiry()}
                  className="shrink-0 rounded-full bg-teal-gradient px-6 py-3 text-sm font-semibold text-white shadow-button transition hover:opacity-95"
                >
                  Request Guidance
                </button>
              </div>

              {/* Related Articles */}
              <div className="mt-14 border-t border-line pt-10">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-xl font-bold text-navy">Related Articles</h2>
                  <Link to="/blog" className="text-sm font-semibold text-teal-primary hover:underline">
                    View all &rarr;
                  </Link>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/blog/${item.slug}`}
                      className="group rounded-2xl border border-line bg-mint-soft/50 p-5 transition hover:border-mint hover:bg-white hover:shadow-card"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-primary">
                        {item.category}
                      </span>
                      <h3 className="mt-2 font-heading text-base font-bold text-navy group-hover:text-teal-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs text-muted">{item.readTime}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </>
      )}
    </SiteLayout>
  );
};
