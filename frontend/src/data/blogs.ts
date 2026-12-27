import type { BlogPost } from '../types';
import plusTwoKeralaImg from '../assets/blogs/plus-two-kerala.jpg';
import healthcareOptionsImg from '../assets/blogs/healthcare-options.jpg';
import collegeVerificationImg from '../assets/blogs/college-verification.jpg';
import mbbsAbroadGuideImg from '../assets/blogs/mbbs-abroad-guide.jpg';
import engineeringVsDiplomaImg from '../assets/blogs/engineering-vs-diploma.jpg';

export const BLOG_CATEGORIES = [
  'All',
  'Course Planning',
  'Healthcare Admissions',
  'Study Abroad',
  'Parent Guide',
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-choose-right-course-after-plus-two-kerala',
    title: 'How to Choose the Right Course After Plus Two in Kerala: A Practical Family Guide',
    category: 'Course Planning',
    excerpt:
      'A calm, step-by-step framework helping Plus Two students and parents in Malappuram and across Kerala compare interests, streams, and long-term career fit before applying.',
    publishedAt: '2026-04-12',
    readTime: '6 min read',
    author: 'Skill Dem Editorial Team',
    icon: 'bx-compass',
    accentGradient: 'from-[#102A36] via-[#159B83] to-[#20AE91]',
    image: plusTwoKeralaImg,
    keyTakeaways: [
      'Start with the student’s natural subject strengths and daily work preferences, not peer pressure.',
      'Compare at least three related programmes side by side before narrowing down colleges.',
      'Verify official university affiliation, published fee structure, and recognition before paying any deposit.',
      'Involve both student and parents early so financial and location expectations stay aligned.',
    ],
    sections: [
      {
        heading: 'Why Rushing After Board Results Leads to Regret',
        paragraphs: [
          'Every year across Malappuram and Kerala, families face intense pressure to lock in a college seat within days of Plus Two results. While timelines matter, choosing a three-to-five-year degree purely because a friend or relative recommended it often results in mid-course dissatisfaction.',
          'A structured pause—even a focused week of research and one-on-one counselling—helps students separate genuine interest from temporary trends.',
        ],
      },
      {
        heading: 'Four Questions to Answer Before Shortlisting Colleges',
        paragraphs: [
          'Before reviewing brochures or visiting campuses, sit together as a family and write honest answers to four practical questions:',
        ],
        bullets: [
          'Which Plus Two subjects did the student enjoy studying without constant pressure?',
          'Does the student prefer clinical/practical environments, lab work, technology, business, or creative roles?',
          'Is the family comfortable with studying inside Kerala, elsewhere in India, or evaluating overseas pathways?',
          'What is the realistic multi-year budget including tuition, hostel, exam fees, and travel?',
        ],
      },
      {
        heading: 'Comparing Similar Pathways Side by Side',
        paragraphs: [
          'Many students assume there is only one route to a stable career. In healthcare alone, options extend well beyond MBBS to include BDS, BPT, BOT, BSc Nursing, Optometry, Public Health, and Dialysis Technology. In technology, students can compare four-year engineering degrees with practical polytechnic diplomas or BCA programmes.',
          'Comparing curriculum focus, practical training hours, typical duration, and postgraduate opportunities makes the final choice far clearer.',
        ],
      },
    ],
    reminderNote:
      'Course eligibility rules, entrance exam schedules, and seat allotment procedures change by academic year. Always confirm official dates directly with the relevant university or statutory authority.',
  },
  {
    slug: 'medical-paramedical-options-india-guide',
    title: 'Medical, Nursing & Allied Health Courses in India: Understanding Your Options',
    category: 'Healthcare Admissions',
    excerpt:
      'An overview of how MBBS, AYUSH, BSc Nursing, BPT, BOT, Optometry, and Dialysis Technology differ in study focus, clinical exposure, and career direction.',
    publishedAt: '2026-04-04',
    readTime: '7 min read',
    author: 'Skill Dem Editorial Team',
    icon: 'bx-plus-medical',
    accentGradient: 'from-[#159B83] via-[#20AE91] to-[#63d4be]',
    image: healthcareOptionsImg,
    keyTakeaways: [
      'Healthcare encompasses medical, dental, AYUSH, nursing, rehabilitation, and diagnostic/allied tracks.',
      'Clinical exposure and hospital training vary significantly by institution and regulatory approval.',
      'Check the current council recognition status for the specific degree and academic year.',
    ],
    sections: [
      {
        heading: 'Looking Beyond a Single Entrance Score',
        paragraphs: [
          'Students passionate about patient care often focus exclusively on MBBS. While MBBS remains the primary medical degree leading to clinical medical practice, modern hospitals depend equally on nurses, physiotherapists, occupational therapists, optometrists, pharmacists, and renal-care technologists.',
          'Understanding the real day-to-day role of each profession helps students pick a path where they can thrive long term.',
        ],
      },
      {
        heading: 'Core Healthcare Categories to Explore',
        paragraphs: [
          'During domestic counselling sessions, Skill Dem groups healthcare education into three easy-to-compare tracks:',
        ],
        bullets: [
          'Medical & AYUSH: MBBS, BDS, BAMS (Ayurveda), BHMS (Homeopathy), BUMS (Unani), and related programmes.',
          'Nursing & Pharmacy: BSc Nursing, GNM Nursing, B.Pharm, and D.Pharm.',
          'Rehabilitation & Allied Health: BPT (Physiotherapy), BOT (Occupational Therapy), Optometry, Public Health, and Dialysis Technology.',
        ],
      },
      {
        heading: 'Questions to Ask Every College Before Enrolling',
        paragraphs: [
          'When comparing two colleges offering the same healthcare degree, look carefully at clinical posting facilities, attached or affiliated hospital access, laboratory equipment, faculty stability, and documented academic calendar compliance.',
        ],
      },
    ],
    reminderNote:
      'Skill Dem provides general educational guidance. Regulatory eligibility criteria, entrance exams, and institutional approvals must always be verified through official government and council portals.',
  },
  {
    slug: 'verifying-college-approvals-and-fees-india',
    title: 'How Parents Can Verify College Approvals, Affiliations & Published Fees in India',
    category: 'Parent Guide',
    excerpt:
      'A practical due-diligence checklist for parents evaluating domestic colleges—covering statutory approvals, fee transparency, hostel facilities, and documentation.',
    publishedAt: '2026-03-26',
    readTime: '5 min read',
    author: 'Skill Dem Editorial Team',
    icon: 'bx-shield-quarter',
    accentGradient: 'from-[#102A36] via-[#1c4b5f] to-[#159B83]',
    image: collegeVerificationImg,
    keyTakeaways: [
      'Always request the official fee schedule in writing, separating tuition from hostel and miscellaneous costs.',
      'Confirm university affiliation and applicable statutory council recognition on official websites.',
      'Keep copies of every application form, receipt, and signed document.',
    ],
    sections: [
      {
        heading: 'Why Written Verification Protects Families',
        paragraphs: [
          'Admission season can feel overwhelming when multiple sources share conflicting claims about fees, approvals, or campus facilities. The safest approach is calm verification using official published documents.',
        ],
      },
      {
        heading: 'Your Pre-Admission Verification Checklist',
        paragraphs: [
          'Before finalizing any domestic college, ask to review the following items directly from the institution:',
        ],
        bullets: [
          'Official university affiliation notice and valid statutory council recognition for the exact course.',
          'Year-by-year published tuition fee breakdown plus refundable deposits, exam fees, and hostel/mess charges.',
          'Hostel safety policies, wardens, transport arrangements, and student support contacts.',
          'Written refund and cancellation terms aligned with applicable regulatory rules.',
        ],
      },
    ],
    reminderNote:
      'Never rely solely on verbal assurances. Confirm all approvals, fees, and policies directly with the admitting college or university.',
  },
  {
    slug: 'mbbs-abroad-checklist-indian-students',
    title: 'MBBS Abroad Checklist: Key Questions Every Indian Student & Parent Should Ask',
    category: 'Study Abroad',
    excerpt:
      'Considering MBBS in Georgia, Russia, or Europe? Here is a grounded checklist covering language of instruction, licensing rules, recognition, and living costs.',
    publishedAt: '2026-03-18',
    readTime: '6 min read',
    author: 'Skill Dem Editorial Team',
    icon: 'bx-globe',
    accentGradient: 'from-[#102A36] via-[#159B83] to-[#102A36]',
    image: mbbsAbroadGuideImg,
    keyTakeaways: [
      'Confirm the medium of instruction, clinical rotation language requirements, and total course duration.',
      'Review current Indian medical licensing examination rules before deciding on any overseas university.',
      'Plan full-duration budgets including accommodation, insurance, flights, and currency fluctuation.',
    ],
    sections: [
      {
        heading: 'Evaluate Beyond Low Tuition Headlines',
        paragraphs: [
          'Overseas medical education can be a viable option for prepared students, but decisions should never rest solely on first-year tuition flyers. Families need a complete view of total multi-year living expenses, academic support, clinical exposure, and post-graduation licensing obligations.',
        ],
      },
      {
        heading: 'Essential Questions Before Applying Overseas',
        paragraphs: [
          'Bring these checklist questions to your counselling session or university interaction:',
        ],
        bullets: [
          'Is the entire academic programme and clinical training delivered in English, and what local language support is provided for patient interaction?',
          'How does the programme structure align with current statutory medical licensing guidelines for returning Indian graduates?',
          'What are the realistic annual living, hostel, medical insurance, and travel costs?',
          'What is the official visa, documentation, and pre-departure schedule?',
        ],
      },
    ],
    reminderNote:
      'Overseas university admissions, visas, and medical licensing rules are governed strictly by the respective universities and official authorities.',
  },
  {
    slug: 'engineering-vs-polytechnic-diploma-india',
    title: 'Engineering Degree vs Polytechnic Diploma: Which Pathway Fits Your Goals?',
    category: 'Course Planning',
    excerpt:
      'A clear comparison of four-year engineering degrees and skill-focused polytechnic diplomas to help students choose the right technical starting point.',
    publishedAt: '2026-03-09',
    readTime: '5 min read',
    author: 'Skill Dem Editorial Team',
    icon: 'bx-cog',
    accentGradient: 'from-[#159B83] via-[#102A36] to-[#20AE91]',
    image: engineeringVsDiplomaImg,
    keyTakeaways: [
      'Engineering degrees emphasize deep theoretical design, analysis, and broader specialisation options.',
      'Polytechnic diplomas focus strongly on hands-on workshop and technical execution skills.',
      'Diploma graduates often have lateral-entry pathways into degree programmes depending on state rules.',
    ],
    sections: [
      {
        heading: 'Understanding the Core Difference',
        paragraphs: [
          'Students interested in mechanical, civil, electrical, electronics, or computer fields often ask whether to enter a four-year engineering degree directly or begin with a polytechnic diploma. Neither is universally better—each suits a different learning style and timeline.',
        ],
      },
      {
        heading: 'When Each Option Makes Sense',
        paragraphs: ['Consider how the two pathways align with your strengths:'],
        bullets: [
          'Engineering & Technology (B.Tech/B.E.): Ideal for students who want strong theoretical foundations, research/AI/robotics exposure, and direct eligibility for postgraduate degrees.',
          'Polytechnic Diploma: Strong fit for hands-on learners seeking practical technical skills, faster entry into field roles, or a stepped pathway toward a later degree.',
        ],
      },
    ],
    reminderNote:
      'Lateral-entry eligibility and admission procedures vary by state technical education board and university.',
  },
];
