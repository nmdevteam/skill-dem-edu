import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SiteLayout } from '../components/SiteLayout';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { AboutSection } from '../sections/AboutSection';
import { HowItWorksSection } from '../sections/HowItWorksSection';
import { fadeUp, staggerContainer, viewportOnce } from '../animations/motion';

const VALUES = [
  {
    icon: 'bx-shield-quarter',
    title: 'Transparency First',
    text: 'We encourage families to verify official college approvals, fees, and eligibility notices directly—no inflated claims.',
  },
  {
    icon: 'bx-user-voice',
    title: 'Student & Parent First',
    text: 'Every consultation welcomes both students and parents so decisions feel informed, collaborative, and calm.',
  },
  {
    icon: 'bx-compass',
    title: 'Course-to-Career Fit',
    text: 'We focus on long-term suitability, curriculum understanding, and realistic career pathways instead of rushed choices.',
  },
  {
    icon: 'bx-map-pin',
    title: 'Local Roots, India Reach',
    text: 'Accessible support rooted in Malappuram, Kerala while guiding domestic admissions across India.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <SiteLayout>
      {({ openEnquiry }) => (
        <>
          <SeoHead
            title="About Skill Dem | Education Consultancy in Malappuram, Kerala & India"
            description="Learn about Skill Dem, a domestic education consultancy agency in Malappuram, Kerala guiding Indian students and parents through course selection and college admission decisions."
            keywords="about Skill Dem, education consultancy agency Malappuram, student guidance Kerala, admission consultancy India"
            path="/about"
          />

          <PageHeader
            badge="About Our Agency"
            badgeIcon="bx-info-circle"
            title="Domestic Education Guidance Built on Clarity & Trust."
            description="Based in Malappuram, Kerala and serving families across India, Skill Dem helps students choose suitable courses, explore domestic college options, and take informed steps toward their future."
            breadcrumbLabel="About"
            primaryCta={{ label: 'Request Free Guidance', onClick: () => openEnquiry() }}
          />

          <AboutSection />

          {/* Mission & Vision with Ambient Motion */}
          <section className="relative overflow-hidden border-y border-line bg-mint-gradient py-16 lg:py-24">
            <motion.div
              aria-hidden="true"
              animate={{ x: [0, 12, 0], y: [0, -8, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-white/50 blur-3xl"
            />
            <div className="section-container relative z-10">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="grid gap-6 md:grid-cols-2"
              >
                <motion.article
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl border border-white/80 bg-white/95 p-8 shadow-soft backdrop-blur-sm transition hover:shadow-card sm:p-10"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-gradient text-white shadow-button">
                    <i className="bx bx-target-lock text-3xl" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 font-heading text-2xl font-extrabold text-navy">
                    Our Mission
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
                    To simplify domestic higher-education decisions for students and parents in
                    Malappuram, Kerala, and across India by providing honest, structured, and
                    student-centred consultation.
                  </p>
                </motion.article>

                <motion.article
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl border border-white/80 bg-white/95 p-8 shadow-soft backdrop-blur-sm transition hover:shadow-card sm:p-10"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-mint shadow-soft">
                    <i className="bx bx-bulb text-3xl" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 font-heading text-2xl font-extrabold text-navy">
                    Our Vision
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
                    To help every student transition thoughtfully from a student with a backpack to
                    a professional with a purpose—grounded in verified information, family trust,
                    and long-term career awareness.
                  </p>
                </motion.article>
              </motion.div>

              {/* Core Values Grid */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mx-auto mt-16 max-w-2xl text-center"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-primary ring-1 ring-line">
                  Our Principles
                </span>
                <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy">
                  Values That Guide Every Consultation
                </h2>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
              >
                {VALUES.map((value) => (
                  <motion.div
                    key={value.title}
                    variants={fadeUp}
                    whileHover={{ y: -5 }}
                    className="rounded-3xl border border-white/80 bg-white/95 p-6 shadow-soft transition hover:shadow-card"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-mint-light text-teal-primary">
                      <i className={`bx ${value.icon} text-2xl`} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-navy">{value.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                      {value.text}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Upgraded Scroll-Linked Timeline */}
          <HowItWorksSection />

          {/* Bottom Navigation CTA */}
          <section className="bg-white pb-16 lg:pb-24">
            <div className="section-container">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                className="flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-navy p-8 text-center text-white shadow-card sm:p-12 md:flex-row md:text-left"
              >
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                    Ready to Plan Your Next Academic Step?
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-white/80">
                    Explore our 12 consultancy services or browse domestic and overseas course
                    programmes.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    to="/services"
                    className="rounded-full bg-teal-gradient px-6 py-3 text-sm font-semibold text-white shadow-button transition hover:opacity-95"
                  >
                    Explore Services
                  </Link>
                  <Link
                    to="/courses"
                    className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    Browse Courses
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>
        </>
      )}
    </SiteLayout>
  );
};
