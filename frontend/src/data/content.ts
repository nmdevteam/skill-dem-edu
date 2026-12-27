import type { CourseItem, FaqItem, PlatformItem, ProgrammeItem, ServiceItem } from '../types';
import medicalImg from '../assets/courses/medical.jpg';
import nursingImg from '../assets/courses/nursing.jpg';
import engineeringImg from '../assets/courses/engineering.jpg';
import artsScienceImg from '../assets/courses/arts-science.jpg';
import polytechnicImg from '../assets/courses/polytechnic.jpg';
import mbbsAbroadImg from '../assets/courses/mbbs-abroad.jpg';
import overseasImg from '../assets/courses/overseas.jpg';

export const PROGRAMMES: ProgrammeItem[] = [
  {
    id: 'medical-neet-ayush',
    title: 'Medical (NEET / AYUSH)',
    studyType: 'STUDY IN INDIA',
    scope: 'domestic',
    specializationsCount: 7,
    summary:
      'Comprehensive guidance for MBBS, BDS, BAMS, BHMS, BUMS, and other medical programmes across India.',
    degrees: [
      'MBBS',
      'BDS',
      'BAMS (Ayurveda)',
      'BHMS (Homeopathy)',
      'BUMS (Unani)',
      'BSMS (Siddha)',
      'BNYS (Naturopathy)',
    ],
    admissionNote:
      'Admission timelines, entrance exams, and counselling rounds are governed by official national and state medical/AYUSH authorities.',
    durationNote: 'Typically 4.5 years academic study + 1 year internship (varies by programme).',
    verificationNote:
      'Confirm current statutory eligibility, seat matrix, and college recognition directly on official authority notifications.',
    icon: 'bx-plus-medical',
    accentGradient: 'from-[#102A36] via-[#159B83] to-[#20AE91]',
    image: medicalImg,
  },
  {
    id: 'paramedical-nursing',
    title: 'Paramedical & Nursing',
    studyType: 'STUDY IN INDIA',
    scope: 'domestic',
    specializationsCount: 8,
    summary:
      'Guidance for BSc Nursing, B.Pharm, and Allied Health Sciences course and admission information.',
    degrees: [
      'BSc Nursing',
      'GNM Nursing',
      'B.Pharm (Pharmacy)',
      'D.Pharm',
      'BPT (Physiotherapy)',
      'BOT (Occupational Therapy)',
      'Optometry',
      'Dialysis Technology',
    ],
    admissionNote:
      'Programme formats and entrance or merit-based selection differ across nursing, pharmacy, and allied health universities.',
    durationNote: 'Typically 2 to 4.5 years depending on diploma or undergraduate degree track.',
    verificationNote:
      'Always verify applicable council approvals and attached hospital/clinical training details with the institution.',
    icon: 'bx-pulse',
    accentGradient: 'from-[#159B83] via-[#20AE91] to-[#63d4be]',
    image: nursingImg,
  },
  {
    id: 'engineering-technology',
    title: 'Engineering & Technology',
    studyType: 'STUDY IN INDIA',
    scope: 'domestic',
    specializationsCount: 8,
    summary:
      'Admissions guidance for AI, Computer Science, Robotics, Mechanical, Civil, and other engineering programmes.',
    degrees: [
      'Computer Science & Engineering',
      'Artificial Intelligence & ML',
      'Robotics',
      'Mechanical Engineering',
      'Civil Engineering',
      'Electronics & Communication',
      'Electrical & Electronics',
      'Data Science',
    ],
    admissionNote:
      'Ask our counsellors to compare branch curricula, laboratory exposure, and published admission criteria across India.',
    durationNote: 'Typically 4 years (8 semesters) for undergraduate engineering degrees.',
    verificationNote:
      'Verify official affiliation, fee schedules, and statutory approvals directly with the admitting institution.',
    icon: 'bx-chip',
    accentGradient: 'from-[#102A36] via-[#1c4b5f] to-[#159B83]',
    image: engineeringImg,
  },
  {
    id: 'arts-science-commerce',
    title: 'Arts, Science & Commerce',
    studyType: 'STUDY IN INDIA',
    scope: 'domestic',
    specializationsCount: 7,
    summary:
      'Guidance on BA, BSc, BCom, BBA, BCA, and other undergraduate programme options.',
    degrees: [
      'BA (Various Specialisations)',
      'BSc (Various Specialisations)',
      'BCom',
      'BBA (Business Administration)',
      'BCA (Computer Applications)',
      'Public Health',
      'Psychology',
    ],
    admissionNote:
      'Undergraduate admissions generally follow university calendars and merit/entrance rules published each year.',
    durationNote: 'Typically 3 to 4 years depending on university framework.',
    verificationNote:
      'Confirm honours/NEP structure, subject combinations, and published fees with the university.',
    icon: 'bx-book-open',
    accentGradient: 'from-[#159B83] via-[#102A36] to-[#20AE91]',
    image: artsScienceImg,
  },
  {
    id: 'polytechnic-diploma',
    title: 'Polytechnic Diploma',
    studyType: 'STUDY IN INDIA',
    scope: 'domestic',
    specializationsCount: 6,
    summary:
      'Technical diploma programmes across engineering streams for students seeking practical, skill-based education.',
    degrees: [
      'Diploma in Mechanical Engineering',
      'Diploma in Civil Engineering',
      'Diploma in Electrical Engineering',
      'Diploma in Computer Engineering',
      'Diploma in Electronics',
      'Diploma in Automobile Engineering',
    ],
    admissionNote:
      'Ideal for students seeking hands-on workshop training and potential lateral-entry options later.',
    durationNote: 'Typically 3 years (varies by state technical education board).',
    verificationNote:
      'Verify official board affiliation, workshop facilities, and lateral-entry eligibility before applying.',
    icon: 'bx-cog',
    accentGradient: 'from-[#1b5e5a] via-[#159B83] to-[#20AE91]',
    image: polytechnicImg,
  },
  {
    id: 'mbbs-abroad',
    title: 'MBBS Abroad',
    studyType: 'STUDY ABROAD',
    scope: 'abroad',
    specializationsCount: 4,
    summary:
      'Guidance for students considering MBBS study options in Georgia, Russia, and Europe.',
    degrees: [
      'MBBS in Georgia',
      'MBBS in Russia',
      'MBBS in European Universities',
      'Medical programmes abroad',
    ],
    admissionNote:
      'Includes orientation on application documentation, budget planning, and medical licensing pathway questions.',
    durationNote: 'Typically 5 to 6 years depending on destination country and university.',
    verificationNote:
      'Always verify university recognition, medium of instruction, visa rules, and licensing requirements with official authorities.',
    icon: 'bx-world',
    accentGradient: 'from-[#102A36] via-[#264653] to-[#102A36]',
    image: mbbsAbroadImg,
  },
  {
    id: 'overseas-education-masters',
    title: "Overseas Education & Master's",
    studyType: 'STUDY ABROAD',
    scope: 'abroad',
    specializationsCount: 5,
    summary:
      "Master's programmes and general overseas education guidance for UK, Canada, Australia, and Europe.",
    degrees: [
      "1-Year Master's in UK",
      "Master's in Canada",
      "Master's in Australia",
      "Master's in Europe",
      'Undergraduate programme options',
    ],
    admissionNote:
      'Covers general course comparison, document checklists, finance planning, and pre-departure orientation.',
    durationNote: 'Typically 1 to 2 years for Master’s programmes (varies by country).',
    verificationNote:
      'Admissions, scholarships, and visas are decided strictly by the respective universities and immigration authorities.',
    icon: 'bx-plane-alt',
    accentGradient: 'from-[#102A36] via-[#159B83] to-[#102A36]',
    image: overseasImg,
  },
];

