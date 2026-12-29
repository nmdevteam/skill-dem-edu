import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SiteLayout } from '../components/SiteLayout';
import { SeoHead } from '../components/SeoHead';
import { StackedPanel } from '../components/StackedPanel';
import { QuickEnquiryForm } from '../components/QuickEnquiryForm';
import { HeroSection } from '../sections/HeroSection';
import { CourseMarquee } from '../sections/CourseMarquee';
import { HowItWorksSection } from '../sections/HowItWorksSection';
import { TopUniversitiesSection } from '../sections/TopUniversitiesSection';
import { PROGRAMMES, SERVICES, WHY_CHOOSE_FEATURES, FAQS } from '../data/content';
import { BLOG_POSTS } from '../data/blogs';
import aboutGuidanceImg from '../assets/about-guidance.jpg';
import { fadeUp, staggerContainer, viewportOnce } from '../animations/motion';

const HOME_PROGRAMME_TABS = [
  { id: 'all', label: `All (${PROGRAMMES.length})` },
  { id: 'health', label: 'Medical & Nursing' },
  { id: 'other', label: 'Tech, Diploma & Arts' },
] as const;

export const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'health' | 'other'>('all');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id ?? '');

  const visibleProgrammes = useMemo(() => {
    if (activeTab === 'all') return PROGRAMMES;
    return PROGRAMMES.filter((item) => {
      const isHealth = item.id === 'medical-neet-ayush' || item.id === 'paramedical-nursing';
      return activeTab === 'health' ? isHealth : !isHealth;
    });
  }, [activeTab]);

  return (
    <SiteLayout>
      {({ openEnquiry }) => (
        <>
          <SeoHead
            title="Skill Dem | Domestic Education Consultancy in Malappuram, Kerala & India"
            description="Skill Dem is a domestic education consultancy agency in Malappuram, Kerala serving students and parents across India with course selection, college discovery, and admission guidance."
            keywords="education consultancy Malappuram, education consultancy Kerala, domestic education consultancy India, college admission guidance Kerala, healthcare course guidance India, Skill Dem"
            path="/"
          />

          <div className="relative isolate z-10">
            {/* Panel 0: Hero (Full viewport 100svh) + Marquee */}
            <StackedPanel index={0} isFirst surfaceClassName="bg-white">
              <HeroSection onOpenEnquiry={() => openEnquiry()} />
              <CourseMarquee />
            </StackedPanel>

            {/* Panel 1: Quick-Jump Domestic Pathways Split */}
            <StackedPanel index={1} surfaceClassName="bg-white">
              <section className="py-12 lg:py-16">
            <div className="section-container">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="flex flex-col justify-between rounded-3xl border border-line bg-mint-soft/60 p-7 transition hover:border-teal-primary/40 hover:bg-white hover:shadow-soft">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-primary">
                      <i className="bx bx-plus-medical text-base" aria-hidden="true" />
                      Healthcare &amp; Medical
                    </span>
                    <h2 className="mt-2 font-heading text-2xl font-extrabold text-navy">
                      Medical, Nursing &amp; Allied Health
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      Compare recognised medical, AYUSH, nursing, pharmacy, and rehabilitation
                      colleges in Kerala and across India—with clear fee and eligibility checks.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {['MBBS / BDS', 'AYUSH', 'BSc Nursing', 'B.Pharm', 'BPT / BOT', 'Optometry'].map(
                        (tag) => (
                          <Link
                            key={tag}
                            to="/courses"
                            className="rounded-lg border border-line bg-white px-2.5 py-1 text-xs font-medium text-navy transition hover:border-teal-primary hover:text-teal-primary"
                          >
                            {tag}
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                  <Link
                    to="/courses"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-primary hover:underline"
                  >
                    Explore Healthcare Programmes &rarr;
                  </Link>
                </div>

                <div className="flex flex-col justify-between rounded-3xl border border-line bg-mint-soft/60 p-7 transition hover:border-teal-primary/40 hover:bg-white hover:shadow-soft">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy">
                      <i className="bx bx-buildings text-base text-teal-primary" aria-hidden="true" />
                      Engineering, Diploma &amp; Degree
                    </span>
                    <h2 className="mt-2 font-heading text-2xl font-extrabold text-navy">
                      Technical &amp; Degree Programmes in India
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      Explore engineering, AI, polytechnic diplomas, arts, science, commerce, and
                      management pathways across trusted Indian campuses.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {['B.Tech / CS / AI', 'Robotics', 'Polytechnic', 'BBA / BCom', 'BCA', 'BA / BSc'].map(
                        (tag) => (
                          <Link
                            key={tag}
                            to="/courses"
                            className="rounded-lg border border-line bg-white px-2.5 py-1 text-xs font-medium text-navy transition hover:border-teal-primary hover:text-teal-primary"
                          >
                            {tag}
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                  <Link
                    to="/courses"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-primary hover:underline"
                  >
                    Explore All India Programmes &rarr;
                  </Link>
                </div>
              </div>
            </div>
            </section>
            </StackedPanel>

            {/* Panel 2: Agency Pillars Strip */}
            <StackedPanel index={2} surfaceClassName="bg-mint-soft">
              <section className="relative py-12 lg:py-14">
            <div className="section-container">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
              >
                {[
                  {
                    icon: 'bx-map-pin',
                    title: 'Malappuram & India',
                    text: 'Local support in Kerala with domestic guidance across India.',
                  },
                  {
                    icon: 'bx-conversation',
                    title: '1-on-1 Counselling',
                    text: 'Focused discussions welcoming both students and parents.',
                  },
                  {
                    icon: 'bx-plus-medical',
                    title: 'Medical & Allied Focus',
                    text: 'Guidance across Medical, Nursing, Engineering & Degrees in India.',
                  },
                  {
                    icon: 'bx-shield-quarter',
                    title: 'Transparent Advice',
                    text: 'Clear educational information with zero fabricated guarantees.',
                  },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="group flex items-start gap-3.5 rounded-2xl border border-line/80 bg-white p-4 shadow-soft transition hover:border-mint hover:shadow-card"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mint-light text-teal-primary transition-colors duration-300 group-hover:bg-teal-primary group-hover:text-white">
                      <i className={`bx ${item.icon} text-2xl`} aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-heading text-sm font-bold text-navy">{item.title}</h2>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
            </section>
            </StackedPanel>

            {/* Panel 3: Services Preview */}
            <StackedPanel index={3} surfaceClassName="bg-white">
              <section className="relative overflow-hidden py-16 lg:py-24">
            <motion.div
              aria-hidden="true"
              animate={{ x: [0, 14, 0], y: [0, -10, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-24 top-16 h-64 w-64 rounded-full bg-mint-light/70 blur-3xl"
            />
            <div className="section-container relative z-10">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
              >
                <div className="max-w-2xl">
                  <h2 className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">
                    End-to-End Domestic Education Guidance
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    Structured counselling, admission orientation, and course comparisons tailored
                    for students and families across Kerala and India.
                  </p>
                </div>
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-mint-soft px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-teal-primary hover:bg-mint-light hover:text-teal-primary"
                >
                  View All {SERVICES.length} Services
                  <i className="bx bx-right-arrow-alt text-lg transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {SERVICES.slice(0, 6).map((service, idx) => (
                  <motion.article
                    key={service.id}
                    variants={fadeUp}
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    className="group relative flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-soft transition-colors hover:border-mint hover:shadow-card"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-light text-teal-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-teal-primary group-hover:text-white">
                        <i className={`bx ${service.icon} text-2xl`} aria-hidden="true" />
                      </span>
                      <span className="font-heading text-xs font-extrabold tracking-widest text-teal-primary/65">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
                      {service.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => openEnquiry(service.enquiryPurpose)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-primary transition hover:text-navy"
                    >
                      Enquire Now
                      <i className="bx bx-right-arrow-alt text-lg transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                  </motion.article>
                ))}
              </motion.div>
            </div>
            </section>
            </StackedPanel>

            {/* Panel 4: Dark-Navy Value Proposition Band */}
            <StackedPanel index={4} surfaceClassName="bg-navy">
              <section className="relative overflow-hidden py-16 text-white lg:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-teal-primary/20 blur-3xl"
            />
            <div className="section-container relative z-10 grid items-center gap-12 lg:grid-cols-12">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="lg:col-span-7"
              >
                <div className="mb-4 h-1 w-14 rounded-full bg-mint" aria-hidden="true" />
                <h2 className="font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Why Higher Domestic{' '}
                  <span className="text-mint">Education in India?</span>
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                  Studying in India offers recognised degree pathways, family accessibility, and
                  practical affordability—when paired with careful verification before applying.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      icon: 'bx-check-shield',
                      title: 'Recognition & Quality Checks',
                      desc: 'We help families review official university affiliations and statutory council approvals before choosing a college.',
                    },
                    {
                      icon: 'bx-wallet',
                      title: 'Budget-Aware Planning',
                      desc: 'Compare published tuition fees, hostel costs, and scholarship options calmly across Kerala and India.',
                    },
                    {
                      icon: 'bx-home-heart',
                      title: 'Closer to Family & Support',
                      desc: 'Choose campus locations across Malappuram, Kerala, or major Indian cities that match your family comfort.',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:bg-white/10"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-primary shadow-sm">
                        <i className={`bx ${item.icon} text-2xl`} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-heading text-base font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="lg:col-span-5"
              >
                <div className="relative mx-auto max-w-md">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl bg-teal-primary/35"
                  />
                  <img
                    src={aboutGuidanceImg}
                    alt="Education counsellor guiding an Indian student and parent"
                    loading="lazy"
                    className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl ring-1 ring-white/20"
                  />
                </div>
              </motion.div>
            </div>
            </section>
            </StackedPanel>

            {/* Panel 5: Interactive Programme Explorer */}
            <StackedPanel index={5} surfaceClassName="bg-mint-gradient">
              <section className="relative overflow-hidden py-16 lg:py-24">
            <div className="section-container relative z-10">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
              >
                <div className="max-w-2xl">
                  <h2 className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">
                    Study Pathways in India
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-body sm:text-base">
                    Filter by stream to compare domestic programmes and ask about current
                    admission dates.
                  </p>
                </div>
                <Link
                  to="/courses"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-teal-primary hover:underline"
                >
                  Open All {PROGRAMMES.length} Programmes
                  <i className="bx bx-right-arrow-alt text-lg transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </motion.div>

              <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter home programmes">
                {HOME_PROGRAMME_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                        isActive ? 'text-white' : 'bg-white/85 text-body hover:bg-white hover:text-navy'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="homeProgrammeTabPill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-teal-gradient shadow-button"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {visibleProgrammes.map((item) => (
                    <motion.article
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: -8 }}
                      transition={{ duration: 0.28 }}
                      whileHover={{ y: -5 }}
                      className="group flex flex-col overflow-hidden rounded-3xl border border-white/80 bg-white shadow-soft transition-shadow hover:shadow-card"
                    >
                      <div className="relative h-40 overflow-hidden bg-mint-soft">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"
                        />
                        <span
                          className={`absolute left-3.5 top-3.5 rounded-lg px-2.5 py-1 text-[10px] font-bold shadow-sm ${
                            item.scope === 'domestic' ? 'bg-teal-primary text-white' : 'bg-navy text-mint'
                          }`}
                        >
                          {item.studyType}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-[11px] font-semibold text-teal-primary">
                          {item.specializationsCount} Specializations
                        </p>
                        <h3 className="mt-1 font-heading text-lg font-bold text-navy">{item.title}</h3>
                        <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">{item.summary}</p>
                        <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5">
                          <Link to="/courses" className="text-xs font-semibold text-navy hover:text-teal-primary">
                            View criteria
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEnquiry('Course Selection Guidance', item.title)}
                            className="rounded-full bg-mint-light px-3.5 py-1.5 text-xs font-semibold text-teal-primary transition hover:bg-teal-primary hover:text-white"
                          >
                            Enquire Now
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
            </section>
            </StackedPanel>

            {/* Panel 6: Top Universities in India */}
            <StackedPanel index={6} surfaceClassName="bg-white">
              <TopUniversitiesSection
                onAskUniversity={(universityName) =>
                  openEnquiry('College Admission Enquiry', universityName)
                }
              />
            </StackedPanel>

            {/* Panel 7: 4-Step Timeline */}
            <StackedPanel index={7} surfaceClassName="bg-white">
              <HowItWorksSection />
            </StackedPanel>

            {/* Panel 8: Latest Insights / Blog Preview */}
            <StackedPanel index={8} surfaceClassName="bg-mint-soft">
              <section className="py-16 lg:py-24">
            <div className="section-container">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">
                    Guides for Students &amp; Parents
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    Practical checklists to verify colleges, compare streams, and plan calmly.
                  </p>
                </div>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-primary hover:underline"
                >
                  Read All Articles
                  <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {BLOG_POSTS.slice(0, 3).map((post) => (
                  <motion.article
                    key={post.slug}
                    whileHover={{ y: -5 }}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition hover:border-mint hover:shadow-card"
                  >
                    <div className="relative h-40 overflow-hidden bg-mint-soft">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-bold text-teal-primary shadow-sm">
                        {post.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[11px] font-medium text-muted">{post.readTime}</p>
                      <h3 className="mt-1.5 font-heading text-base font-bold leading-snug text-navy group-hover:text-teal-primary">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-body">
                        {post.excerpt}
                      </p>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal-primary"
                      >
                        Read Article &rarr;
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
            </section>
            </StackedPanel>

            {/* Panel 9: Why Choose Us Highlight */}
            <StackedPanel index={9} surfaceClassName="bg-white">
              <section className="py-16 lg:py-20">
            <div className="section-container">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="lg:col-span-5"
                >
                  <h2 className="font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
                    Honest Guidance for Students &amp; Parents.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
                    Every family deserves straight answers, practical course comparisons, and zero
                    pressure during admission season.
                  </p>
                  <Link
                    to="/why-us"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-primary"
                  >
                    See Why Families Choose Us
                    <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                  </Link>
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="grid gap-4 sm:grid-cols-2 lg:col-span-7"
                >
                  {WHY_CHOOSE_FEATURES.slice(0, 4).map((feature) => (
                    <motion.div
                      key={feature.title}
                      variants={fadeUp}
                      whileHover={{ y: -4 }}
                      className="rounded-2xl border border-line bg-mint-soft/50 p-5 shadow-soft transition hover:border-mint hover:bg-white hover:shadow-card"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint-light text-teal-primary">
                        <i className={`bx ${feature.icon} text-xl`} aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 font-heading text-base font-bold text-navy">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{feature.description}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
            </section>
            </StackedPanel>

            {/* Panel 10: FAQ + Inline Consultation Form Split */}
            <StackedPanel index={10} surfaceClassName="bg-mint-soft">
              <section className="py-16 lg:py-24">
            <div className="section-container">
              <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left: Common Questions */}
                <div className="lg:col-span-6">
                  <h2 className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">
                    Common Questions Before You Apply
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    Direct, honest answers for students and parents exploring admissions with
                    Skill Dem.
                  </p>

                  <div className="mt-7 space-y-3">
                    {FAQS.slice(0, 4).map((faq, idx) => {
                      const isOpen = openFaqId === faq.id;
                      return (
                        <div
                          key={faq.id}
                          className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft"
                        >
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                            className={`flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-heading text-sm font-bold transition sm:text-base ${
                              isOpen
                                ? 'bg-navy text-white'
                                : 'bg-white text-navy hover:bg-mint-soft/60'
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <span
                                className={`text-xs font-extrabold ${
                                  isOpen ? 'text-mint' : 'text-teal-primary'
                                }`}
                              >
                                0{idx + 1}
                              </span>
                              <span>{faq.question}</span>
                            </span>
                            <i
                              className={`bx bx-chevron-down shrink-0 text-xl transition-transform duration-300 ${
                                isOpen ? 'rotate-180 text-mint' : 'text-teal-primary'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden"
                              >
                                <p className="border-t border-line/70 px-5 pb-4 pt-3 text-sm leading-relaxed text-body">
                                  {faq.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                  <Link
                    to="/faqs"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-primary hover:underline"
                  >
                    Read all FAQs &rarr;
                  </Link>
                </div>

                {/* Right: Grounded Inline Consultation Form */}
                <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8 lg:col-span-6">
                  <h3 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                    Request a Free Consultation
                  </h3>
                  <p className="mb-5 mt-1 text-sm text-muted">
                    No pressure. Just a conversation. Your details are used only to respond to your
                    enquiry.
                  </p>
                  <QuickEnquiryForm compact />
                </div>
              </div>
            </div>
            </section>
            </StackedPanel>

            {/* Panel 11: Final CTA Band */}
            <StackedPanel index={11} surfaceClassName="bg-white">
              <section className="py-16 lg:py-24">
            <div className="section-container">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.6 }}
                className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center text-white shadow-card sm:px-12 lg:py-20"
              >
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-primary blur-3xl"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.28, 0.15] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-mint blur-3xl"
                />

                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold text-mint">
                    Malappuram, Kerala &bull; India
                  </span>
                  <h2 className="mx-auto mt-4 max-w-2xl font-heading text-3xl font-extrabold text-white sm:text-4xl">
                    Let’s Plan Your Future Together.
                  </h2>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                    No pressure. Just a clear conversation to help you choose the right course and
                    college in Malappuram, Kerala, or across India.
                  </p>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => openEnquiry()}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-button"
                    >
                      Get Free Guidance
                      <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
                    </motion.button>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
                    >
                      Visit Contact Page
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
            </section>
            </StackedPanel>
          </div>
        </>
      )}
    </SiteLayout>
  );
};