export const PLATFORMS: PlatformItem[] = [
  {
    id: 'edu',
    name: 'Skilldem Edu',
    role: 'Education Consultancy & Student Guidance',
    description:
      'One-on-one domestic education consultancy helping students and parents explore suitable courses, colleges, and admission pathways across India.',
    icon: 'bx-buildings',
    badge: 'Primary Portal',
    ctaLabel: 'Explore Platform',
  },
  {
    id: 'learning',
    name: 'Skilldem Learning',
    role: 'Educational Learning Platform',
    description:
      'Structured learning support designed to strengthen foundational knowledge, academic readiness, and practical understanding for students.',
    icon: 'bx-book-open',
    badge: 'Learning Hub',
    ctaLabel: 'Explore Platform',
  },
  {
    id: 'onlineStudy',
    name: 'Skill Dem Online Study',
    role: 'Online Study & Educational Resources',
    description:
      'Accessible online study guidance and educational resources curated to support students throughout their academic decision journey.',
    icon: 'bx-laptop',
    badge: 'Digital Resources',
    ctaLabel: 'Explore Platform',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'academic-courses',
    title: 'Academic Courses',
    description:
      'Comprehensive course selection and admission guidance across undergraduate, postgraduate, and professional degree programmes in India.',
    deliverables: [
      'Undergraduate & Postgraduate Degree Selection',
      'Course and Institution Information',
      'Course Curriculum & Syllabus Questions',
      'Published Fee Information Review',
      'Admission Requirement Questions',
      'Questions for Campus & Hostel Enquiries',
    ],
    detailNote:
      'Skill Dem provides counselling for students comparing academic degree programmes in India. Discussions can cover Medical, Healthcare, Engineering, Technology, Commerce, Management, and Humanities options, subject to each institution’s published requirements.',
    icon: 'bx-book-reader',
    enquiryPurpose: 'Course Selection Guidance',
  },
  {
    id: 'admission-guidance',
    title: 'Admission Guidance',
    description:
      'Personalised one-to-one discussions to help students compare course options and understand application steps.',
    deliverables: [
      'Personalised Academic Profile Discussion',
      'Course and College Options',
      'Guidance on Published Entry Requirements',
      'Application Form Preparation Support',
      'Review of Official Fee Information',
      'Questions to Ask About Admission Steps',
    ],
    detailNote:
      'We help students review their academic profile, explore course and college options, understand published entry requirements, and prepare application materials. Admission decisions, seat availability, fees, and eligibility are set by institutions; confirm current details directly with the relevant college.',
    icon: 'bx-user-check',
    enquiryPurpose: 'College Admission Enquiry',
  },
  {
    id: 'career-counseling',
    title: 'Career Counseling',
    description:
      'One-to-one education and career discussions to help students compare interests, streams, and course requirements.',
    deliverables: [
      'Aptitude & Personality Assessments',
      'Individual 1-on-1 Student Counselling',
      'In-Depth Parent Consultation Sessions',
      'Emerging Industry Opportunity Analysis',
      'Clarity on Stream Alternatives',
      'Confidence Building & Decision Roadmaps',
    ],
    detailNote:
      'Choosing a pathway can be difficult. Counselling sessions help students and families discuss interests, subject choices, course entry requirements, and available study options. Programme suitability and outcomes vary by student and institution.',
    icon: 'bx-compass',
    enquiryPurpose: 'Career Guidance',
  },
  {
    id: 'career-guidance',
    title: 'Career Guidance',
    description:
      'Strategic long-term career roadmapping, industry alignment, and post-graduation employability consulting.',
    deliverables: [
      'Long-Term Professional Roadmapping',
      'Industry Trends & Skill Demand Analysis',
      'Questions About Published Placement Information',
      'Higher Studies & Specialisation Planning',
      'Global Licensing Exam Insights',
      'Study Pathway Discussions',
    ],
    detailNote:
      'Career guidance at Skill Dem helps students discuss longer-term study choices, specialisations, and domestic or further education pathways. Conversations are intended to support informed decisions; outcomes depend on the student and institution.',
    icon: 'bx-briefcase-alt-2',
    enquiryPurpose: 'Career Guidance',
  },
  {
    id: 'educational-exhibitions',
    title: 'Conducting Educational Exhibitions',
    description:
      'Interactive district-level educational fairs and campus presentations hosted across major towns in Kerala.',
    deliverables: [
      'District-Level Academic Showcases',
      'Seminars on Post-Plus Two Opportunities',
      'Live Q&A Sessions with Educationists',
      'Course Information and Brochures',
      'Admission Guidance Discussions',
      'Student and Family Outreach',
    ],
    detailNote:
      'Skill Dem conducts educational exhibitions and related activities for students and families. Events may include educational seminars, career discussions, course information, and conversations with education counsellors, depending on the event.',
    icon: 'bx-slideshow',
    enquiryPurpose: 'Other',
  },
  {
    id: 'educational-expo',
    title: 'Conducting Educational Expo',
    description:
      'Educational expos bringing together course information, guidance discussions, and students and families.',
    deliverables: [
      'Conversations with Education Representatives',
      'Course Information in One Place',
      'Admission Guidance Discussions',
      'Questions About Fees and Scholarships',
      'Comparative Course Information',
      'Student and Parent Participation',
    ],
    detailNote:
      'Skill Dem’s educational expos provide opportunities to learn about course categories, compare available information, and discuss admission questions with counsellors and participating representatives. Any admission, scholarship, fee, or availability decision remains subject to the relevant institution.',
    icon: 'bx-calendar-event',
    enquiryPurpose: 'Other',
  },
  {
    id: 'consultants-supporting',
    title: 'Consultants Supporting',
    description:
      'Consultancy support for questions about courses, applications, and domestic study pathways.',
    deliverables: [
      'Personal Admission Guidance Discussions',
      'Phone and WhatsApp Enquiry Support',
      'Questions About Institutional Recognition',
      'Budget-Aware Planning Discussions',
      'Document Checklist Support',
      'Application-Step Questions',
    ],
    detailNote:
      'Skill Dem’s consultants help students and families discuss course options, application steps, published requirements, and practical questions about domestic study. Institution-specific approvals, fees, eligibility, and availability should be confirmed with the relevant institution.',
    icon: 'bx-headphone',
    enquiryPurpose: 'Admission Process Support',
  },
  {
    id: 'consulting-courses',
    title: 'Consulting Courses',
    description:
      'Detailed comparative analysis of modern curriculum, campus affiliations, faculty credentials, and practical clinical training.',
    deliverables: [
      'Course and College Comparisons',
      'Questions About Clinical or Practical Learning',
      'Questions About Facilities and Infrastructure',
      'Review of Published Faculty & Recognition Info',
      'Curriculum and Practical Exposure Questions',
      'Budget-Aware Fee Discussions',
    ],
    detailNote:
      'Choosing between similar courses or colleges can be difficult. Our course consulting service helps students compare available course information, requirements, fees, location, and practical questions so they can make a decision that fits their circumstances.',
    icon: 'bx-columns',
    enquiryPurpose: 'Course Selection Guidance',
  },
  {
    id: 'international-educational-service',
    title: 'International Educational Service',
    description:
      'Guidance for overseas education pathways, including MBBS abroad and postgraduate study options.',
    deliverables: [
      'Questions About Institutional Recognition',
      '1-Year Masters in the UK, Canada & Europe',
      'Visa and Application Information Guidance',
      'Education Finance Documentation Guidance',
      'Pre-Departure Planning Discussions',
      'Medical Licensing Pathway Questions',
    ],
    detailNote:
      'Skill Dem provides guidance for students considering MBBS abroad and postgraduate study in destinations such as the UK, Canada, Australia, and Europe. Support may include course discussions, application documentation, and general pre-departure guidance; institutions and authorities decide eligibility, visas, and admissions.',
    icon: 'bx-globe',
    enquiryPurpose: 'Other',
  },
  {
    id: 'scholarship-assistance',
    title: 'Scholarship Assistance',
    description:
      'Guidance on finding and applying for scholarships, grants, and education finance options where available.',
    deliverables: [
      'Scholarship Information Review',
      'Questions About Tuition Concessions',
      'Category-Based Scholarship Information',
      'Education Loan Documentation Guidance',
      'Financial Aid Application Preparation',
      'Budget-Aware Course Discussions',
    ],
    detailNote:
      'Skill Dem helps students review scholarship and education finance information and prepare relevant enquiries or documents. Eligibility, awards, concessions, and deadlines are decided by the institution or funding body and are not guaranteed.',
    icon: 'bx-wallet',
    enquiryPurpose: 'Admission Process Support',
  },
  {
    id: 'support-and-assistance',
    title: 'Support And Assistance',
    description:
      'Practical guidance for documentation, travel planning, and settling into a domestic or overseas study pathway.',
    deliverables: [
      'Campus and Hostel Enquiry Checklists',
      'Migration and Eligibility Information',
      'Parent Communication Support',
      'Travel and Onboarding Planning',
      'Questions for Institutional Liaison',
      'Student Settling-In Discussions',
    ],
    detailNote:
      'Support and assistance may include document checklists, travel or pre-departure planning, and parent communication guidance throughout the transition into college life.',
    icon: 'bx-support',
    enquiryPurpose: 'Admission Process Support',
  },
  {
    id: 'training-programmes',
    title: 'Training Programmes',
    description:
      'Skill development workshops, interview preparation, spoken English enhancement, and entrance readiness camps.',
    deliverables: [
      'College Interview & Viva Preparation',
      'Personality Development & Grooming Workshops',
      'English Communication & Soft Skills Training',
      'Pre-Medical & Pre-Engineering Orientation',
      'Admission Readiness Discussions',
      'Career Transition Workshops for Plus Two Graduates',
    ],
    detailNote:
      'To empower students for competitive college admissions and interviews, Skill Dem offers readiness workshops covering personality development, interview confidence, English communication fluency, and foundation orientation for Plus Two graduates transitioning to professional colleges.',
    icon: 'bx-award',
    enquiryPurpose: 'Career Guidance',
  },
];

/**
 * General educational information only.
 * Specific college affiliations, seat availability, approvals, accreditation, and
 * statutory eligibility rules vary by institution and regulatory authority and must
 * be verified directly during consultation.
 */
export const COURSES: CourseItem[] = [
  {
    id: 'mbbs',
    name: 'Bachelor of Medicine and Bachelor of Surgery',
    shortName: 'MBBS',
    category: 'Medical & Dental',
    summary: 'Foundational undergraduate medical degree leading toward clinical practice and medical specialisation.',
    description:
      'MBBS is the primary undergraduate medical degree in India covering pre-clinical, para-clinical, and clinical disciplines along with rotating internship training. Always verify current regulatory eligibility, entrance requirements, and institution recognition directly with official authorities.',
    duration: 'Typically 4.5 years academic study + 1 year compulsory rotating internship',
    eligibilityNote:
      'General eligibility and entrance exam rules are governed by the relevant national/state medical authorities and participating institutions. Verify official criteria before applying.',
    careerOpportunities: [
      'Clinical medical practice (after required registration)',
      'Postgraduate medical specialisation (MD/MS)',
      'Hospital and healthcare administration',
      'Public health and medical research',
    ],
    icon: 'bx-heart',
  },
  {
    id: 'bds',
    name: 'Bachelor of Dental Surgery',
    shortName: 'BDS',
    category: 'Medical & Dental',
    summary: 'Undergraduate degree focused on oral health, preventive dentistry, and dental care.',
    description:
      'BDS equips students with foundational knowledge in dental sciences, diagnostics, and patient care. Students interested in oral healthcare can explore recognised pathways and official admission guidelines during consultation.',
    duration: 'Typically 4 years academic study + 1 year compulsory rotating internship',
    eligibilityNote:
      'Subject to official regulatory norms and entrance examination requirements in effect for the admission year. Confirm directly with official notifications.',
    careerOpportunities: [
      'Dental clinic practice (after required registration)',
      'Postgraduate dental studies (MDS)',
      'Hospital dental departments',
      'Academic and public oral health roles',
    ],
    icon: 'bx-smile',
  },
  {
    id: 'bpt',
    name: 'Bachelor of Physiotherapy',
    shortName: 'BPT',
    category: 'Rehabilitation',
    summary: 'Degree programme in physical rehabilitation, movement science, and therapeutic care.',
    description:
      'BPT prepares students to support recovery from injury, surgery, and chronic musculoskeletal or neurological conditions through physical therapy and movement-based interventions.',
    duration: 'Typically 4 years academic study + 6 months internship (varies by university)',
    eligibilityNote:
      'Academic prerequisites and admission processes vary by university and state. Confirm specific institution guidelines before applying.',
    careerOpportunities: [
      'Hospital and rehabilitation centres',
      'Sports and fitness rehabilitation',
      'Independent physiotherapy practice',
      'Postgraduate specialisation (MPT)',
    ],
    icon: 'bx-run',
  },
  {
    id: 'bot',
    name: 'Bachelor of Occupational Therapy',
    shortName: 'BOT',
    category: 'Rehabilitation',
    summary: 'Rehabilitation degree helping individuals regain independence in everyday activities.',
    description:
      'BOT trains students to work across developmental, physical, and mental health contexts, enabling patients to perform meaningful daily tasks and improve quality of life.',
    duration: 'Typically 4 years academic study + 6 months internship (varies by university)',
    eligibilityNote:
      'Specific eligibility criteria and selection procedures depend on the offering university and applicable regulations.',
    careerOpportunities: [
      'Rehabilitation and multi-specialty hospitals',
      'Paediatric and developmental care centres',
      'Community and geriatric care',
      'Higher studies in Occupational Therapy (MOT)',
    ],
    icon: 'bx-hand',
  },
  {
    id: 'bsc-nursing',
    name: 'Bachelor of Science in Nursing',
    shortName: 'BSc Nursing',
    category: 'Nursing & Public Health',
    summary: 'Comprehensive undergraduate nursing degree focused on patient care and clinical support.',
    description:
      'BSc Nursing combines theoretical foundations with supervised clinical exposure across medical, surgical, maternal, child, and community health settings.',
    duration: 'Typically 4 years (varies by institution guidelines)',
    eligibilityNote:
      'Admission criteria, entrance requirements, and registration norms are defined by official nursing councils and respective institutions.',
    careerOpportunities: [
      'Hospital and clinical nursing',
      'Community health and outreach programmes',
      'Nursing education and academic roles',
      'Postgraduate nursing (MSc Nursing)',
    ],
    icon: 'bx-plus-medical',
  },
  {
    id: 'emergency-medicine',
    name: 'Emergency Medicine & Trauma Care',
    shortName: 'Emergency Medicine',
    category: 'Allied Health',
    summary: 'Focused study area covering acute care, triage, and urgent medical response support.',
    description:
      'Emergency Medicine and related allied health programmes introduce students to rapid assessment, stabilisation support, and critical-care workflows in emergency departments and pre-hospital settings.',
    duration: 'Varies by programme level (degree/diploma) and university',
    eligibilityNote:
      'Because programme titles and levels differ across institutions, confirm exact duration, eligibility, and recognition directly with the institution.',
    careerOpportunities: [
      'Emergency and trauma care departments',
      'Acute care support teams',
      'Pre-hospital emergency response systems',
      'Further clinical and healthcare management study',
    ],
    icon: 'bx-first-aid',
  },
  {
    id: 'optometry',
    name: 'Bachelor of Optometry',
    shortName: 'Optometry',
    category: 'Allied Health',
    summary: 'Allied health discipline centred on eye care, vision testing, and optical science.',
    description:
      'Optometry programmes cover ocular anatomy, refraction, contact lenses, and primary vision care, preparing graduates to collaborate with ophthalmologists and eye care clinics.',
    duration: 'Typically 3 to 4 years including clinical training (varies by institution)',
    eligibilityNote:
      'Programme structure and admission requirements differ by university. Verify details directly with the admitting institution.',
    careerOpportunities: [
      'Eye hospitals and ophthalmology clinics',
      'Optical retail and vision care centres',
      'Community eye health initiatives',
      'Postgraduate optometry and vision research',
    ],
    icon: 'bx-show',
  },
  {
    id: 'public-health',
    name: 'Public Health',
    shortName: 'Public Health',
    category: 'Nursing & Public Health',
    summary: 'Interdisciplinary field addressing community wellness, epidemiology, and health policy.',
    description:
      'Public Health programmes focus on preventing disease, strengthening health systems, analysing community health data, and planning awareness programmes.',
    duration: 'Varies by undergraduate or postgraduate pathway and university',
    eligibilityNote:
      'Verify programme level, prerequisite background, and institution guidelines before submitting applications.',
    careerOpportunities: [
      'Non-profit and community health organisations',
      'Public health research and programme coordination',
      'Health awareness and policy support roles',
      'Postgraduate public health (MPH) pathways',
    ],
    icon: 'bx-globe',
  },
  {
    id: 'dialysis-technology',
    name: 'Dialysis Technology',
    shortName: 'Dialysis Technology',
    category: 'Allied Health',
    summary: 'Technical allied health field supporting renal care and dialysis procedures.',
    description:
      'Dialysis Technology programmes train students on safe operation of dialysis equipment, patient monitoring support, and infection-control protocols under medical supervision.',
    duration: 'Varies by degree or diploma track and institution',
    eligibilityNote:
      'Eligibility and programme format vary by institution; confirm official criteria and recognition before enrolling.',
    careerOpportunities: [
      'Hospital nephrology and dialysis units',
      'Dedicated renal care centres',
      'Medical equipment support roles',
      'Further allied health qualifications',
    ],
    icon: 'bx-pulse',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    title: 'Student-Focused Guidance',
    description: 'Every conversation begins with the student’s individual interests, strengths, and comfort level.',
    icon: 'bx-user-check',
  },
  {
    title: 'Personalized Counselling',
    description: 'Dedicated sessions that welcome both students and parents so decisions feel informed and shared.',
    icon: 'bx-message-square-detail',
  },
  {
    title: 'Course Selection Assistance',
    description: 'Clear comparisons across healthcare, medical, rehabilitation, and allied educational options.',
    icon: 'bx-layer',
  },
  {
    title: 'College Selection Support',
    description: 'Structured guidance to evaluate domestic college environments, pathways, and practical fit.',
    icon: 'bx-building-house',
  },
  {
    title: 'Admission Guidance',
    description: 'Practical orientation through timelines, documents, and official application steps.',
    icon: 'bx-file-find',
  },
  {
    title: 'Transparent Communication',
    description: 'Straightforward information without fabricated promises, hidden terms, or inflated claims.',
    icon: 'bx-shield-quarter',
  },
  {
    title: 'Career-Focused Approach',
    description: 'Looking beyond admission day to help students see how their course aligns with future roles.',
    icon: 'bx-briefcase-alt-2',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Submit Your Enquiry',
    description: 'Share your basic contact details, preferred course area, and consultation purpose through our quick enquiry form.',
    icon: 'bx-edit',
  },
  {
    number: '02',
    title: 'Discuss Your Requirements',
    description: 'Our team connects with you to understand the student’s academic background, interests, and family priorities.',
    icon: 'bx-phone-call',
  },
  {
    number: '03',
    title: 'Receive Expert Guidance',
    description: 'Explore suitable courses and college pathways based on verified, transparent educational information.',
    icon: 'bx-bulb',
  },
  {
    number: '04',
    title: 'Begin Your Admission Journey',
    description: 'Move forward confidently with organised support throughout the relevant admission process.',
    icon: 'bx-door-open',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'services',
    question: 'What services does Skill Dem provide?',
    answer:
      'Skill Dem provides domestic education consultancy services in India, including education counselling, course selection guidance, college admission assistance, career guidance, healthcare education guidance, and admission process support.',
  },
  {
    id: 'select-course',
    question: 'How can I select the right course?',
    answer:
      'Choosing a course starts with understanding your academic background, subjects of interest, long-term career goals, and programme requirements. During a consultation, Skill Dem helps you compare relevant course options clearly before you decide.',
  },
  {
    id: 'college-selection',
    question: 'Can Skill Dem help with college selection?',
    answer:
      'Yes. We assist students and parents in exploring suitable domestic college options and understanding how to verify official approvals, course offerings, and admission processes before making an application.',
  },
  {
    id: 'how-to-enquire',
    question: 'How can I enquire about admission?',
    answer:
      'You can submit the Quick Enquiry Form directly on this website. After submitting, you will receive a unique enquiry reference ID confirming that our team has received your request.',
  },
  {
    id: 'details-required',
    question: 'What details are required for consultation?',
    answer:
      'To start an enquiry, you only need your full name, email address, Indian mobile number, and the purpose of your enquiry. Sharing your course interest or a short note helps our team prepare for a more useful conversation.',
  },
  {
    id: 'parents-contact',
    question: 'Can parents contact Skill Dem?',
    answer:
      'Yes. Parents and guardians are warmly encouraged to reach out and participate in consultation discussions so the entire family feels informed and confident.',
  },
  {
    id: 'after-enquiry',
    question: 'How will the team respond after an enquiry?',
    answer:
      'Once your enquiry is saved in our system with a unique reference ID, our team reviews your selected purpose and contacts you using the email or mobile number you provided.',
  },
];
