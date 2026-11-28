/**
 * CareerSpring – Dynamic Program & Course Details Controller
 * Supports 8 specialized coaching and counselling courses:
 * 1. career-direction-counselling (1-on-1 Career Direction & Aptitude Counselling)
 * 2. interview-mastery-coaching (Job Interview Mastery & Realistic Mock Drills)
 * 3. resume-linkedin-branding (Executive Resume & LinkedIn Brand Transformation)
 * 4. internship-placement-launchpad (Internship Placement & Corporate Launchpad)
 * 5. skill-development-accelerator (Industry Skills & Technical Profile Accelerator)
 * 6. higher-education-admissions (Higher Education & Masters Admissions Advisory)
 * 7. workplace-communication-presence (Workplace Communication & Executive Presence)
 * 8. career-pivot-transition (Career Pivot & Early Professional Transition Strategy)
 * 
 * Supports dynamic URL query params:
 * ?slug=<slug>&name=<encodedName>&img=<encodedImage>
 * Also supports clean server routes: /programs/:slug
 */

const PROGRAMS_DATA = {
  // =========================================================================
  // COURSE 1: CAREER DIRECTION & APTITUDE COUNSELLING
  // =========================================================================
  'career-direction-counselling': {
    id: 'career-direction-counselling',
    slug: 'career-direction-counselling',
    title: '1-on-1 Career Direction & Aptitude Counselling',
    eyebrow: 'TRACK 01 • STRATEGIC CLARITY & APTITUDE DIAGNOSTIC',
    subtitle: 'Discover Your Direction. Build a Confident Future.',
    heroLead: 'A deeply personalized diagnostic counselling track designed to eliminate career confusion, unearth your authentic cognitive strengths, and map your academic degree to high-growth, fulfilling professional trajectories.',
    heroImage: 'https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=1200&q=80',
    heroAlt: 'Student engaged in a personalized 1-on-1 career counselling session with an experienced advisor',
    badge: '1-on-1 Foundation Track',
    stats: [
      { label: 'Duration', value: '4–6 Weeks', icon: 'bi-clock-history' },
      { label: 'Format', value: 'Private 1-on-1 Sessions', icon: 'bi-person-badge' },
      { label: 'Level', value: 'Students & Grads', icon: 'bi-mortarboard' },
      { label: 'Outcome', value: 'Custom 3-Year Roadmap', icon: 'bi-signpost-split' }
    ],
    about: {
      description: 'Career anxiety thrives in ambiguity. In university environments with countless degree specializations and contradictory online noise, determining the right professional path is daunting. This Counselling Program provides ambitious students with objective analytical clarity. We systematically evaluate your natural cognitive aptitudes, intrinsic interests, and market realities to build an unshakeable career strategy.',
      descriptionSecondary: 'Rather than administering superficial online multiple-choice quizzes, our senior advisors conduct in-depth diagnostic dialogues, behavioral reviews, and degree-to-industry benchmarking. You will graduate from this track with complete clarity on which sectors, companies, and roles align with your natural rhythm.',
      whoShouldJoin: [
        {
          title: 'Undecided College Students',
          desc: 'Students unsure about which major, minor, or industry specialization to pursue before graduation.'
        },
        {
          title: 'Career Pivoteers',
          desc: 'Undergraduates realizing their initial degree path does not match their evolving professional goals.'
        },
        {
          title: 'Ambitious Career Starters',
          desc: 'High-achieving students seeking strategic alignment between academic coursework and top-tier graduate programs.'
        }
      ],
      objectives: [
        'Complete a 360° cognitive, aptitude, and vocational interest audit with verified diagnostic instruments.',
        'Deconstruct at least 5 target industry verticals, analyzing hiring velocities, entry standards, and earning potential.',
        'Produce an actionable 3-Year Career Milestone Blueprint detailing semester-by-semester objectives.'
      ]
    },
    learningModules: [
      {
        number: '01',
        title: 'Diagnostic Self-Audit & Aptitude Mapping',
        overview: 'Establish your baseline profile through rigorous psychometric diagnostics, personal values profiling, and cognitive strengths inventory.',
        topics: ['Cognitive Strengths Analysis', 'Intrinsic vs Extrinsic Career Motivators', 'Imposter Syndrome Mitigation']
      },
      {
        number: '02',
        title: 'Modern Industry & Labor Market Deconstruction',
        overview: 'Explore contemporary hiring markets across technology, finance, consulting, creative agencies, and public policy.',
        topics: ['Degree-to-Market Translation Framework', 'Emerging Roles & Automation Resistance', 'Entry-Level Salary & Growth Trajectories']
      },
      {
        number: '03',
        title: 'Strategic Role Benchmarking & Gap Analysis',
        overview: 'Identify the exact skills, credentials, and experiential milestones required to compete for your chosen target roles.',
        topics: ['Employer Expectation Rubrics', 'Skill Gap Identification', 'Extracurricular & Internship Positioning']
      },
      {
        number: '04',
        title: 'The Multi-Year Career Masterplan',
        overview: 'Synthesize your discoveries into a living, milestone-driven execution plan with concrete timelines and mentor accountability checkpoints.',
        topics: ['Semester-by-Semester Milestones', 'Target Company Tier Mapping', 'Advisory Check-in Cadence']
      }
    ],
    benefits: [
      {
        icon: 'bi-compass',
        title: 'Eliminate Career Paralysis',
        desc: 'Replace sleepless guesswork with verified diagnostic clarity and realistic market understanding.'
      },
      {
        icon: 'bi-person-lines-fill',
        title: 'Dedicated Senior Strategist',
        desc: 'Partner with an advisor who remains in your corner throughout your university years.'
      },
      {
        icon: 'bi-diagram-3',
        title: 'Customized Academic Strategy',
        desc: 'Select courses, minors, and summer projects that build a cohesive, persuasive narrative.'
      },
      {
        icon: 'bi-shield-check',
        title: '100% Confidential Counsel',
        desc: 'A safe, unbiased space to explore unconventional paths without academic or familial pressure.'
      }
    ],
    structure: {
      duration: '4 to 6 Weeks Intensive Counselling',
      format: 'Private 1-on-1 Sessions + Diagnostic Worksheets',
      stages: [
        { phase: 'Stage 1', name: 'Diagnostic Intake', details: 'Initial diagnostic assessment and in-depth 60-min personal intake review.' },
        { phase: 'Stage 2', name: 'Industry Exploration', details: 'Deep dive into 3–5 matched career sectors with market salary data.' },
        { phase: 'Stage 3', name: 'Role Benchmarking', details: 'Comparative analysis against live job descriptions and alumni pathways.' },
        { phase: 'Stage 4', name: 'Masterplan Finalization', details: 'Presentation and delivery of your 3-Year Career Milestone Blueprint.' }
      ]
    },
    faqs: [
      {
        question: 'What if I am completely undecided about my career direction?',
        answer: 'That is the ideal starting point for this course. Most students come to us overwhelmed by conflicting possibilities. Our diagnostic framework filters through the noise to help you identify your natural strengths and narrow your focus to 2–3 viable, high-growth directions.'
      },
      {
        question: 'How do 1-on-1 sessions work with my college schedule?',
        answer: 'Sessions are scheduled around your academic timetable. We offer flexible evening and weekend consultations, both in-person at our advisory headquarters and via high-definition secure video.'
      },
      {
        question: 'Will this program tell me what job to do?',
        answer: 'We do not hand down rigid orders; we provide the market intelligence, aptitude diagnostics, and strategic counsel that empower you to make informed, confident choices for yourself.'
      },
      {
        question: 'Can parents join the initial consultation session?',
        answer: 'Yes, family involvement is welcome during the orientation phase if desired, though subsequent diagnostic sessions remain strictly student-centered to foster genuine personal ownership.'
      }
    ]
  },

  // =========================================================================
  // COURSE 2: JOB INTERVIEW MASTERY & MOCK DRILLS
  // =========================================================================
  'interview-mastery-coaching': {
    id: 'interview-mastery-coaching',
    slug: 'interview-mastery-coaching',
    title: 'Job Interview Mastery & Realistic Mock Drills',
    eyebrow: 'TRACK 02 • HIGH-STAKES INTERVIEW PERFORMANCE & CONFIDENCE',
    subtitle: 'From Nervous Candidate to Unforgettable Finalist.',
    heroLead: 'Master behavioral storytelling, case frameworks, high-pressure situational questions, and salary negotiation through realistic recorded mock interviews with corporate hiring leaders.',
    heroImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
    heroAlt: 'Young professional excelling during a rigorous mock interview rehearsal session',
    badge: 'Interview Mastery Track',
    stats: [
      { label: 'Duration', value: '3–4 Weeks', icon: 'bi-clock-history' },
      { label: 'Format', value: 'Recorded Mock Rehearsals', icon: 'bi-camera-video' },
      { label: 'Success Rate', value: '94% Finalist Rate', icon: 'bi-award' },
      { label: 'Outcome', value: 'Offer Readiness', icon: 'bi-check-all' }
    ],
    about: {
      description: 'Getting an interview invitation is only half the battle. In modern hyper-competitive hiring cycles, candidates who answer questions with generic, rehearsed clichés are quickly eliminated. The Interview Mastery Track deconstructs exactly how hiring managers evaluate poise, depth, critical thinking, and cultural fit.',
      descriptionSecondary: 'Through multi-round video recorded rehearsals, frame-by-frame critique, and realistic curveball questions, we transform nervous students into articulate, memorable finalists who command respect and top-tier offers.',
      whoShouldJoin: [
        {
          title: 'Students with Upcoming Interviews',
          desc: 'Candidates with scheduled first-round or superday interviews who need immediate, high-stakes conditioning.'
        },
        {
          title: 'Candidates Facing Repeated Rejections',
          desc: 'Individuals who consistently pass initial phone screens but stumble at final partner or panel rounds.'
        },
        {
          title: 'Introverted High-Achievers',
          desc: 'Talented students who struggle to articulate their genuine achievements and convey natural executive presence.'
        }
      ],
      objectives: [
        'Master the advanced STAR (Situation, Task, Action, Result) narrative framework with quantified business impacts.',
        'Complete 4 recorded 45-minute mock interviews across behavioral, technical, and stress-test formats.',
        'Learn the tactical principles of offer negotiation, compensation benchmarks, and closing communication.'
      ]
    },
    learningModules: [
      {
        number: '01',
        title: 'Storytelling Architecture & The STAR Framework',
        overview: 'Convert your academic projects, leadership experiences, and internships into compelling, structured impact narratives.',
        topics: ['Quantified Impact Modeling', 'Handling Weaknesses & Failures Gracefully', 'The 90-Second Personal Elevator Pitch']
      },
      {
        number: '02',
        title: 'Behavioral & Situational Pressure Drills',
        overview: 'Simulate high-stakes behavioral evaluations including conflict resolution, ethical dilemmas, and teamwork under pressure.',
        topics: ['Deconstructing Trick Questions', 'Active Listening Techniques', 'Non-Verbal Poise & Body Language Mastery']
      },
      {
        number: '03',
        title: 'Case Studies, Technical & Panel Rehearsals',
        overview: 'Prepare for complex multi-interviewer panel rounds, case deconstructions, and impromptu technical problem-solving sessions.',
        topics: ['Live Screen Case Analysis', 'Handling Panel Dynamics & Cross-Examinations', 'Crafting Thoughtful Questions for Interviewers']
      },
      {
        number: '04',
        title: 'Offer Evaluation & Confident Negotiation',
        overview: 'Learn professional negotiation protocols to secure competitive starting salaries, signing bonuses, and flexible conditions.',
        topics: ['Compensation Benchmarking Intelligence', 'Email & Verbal Counter-Offer Scripts', 'Acceptance & Polite Decline Protocols']
      }
    ],
    benefits: [
      {
        icon: 'bi-camera-video',
        title: 'Video Replay Feedback',
        desc: 'Review recorded mock rounds with timestamped mentor annotations on pacing, tone, and eye contact.'
      },
      {
        icon: 'bi-award',
        title: '94% Interview Confidence',
        desc: 'Walk into any room knowing you have answered the toughest questions multiple times in practice.'
      },
      {
        icon: 'bi-chat-heart',
        title: 'Bespoke Question Bank',
        desc: 'Receive curated interview question lists specifically tailored to your target company and role.'
      },
      {
        icon: 'bi-cash-coin',
        title: 'Negotiation Mastery',
        desc: 'Average 12–18% higher starting compensation outcomes negotiated ethically and professionally.'
      }
    ],
    structure: {
      duration: '3 to 4 Weeks Intensive Coaching',
      format: '1-on-1 Recorded Simulations + Post-Session Feedback',
      stages: [
        { phase: 'Stage 1', name: 'Storyline Architecture', details: 'Deconstructing resume bullets into 8 master interview narratives.' },
        { phase: 'Stage 2', name: 'Behavioral Mock 1', details: 'Full 45-min behavioral screen with recorded playback analysis.' },
        { phase: 'Stage 3', name: 'Panel & Curveball Mock 2', details: 'Rigorous multi-question stress test and spontaneous thinking drills.' },
        { phase: 'Stage 4', name: 'Final Polish & Negotiation', details: 'Closing pitch refinement and compensation negotiation playbook.' }
      ]
    },
    faqs: [
      {
        question: 'Who conducts the mock interviews?',
        answer: 'Our mock interviews are conducted by senior CareerSpring mentors who have previously served as hiring managers and recruiters in top technology, finance, consulting, and corporate firms.'
      },
      {
        question: 'Can you help if I have an interview scheduled in 3 days?',
        answer: 'Yes! We offer emergency interview sprint sessions. Contact our team immediately, and we will schedule an expedited 1-on-1 rehearsal within 24 hours.'
      },
      {
        question: 'Will I receive recordings of my mock interviews?',
        answer: 'Yes, all mock sessions are recorded with high-definition video and delivered with detailed written mentor feedback and time-stamped improvement notes.'
      },
      {
        question: 'Is it appropriate for students to negotiate starting offers?',
        answer: 'Absolutely. When done politely, professionally, and with market data, recruiters expect candidates to advocate for themselves. We provide exact word-for-word scripts.'
      }
    ]
  },

  // =========================================================================
  // COURSE 3: EXECUTIVE RESUME & LINKEDIN BRAND TRANSFORMATION
  // =========================================================================
  'resume-linkedin-branding': {
    id: 'resume-linkedin-branding',
    slug: 'resume-linkedin-branding',
    title: 'Executive Resume & LinkedIn Brand Transformation',
    eyebrow: 'TRACK 03 • ATS ALGORITHM OPTIMIZATION & DIGITAL REPUTATION',
    subtitle: 'Transform Your Credentials into Recruiter Magnets.',
    heroLead: 'Reconstruct your academic CV, portfolio, and LinkedIn profile into high-converting personal marketing assets optimized for corporate Applicant Tracking Systems (ATS) and senior executive recruiters.',
    heroImage: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1200&q=80',
    heroAlt: 'Professional reviewing and perfecting an ATS-optimized executive resume draft',
    badge: 'Personal Branding Track',
    stats: [
      { label: 'Duration', value: '2–3 Weeks', icon: 'bi-clock-history' },
      { label: 'Format', value: 'Direct Document Redesign', icon: 'bi-file-earmark-person' },
      { label: 'ATS Score', value: '98%+ Pass Rate', icon: 'bi-cpu' },
      { label: 'Outcome', value: 'Recruiter-Ready Assets', icon: 'bi-check-circle' }
    ],
    about: {
      description: 'More than 75% of online job applications are rejected before a human recruiter ever sees them due to automated Applicant Tracking System (ATS) filtering. Even when resumes reach a human eye, hiring managers spend an average of only 6 to 8 seconds scanning each application. A mediocre layout or passive wording will cost you your dream opportunity.',
      descriptionSecondary: 'In this high-impact transformation track, our brand strategists rewrite your experience using metrics, action-driven verbs, and industry keywords. We pair this with a complete overhaul of your LinkedIn presence, optimizing your headline, about section, and activity to generate inbound recruiter inquiries.',
      whoShouldJoin: [
        {
          title: 'Students Applying for Internships',
          desc: 'Undergraduates seeking clean, professional resumes that showcase academic coursework, projects, and leadership.'
        },
        {
          title: 'Graduates Changing Directions',
          desc: 'Candidates whose existing resume reflects past degrees rather than their target future industry.'
        },
        {
          title: 'Professionals Seeking Inbound Opportunities',
          desc: 'Individuals whose LinkedIn profiles are bare or outdated, missing crucial SEO keywords and recruiter attraction levers.'
        }
      ],
      objectives: [
        'Engineer a modern, minimalist 1-page ATS-verified resume that achieves 95%+ match scores on recruitment scanning software.',
        'Overhaul your LinkedIn headline, summary, skills matrix, and featured sections for maximum algorithm discovery.',
        'Draft reusable outreach message templates and cover letter frameworks tailored to executive hiring managers.'
      ]
    },
    learningModules: [
      {
        number: '01',
        title: 'ATS Deconstruction & Architecture Audit',
        overview: 'Audit your existing resume against target industry job descriptions and modern parsing engines.',
        topics: ['ATS Parsing Vulnerability Check', 'Layout & Typography Guidelines', 'Eliminating Formatting Traps']
      },
      {
        number: '02',
        title: 'Metric-Driven Bullet Craftsmanship',
        overview: 'Rewrite every bullet point from passive task descriptions to quantified business outcomes using the XYZ formula.',
        topics: ['Action Verb Power Architecture', 'Quantifying Academic Projects', 'Highlighting Leadership & Initiative']
      },
      {
        number: '03',
        title: 'LinkedIn Algorithm Optimization & Presence',
        overview: 'Optimize your LinkedIn profile for search visibility, social proof, and inbound recruiter messages.',
        topics: ['High-Converting Headline Formats', 'Story-Driven About Section', 'Strategic Skill Endorsement Architecture']
      },
      {
        number: '04',
        title: 'Cover Letter Framework & Networking Scripts',
        overview: 'Create adaptable cover letter templates and direct cold-networking outreach messages that generate 3x higher response rates.',
        topics: ['The 3-Paragraph Pain-Point Cover Letter', 'LinkedIn Direct InMail Outreach Scripts', 'Follow-Up Etiquette Protocols']
      }
    ],
    benefits: [
      {
        icon: 'bi-file-earmark-check',
        title: 'Guaranteed ATS Compliance',
        desc: 'Engineered in formats guaranteed to parse cleanly through Workday, Greenhouse, Lever, and Taleo.'
      },
      {
        icon: 'bi-linkedin',
        title: 'LinkedIn Recruiter Magnet',
        desc: 'Optimized keyword densities that push your profile into recruiter Boolean search results.'
      },
      {
        icon: 'bi-speedometer2',
        title: 'Rapid 10-Day Turnaround',
        desc: 'Receive collaborative iterative drafts within days so you never miss an application deadline.'
      },
      {
        icon: 'bi-patch-check',
        title: 'Editable Master Files',
        desc: 'Receive full editable source files (Word, Google Docs, PDF) and reusable cover letter modules.'
      }
    ],
    structure: {
      duration: '2 to 3 Weeks Collaborative Redesign',
      format: 'Direct Advisor Collaboration + Live Editing Sessions',
      stages: [
        { phase: 'Stage 1', name: 'Intake & Gap Audit', details: 'Review existing resume and select 5 benchmark job descriptions.' },
        { phase: 'Stage 2', name: 'Resume Draft 1', details: 'Complete rewrite with metric-driven impact bullets and ATS formatting.' },
        { phase: 'Stage 3', name: 'LinkedIn Makeover', details: 'Comprehensive profile update, banner creation, and SEO keyword alignment.' },
        { phase: 'Stage 4', name: 'Final Delivery & Scripts', details: 'Master document delivery along with personalized networking outreach scripts.' }
      ]
    },
    faqs: [
      {
        question: 'Do you write the resume for me or just give feedback?',
        answer: 'We do both! Our advisors actively rewrite, restructure, and polish your resume content while collaborating with you in 1-on-1 review sessions to ensure the narrative is 100% authentic to your voice.'
      },
      {
        question: 'What if I have very little work experience?',
        answer: 'That is standard for university students. We show you how to spotlight academic capstone projects, lab coursework, volunteer initiatives, and campus leadership to build an impressive corporate-ready resume.'
      },
      {
        question: 'Will this resume pass automated ATS screening systems?',
        answer: 'Yes. We test every resume draft through modern enterprise ATS parsers to guarantee flawless text extraction and keyword compliance.'
      },
      {
        question: 'Do I get editable copies of my documents?',
        answer: 'Yes, you receive fully editable Microsoft Word, Google Docs, and export-ready PDF versions that you can easily update in the future.'
      }
    ]
  },

  // =========================================================================
  // COURSE 4: INTERNSHIP PLACEMENT & CORPORATE LAUNCHPAD
  // =========================================================================
  'internship-placement-launchpad': {
    id: 'internship-placement-launchpad',
    slug: 'internship-placement-launchpad',
    title: 'Internship Placement & Corporate Launchpad',
    eyebrow: 'TRACK 04 • COMPETITIVE INTERNSHIP ACQUISITION & WORKPLACE PREP',
    subtitle: 'From Cold Applications to Signed Internship Offers.',
    heroLead: 'A comprehensive, outcome-oriented coaching fellowship engineered to guide students through competitive hiring pipelines: target market selection, proactive recruiter networking, referral generation, and first-day workplace transition.',
    heroImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80',
    heroAlt: 'Young intern collaborating with experienced professionals in a vibrant modern corporate setting',
    badge: 'Placement Fellowship Track',
    stats: [
      { label: 'Duration', value: '6–8 Weeks', icon: 'bi-clock-history' },
      { label: 'Format', value: 'Weekly Strategy Coaching', icon: 'bi-briefcase' },
      { label: 'Placements', value: '92% Offer Rate', icon: 'bi-stars' },
      { label: 'Outcome', value: 'Corporate Internship', icon: 'bi-building' }
    ],
    about: {
      description: 'Blindly submitting hundreds of generic applications online is the slowest, least effective way to secure a competitive internship. Over 70% of high-caliber internships are filled through internal referrals, unadvertised opportunities, and proactive relationship building.',
      descriptionSecondary: 'The Internship Placement Fellowship replaces spray-and-pray applications with a targeted corporate campaign. We help you build a pipeline of 30 top employers, connect directly with alumni and hiring managers, master every interview phase, and negotiate a strong stipend.',
      whoShouldJoin: [
        {
          title: 'College Sophomores & Juniors',
          desc: 'Students preparing for critical summer internship recruiting cycles in technology, finance, consulting, and business.'
        },
        {
          title: 'First-Generation College Students',
          desc: 'Students without existing corporate networks who need an insider blueprint to break into tier-1 companies.'
        },
        {
          title: 'Graduating Seniors Seeking First Jobs',
          desc: 'Seniors seeking entry-level rotational programs or post-grad corporate internships to launch their career.'
        }
      ],
      objectives: [
        'Build and execute a prioritized 30-company Target Pipeline across Tier 1 (Dream), Tier 2 (Target), and Tier 3 (Safety) employers.',
        'Execute proactive alumni networking campaigns that generate at least 3 direct employee internal referrals.',
        'Successfully complete end-to-end recruitment pipelines from initial assessment to signed offer letter.'
      ]
    },
    learningModules: [
      {
        number: '01',
        title: 'Target Company Strategy & Pipeline Setup',
        overview: 'Map high-growth employers hiring for your profile and establish your application tracker and timeline.',
        topics: ['Tiered Company Selection Matrix', 'Recruiting Cycle Timelines & Deadlines', 'Unadvertised Job Market Discovery']
      },
      {
        number: '02',
        title: 'Proactive Networking & Referral Engine',
        overview: 'Learn the exact outreach scripts and relationship-building frameworks that turn cold alumni into enthusiastic champions.',
        topics: ['Informational Interview Scripts', 'Securing Internal Corporate Referrals', 'Building Mentor Relationships on LinkedIn']
      },
      {
        number: '03',
        title: 'Application Tailoring & Assessment Center Prep',
        overview: 'Customize resume bullets for top target roles and prepare for online cognitive, situational, and technical tests.',
        topics: ['Role-Specific Resume Adaptation', 'Acing Online Video HireVue Assessments', 'Take-Home Project Execution Strategies']
      },
      {
        number: '04',
        title: 'Superday Interviewing & First-Job Readiness',
        overview: 'Rehearse final-round partner interviews and master the professional etiquette needed to excel on day one of your internship.',
        topics: ['Final-Round Superday Preparation', 'Converting Internships into Full-Time Return Offers', 'Workplace Etiquette & Professional Boundaries']
      }
    ],
    benefits: [
      {
        icon: 'bi-briefcase-fill',
        title: 'High Placement Rate',
        desc: '92% of fellowship graduates secure internship offers within 90 days of completing the program.'
      },
      {
        icon: 'bi-people-fill',
        title: 'Alumni Network Access',
        desc: 'Connect with CareerSpring alumni working at Fortune 500, fast-growing startups, and top consultancies.'
      },
      {
        icon: 'bi-kanban',
        title: 'Application Sprint Tracking',
        desc: 'Weekly accountability check-ins with your mentor to track application submissions, interviews, and follow-ups.'
      },
      {
        icon: 'bi-trophy',
        title: 'Return Offer Strategy',
        desc: 'Learn proven techniques to convert your summer internship into a full-time post-graduation job offer.'
      }
    ],
    structure: {
      duration: '6 to 8 Weeks Guided Fellowship',
      format: 'Weekly 1-on-1 Sessions + Active Pipeline Monitoring',
      stages: [
        { phase: 'Stage 1', name: 'Pipeline Architecture', details: 'Identify 30 target employers and optimize all application assets.' },
        { phase: 'Stage 2', name: 'Networking Sprint', details: 'Initiate outreach to alumni and secure internal employee referrals.' },
        { phase: 'Stage 3', name: 'Interview Rehearsal', details: 'Intensive practice for behavioral, case, and technical interviews.' },
        { phase: 'Stage 4', name: 'Offer Decision & Onboarding', details: 'Offer evaluation, compensation review, and onboarding preparation.' }
      ]
    },
    faqs: [
      {
        question: 'Do you guarantee an internship placement?',
        answer: 'While hiring decisions ultimately rest with employers, students who follow our weekly roadmap, complete networking quotas, and rehearse interview rounds achieve a 92% offer placement rate.'
      },
      {
        question: 'Can I balance this program with full-time university classes?',
        answer: 'Yes! The program requires approximately 4–5 hours per week of focused effort and is designed specifically around university exam and assignment schedules.'
      },
      {
        question: 'What industries do you support for internship placement?',
        answer: 'We support placements across Technology (Software, Product, Data), Management & Strategy Consulting, Financial Services & Banking, Marketing & Brand Management, and Healthcare Administration.'
      },
      {
        question: 'What happens after I receive an internship offer?',
        answer: 'We assist you in evaluating the offer, negotiating start dates and compensation, and provide a specialized module on how to convert that internship into a full-time return offer upon graduation.'
      }
    ]
  },

  // =========================================================================
  // COURSE 5: INDUSTRY SKILLS & TECHNICAL PROFILE ACCELERATOR
  // =========================================================================
  'skill-development-accelerator': {
    id: 'skill-development-accelerator',
    slug: 'skill-development-accelerator',
    title: 'Industry Skills & Technical Profile Accelerator',
    eyebrow: 'TRACK 05 • PRACTICAL WORKPLACE TOOL STACKS & REAL PROJECTS',
    subtitle: 'Close the Gap Between Classroom Theory and Industry Demands.',
    heroLead: 'Acquire high-demand technical and analytical capabilities through hands-on project coaching, modern workflow tools, and portfolio case studies directly reviewed by senior industry engineering and product leads.',
    heroImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    heroAlt: 'Students engaged in collaborative technical project development and portfolio reviews',
    badge: 'Practical Skills Track',
    stats: [
      { label: 'Duration', value: '8–10 Weeks', icon: 'bi-clock-history' },
      { label: 'Format', value: 'Project Sprints + Mentor Review', icon: 'bi-code-square' },
      { label: 'Portfolio', value: '2 Production Projects', icon: 'bi-folder-check' },
      { label: 'Outcome', value: 'Verified Skill Certification', icon: 'bi-patch-check' }
    ],
    about: {
      description: 'University curricula often lag 3 to 5 years behind the tools and frameworks actually used in modern corporate environments. Graduates frequently discover that while they understand abstract theory, they struggle with live workflows, version control, modern analytics stacks, or cross-functional agile development.',
      descriptionSecondary: 'The Skills Accelerator bridges this divide. You will build and deploy two end-to-end production portfolio projects using modern industry stacks, receiving line-by-line feedback from senior practitioners to ensure your portfolio commands immediate respect.',
      whoShouldJoin: [
        {
          title: 'STEM & Business Students',
          desc: 'Students with theoretical coursework who need hands-on technical and analytical project experience.'
        },
        {
          title: 'Aspiring Product, Tech & Data Analysts',
          desc: 'Candidates aiming for technical and analytical roles who need credible public GitHub or Notion project portfolios.'
        },
        {
          title: 'Non-Technical Students Upskilling',
          desc: 'Humanities and business majors seeking high-demand digital tool fluency to stay competitive in automated workplaces.'
        }
      ],
      objectives: [
        'Master the modern industry workflow stack relevant to your track (Agile, Git/GitHub, SQL/Python, Tableau/Figma, or Financial Modeling).',
        'Build and deploy 2 production-grade capstone portfolio projects solving authentic business problems.',
        'Pass comprehensive technical code and architecture reviews conducted by senior industry engineers and product managers.'
      ]
    },
    learningModules: [
      {
        number: '01',
        title: 'Modern Tool Stack Fluency & Environment Setup',
        overview: 'Set up professional development, analytics, or design environments matching modern engineering standards.',
        topics: ['Version Control & Collaboration Standards', 'Modern Analytics & Cloud Fundamentals', 'Agile Sprint Methodologies']
      },
      {
        number: '02',
        title: 'Capstone 1: Data-Driven Problem Solving',
        overview: 'Deconstruct a real-world business dataset or product problem, formulating hypotheses and executing clean analytical solutions.',
        topics: ['Problem Statement Scoping', 'Data Cleaning & Exploratory Analysis', 'Interactive Dashboard & Findings Synthesis']
      },
      {
        number: '03',
        title: 'Capstone 2: End-to-End System/Product Architecture',
        overview: 'Build a production-grade application, user flow, or financial model incorporating edge cases, documentation, and user feedback.',
        topics: ['System/Workflow Design Documentation', 'Scalable Code/Asset Architecture', 'User Testing & Optimization']
      },
      {
        number: '04',
        title: 'Portfolio Presentation & Technical Storytelling',
        overview: 'Package your projects into stunning portfolio case studies and practice presenting technical decisions during live interviews.',
        topics: ['Creating Recruiter-Friendly Case Studies', 'Explaining Technical Trade-offs Confidently', 'Whiteboarding & Architecture Defense Drills']
      }
    ],
    benefits: [
      {
        icon: 'bi-folder-check',
        title: '2 Live Portfolio Capstones',
        desc: 'Graduate with verified, publicly accessible projects that prove your real-world capabilities to employers.'
      },
      {
        icon: 'bi-code-slash',
        title: 'Senior Practitioner Code Reviews',
        desc: 'Get in-depth feedback from mentors who write code and lead products at major technology companies.'
      },
      {
        icon: 'bi-layers',
        title: 'Modern Stack Mastery',
        desc: 'Learn the exact tools, libraries, and frameworks currently demanded in active job descriptions.'
      },
      {
        icon: 'bi-patch-check-fill',
        title: 'Verified Skills Credential',
        desc: 'Receive a verified CareerSpring certificate with project verification URLs to showcase on LinkedIn.'
      }
    ],
    structure: {
      duration: '8 to 10 Weeks Intensive Project Track',
      format: 'Bi-Weekly Mentorship Sprints + Asynchronous Code Review',
      stages: [
        { phase: 'Stage 1', name: 'Stack Fundamentals', details: 'Tool setup, industry workflows, and capstone 1 scoping.' },
        { phase: 'Stage 2', name: 'Capstone 1 Execution', details: 'Development, debugging, and initial mentor review milestone.' },
        { phase: 'Stage 3', name: 'Capstone 2 Advanced Build', details: 'Building advanced feature set, documentation, and polish.' },
        { phase: 'Stage 4', name: 'Portfolio Packaging', details: 'Publishing portfolio case studies and technical interview rehearsal.' }
      ]
    },
    faqs: [
      {
        question: 'Do I need prior advanced programming experience?',
        answer: 'We offer tailored tracks based on your baseline. Whether you are beginner seeking foundational Python/SQL and data fluency or an advanced computer science student tackling complex systems, your track is customized.'
      },
      {
        question: 'What kind of projects will I build?',
        answer: 'You will build solutions based on real industry briefs: customer churn prediction engines, interactive fintech dashboards, full-stack web applications, or scalable product design systems.'
      },
      {
        question: 'How do project reviews work?',
        answer: 'You submit code or design deliverables through GitHub/Figma. Your mentor provides video walkthrough reviews highlighting architecture, efficiency, best practices, and readability.'
      },
      {
        question: 'Can I showcase these projects on my resume and LinkedIn?',
        answer: 'Yes! In fact, Module 4 is dedicated to transforming your capstones into compelling resume bullet points and public portfolio links.'
      }
    ]
  },

  // =========================================================================
  // COURSE 6: HIGHER EDUCATION & MASTERS ADMISSIONS ADVISORY
  // =========================================================================
  'higher-education-admissions': {
    id: 'higher-education-admissions',
    slug: 'higher-education-admissions',
    title: 'Higher Education & Masters Admissions Advisory',
    eyebrow: 'TRACK 06 • GLOBAL UNIVERSITY ADMISSIONS & SCHOLARSHIP COUNSEL',
    subtitle: 'Secure Acceptance at Top Global Institutions.',
    heroLead: 'End-to-end strategic advisory for undergraduate students and young professionals targeting elite graduate, Master’s, and MBA programs across the US, UK, Europe, and Asia.',
    heroImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    heroAlt: 'Student celebrating university graduation and preparing for higher education admissions',
    badge: 'Admissions Advisory Track',
    stats: [
      { label: 'Duration', value: '8–12 Weeks', icon: 'bi-clock-history' },
      { label: 'Format', value: 'Strategic 1-on-1 Essay Coaching', icon: 'bi-mortarboard-fill' },
      { label: 'Acceptance', value: '96% Tier-1 Admitted', icon: 'bi-globe-americas' },
      { label: 'Outcome', value: 'Admissions & Scholarships', icon: 'bi-award' }
    ],
    about: {
      description: 'Gaining admission to top global universities requires far more than strong GPA scores and standardized tests. Admissions committees at institutions like Oxford, Cambridge, Harvard, Stanford, and INSEAD evaluate thousands of candidates with near-identical academic credentials.',
      descriptionSecondary: 'What distinguishes successful applicants is a clear intellectual vision, a compelling personal narrative, and an authentic alignment with the institution’s research and culture. Our Higher Education Advisory guides you through program selection, Statement of Purpose (SOP) craftsmanship, professor outreach, and scholarship strategy.',
      whoShouldJoin: [
        {
          title: 'College Seniors & Recent Graduates',
          desc: 'Candidates planning to apply for MS, MA, or specialized master’s programs within the next 12 months.'
        },
        {
          title: 'Prospective MBA Applicants',
          desc: 'Early professionals with 1–4 years of experience preparing their leadership narratives for top business schools.'
        },
        {
          title: 'Scholarship Seekers',
          desc: 'Students requiring partial or full scholarships, fellowships, or research assistantships to fund their graduate education.'
        }
      ],
      objectives: [
        'Curate a balanced list of 8 target graduate programs categorized into Reach, Target, and Safety tiers.',
        'Craft an unforgettable, authentic Statement of Purpose (SOP) and personal statements through 4 iterative editorial drafts.',
        'Identify and apply for university, government, and private merit scholarships to minimize student debt.'
      ]
    },
    learningModules: [
      {
        number: '01',
        title: 'Profile Diagnostic & University Shortlisting',
        overview: 'Evaluate GPA, GRE/GMAT scores, and research background to curate an optimal, balanced university portfolio.',
        topics: ['Admissions Competitiveness Audit', 'Curriculum & Faculty Alignment Analysis', 'Funding & Post-Graduation Visa Intelligence']
      },
      {
        number: '02',
        title: 'Narrative Architecture & SOP Craftsmanship',
        overview: 'Deconstruct your academic journey to build a compelling Statement of Purpose that stands out from generic essays.',
        topics: ['Finding Your Authentic Central Thesis', 'Avoiding Overused Admissions Clichés', 'Articulating Specific Intellectual Curiosity']
      },
      {
        number: '03',
        title: 'Letters of Recommendation & Resume Strategy',
        overview: 'Coach your professors and managers to write powerful recommendation letters and adapt your CV for academia.',
        topics: ['Drafting Professor Briefing Packets', 'Academic CV vs Industry Resume Formatting', 'Diversity & Extracurricular Statement Polish']
      },
      {
        number: '04',
        title: 'Scholarship Applications & Admissions Interviews',
        overview: 'Apply for merit scholarships, research fellowships, and prepare for high-stakes video admissions interviews.',
        topics: ['Merit Scholarship Essay Craftsmanship', 'Admissions Committee Video Rehearsals', 'Offer Decision & Visa Strategy']
      }
    ],
    benefits: [
      {
        icon: 'bi-mortarboard',
        title: '96% Tier-1 Admission Rate',
        desc: 'Over 96% of our mentored students receive offers from at least two of their top-three preferred institutions.'
      },
      {
        icon: 'bi-pencil-square',
        title: 'Line-by-Line Essay Editing',
        desc: 'Work directly with advisors who hold degrees from Ivy League and Russell Group universities.'
      },
      {
        icon: 'bi-cash-coin',
        title: 'Over $2.4M in Scholarships',
        desc: 'Our scholarship optimization strategies have helped students secure millions in institutional grants and fellowships.'
      },
      {
        icon: 'bi-shield-check',
        title: '100% Originality Guarantee',
        desc: 'We never ghostwrite or use automated tools; we coach you to discover and articulate your genuine voice.'
      }
    ],
    structure: {
      duration: '8 to 12 Weeks Advisory Track',
      format: '1-on-1 Editorial Consultations + Application Milestones',
      stages: [
        { phase: 'Stage 1', name: 'Profile & University Shortlist', details: 'Diagnostic review and finalization of 8 target universities.' },
        { phase: 'Stage 2', name: 'Statement of Purpose Drafts', details: 'Iterative drafting of core SOP and personal statements.' },
        { phase: 'Stage 3', name: 'Recommenders & Supporting Docs', details: 'Recommendation strategy, academic CV, and supplemental essays.' },
        { phase: 'Stage 4', name: 'Scholarships & Submission', details: 'Financial aid applications, submission review, and interview prep.' }
      ]
    },
    faqs: [
      {
        question: 'When should I begin working on my graduate applications?',
        answer: 'Ideally 6 to 9 months before your earliest application deadline. However, we also offer accelerated 6-week intensive tracks for candidates working on tight winter deadlines.'
      },
      {
        question: 'Do you help with standardized test preparation (GRE/GMAT/IELTS)?',
        answer: 'We provide strategic guidance on test score targets, test waivers, and study plans, while our core advisory focuses on application positioning, essays, and admissions strategy.'
      },
      {
        question: 'Can you help if my undergraduate GPA is not top-tier?',
        answer: 'Yes! A lower GPA can often be balanced by compelling research projects, strong GRE scores, impactful work experience, and an essay that contextualizes past performance.'
      },
      {
        question: 'Do you assist with international student visa processes?',
        answer: 'Yes, after securing admissions offers, we provide guidance on I-20/CAS documentation, financial affidavits, and visa interview preparation.'
      }
    ]
  },

  // =========================================================================
  // COURSE 7: WORKPLACE COMMUNICATION & EXECUTIVE PRESENCE
  // =========================================================================
  'workplace-communication-presence': {
    id: 'workplace-communication-presence',
    slug: 'workplace-communication-presence',
    title: 'Workplace Communication & Executive Presence',
    eyebrow: 'TRACK 07 • LEADERSHIP ARTICULATION & STAKEHOLDER ENGAGEMENT',
    subtitle: 'Communicate with Clarity, Authority, and Poise.',
    heroLead: 'Develop commanding verbal communication, active listening, executive poise, public speaking confidence, and high-impact stakeholder presentation skills required for rapid professional advancement.',
    heroImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    heroAlt: 'Dynamic professional delivering a confident presentation in a modern conference room',
    badge: 'Leadership Presence Track',
    stats: [
      { label: 'Duration', value: '4–6 Weeks', icon: 'bi-clock-history' },
      { label: 'Format', value: 'Speech Drills & Video Critiques', icon: 'bi-mic' },
      { label: 'Skill Growth', value: '100% Practical Drills', icon: 'bi-bar-chart' },
      { label: 'Outcome', value: 'Executive Presence', icon: 'bi-gem' }
    ],
    about: {
      description: 'Technical competence gets you in the door, but communication and emotional intelligence determine how far you advance. Countless brilliant students and early professionals see their career growth stall because they speak too quietly, struggle with imposter syndrome, ramble during meetings, or fail to engage senior stakeholders.',
      descriptionSecondary: 'The Executive Presence Track teaches you the vocal techniques, body language, meeting management, and slide storytelling methods used by top management consultants and business leaders. You will learn to speak concisely, command attention, and build trust in any room.',
      whoShouldJoin: [
        {
          title: 'Quiet or Introverted Graduates',
          desc: 'High-performing individuals who feel uncomfortable speaking up during team meetings or large gatherings.'
        },
        {
          title: 'Aspiring Team Leads & Managers',
          desc: 'Early professionals preparing to step into project leadership, client-facing roles, or management positions.'
        },
        {
          title: 'Non-Native English Speakers',
          desc: 'Professionals looking to refine their business fluency, idiom usage, and pronunciation confidence in corporate environments.'
        }
      ],
      objectives: [
        'Eliminate speech fillers (um, like, you know) and master vocal pacing, pitch inflection, and deliberate pausing.',
        'Deliver compelling 5-minute executive briefings using the Pyramid Principle (Bottom Line Up Front).',
        'Navigate difficult corporate dialogues, pushback, conflict resolution, and feedback conversations with emotional poise.'
      ]
    },
    learningModules: [
      {
        number: '01',
        title: 'Voice Architecture & Physical Presence',
        overview: 'Master breath control, vocal resonance, posture, eye contact, and physical presence on video calls and in boardrooms.',
        topics: ['Eliminating Filler Words & Uptalk', 'Diaphragmatic Breath & Projection', 'Virtual Presence & Camera Engagement']
      },
      {
        number: '02',
        title: 'The Pyramid Principle: Structured Thinking & Speaking',
        overview: 'Learn McKinsey’s Pyramid Principle to structure thoughts with crisp conclusions before delving into supporting evidence.',
        topics: ['Bottom-Line-Up-Front (BLUF) Communication', 'Answering Questions Directly in Under 60 Seconds', 'Executive Email & Slack Conciseness']
      },
      {
        number: '03',
        title: 'High-Impact Slide Storytelling & Presentations',
        overview: 'Design and deliver presentations that captivate audiences rather than putting them to sleep with dense text.',
        topics: ['Slide Design for Maximum Visual Impact', 'Narrative Arcs & Hooking an Audience', 'Handling Hostile Questions & Hecklers']
      },
      {
        number: '04',
        title: 'Conflict Navigation, Negotiation & Difficult Dialogues',
        overview: 'De-escalate workplace tension, establish boundaries gracefully, and disagree productively with senior peers.',
        topics: ['De-Escalation & Non-Defensive Language', 'Providing Constructive Upward Feedback', 'Advocating for Promotions & Credit']
      }
    ],
    benefits: [
      {
        icon: 'bi-megaphone',
        title: 'Command Any Room',
        desc: 'Speak with effortless authority, eliminating filler words and nervous physical mannerisms.'
      },
      {
        icon: 'bi-gem',
        title: 'Executive Poise',
        desc: 'Maintain composure and mental agility when challenged by demanding senior leaders.'
      },
      {
        icon: 'bi-camera-video',
        title: 'Video Speech Analysis',
        desc: 'Receive frame-by-frame speech breakdowns with measurable metrics on pacing, pitch, and posture.'
      },
      {
        icon: 'bi-people',
        title: 'Fast-Track Promotion',
        desc: 'Develop the interpersonal trust and stakeholder charisma that executives look for when promoting leaders.'
      }
    ],
    structure: {
      duration: '4 to 6 Weeks Immersive Coaching',
      format: 'Weekly 1-on-1 Speech Labs + Video Feedback',
      stages: [
        { phase: 'Stage 1', name: 'Speech Baseline', details: 'Diagnostic speech analysis and vocal hygiene fundamentals.' },
        { phase: 'Stage 2', name: 'Structured Thinking', details: 'Practicing BLUF and rapid impromptu speech drills.' },
        { phase: 'Stage 3', name: 'Presentation Rehearsal', details: 'Delivering a live 10-minute executive briefing with slides.' },
        { phase: 'Stage 4', name: 'Difficult Conversations', details: 'Roleplaying conflict resolution, feedback, and negotiation.' }
      ]
    },
    faqs: [
      {
        question: 'Can public speaking confidence really be learned in a few weeks?',
        answer: 'Yes. Speaking with confidence is a muscle trained through targeted feedback and repetition, not an innate genetic trait. By breaking communication down into breath, structure, and pacing, students see dramatic improvement in their very first session.'
      },
      {
        question: 'Are sessions conducted 1-on-1 or in large groups?',
        answer: 'All sessions are strictly private 1-on-1 with your dedicated communication coach, creating a completely safe, judgement-free environment to practice and refine your voice.'
      },
      {
        question: 'Will I have to deliver presentations?',
        answer: 'Yes, you will deliver short presentations and impromptu responses during sessions, followed by immediate supportive critique and recorded replay reviews.'
      },
      {
        question: 'Is this course suitable for non-native English speakers?',
        answer: 'Absolutely. We specialize in helping non-native speakers master corporate idiom usage, professional cadence, and clarity without ever stripping away their authentic personality.'
      }
    ]
  },

  // =========================================================================
  // COURSE 8: CAREER PIVOT & EARLY PROFESSIONAL TRANSITION STRATEGY
  // =========================================================================
  'career-pivot-transition': {
    id: 'career-pivot-transition',
    slug: 'career-pivot-transition',
    title: 'Career Pivot & Early Professional Transition Strategy',
    eyebrow: 'TRACK 08 • STRATEGIC DOMAIN SWITCHING & TRANSFERABLE SKILLS',
    subtitle: 'Pivot Into High-Growth Industries Without Starting Over.',
    heroLead: 'A structured, strategic career transition roadmap for young professionals and graduates seeking to pivot into higher-paying, future-proof industries by repositioning their transferable skills and narrative.',
    heroImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    heroAlt: 'Ambitious professional planning a career transition and strategic pivot',
    badge: 'Career Pivot Track',
    stats: [
      { label: 'Duration', value: '6–8 Weeks', icon: 'bi-clock-history' },
      { label: 'Format', value: '1-on-1 Pivot Roadmap', icon: 'bi-shuffle' },
      { label: 'Transition', value: '88% Successful Pivot', icon: 'bi-compass-fill' },
      { label: 'Outcome', value: 'Domain Re-alignment', icon: 'bi-check2-circle' }
    ],
    about: {
      description: 'Many students and young professionals realize after 1 to 3 years that their chosen degree or initial entry-level job does not offer the intellectual stimulation, culture, or compensation they desire. Yet the thought of switching industries feels terrifying: will you have to take a massive pay cut? Start over at the bottom as an unpaid intern?',
      descriptionSecondary: 'The answer is no. When framed strategically, your non-traditional background is a competitive differentiator. The Career Pivot Track audits your transferable skills, re-engineers your professional narrative, and executes targeted networking in your new chosen industry.',
      whoShouldJoin: [
        {
          title: 'Early Career Professionals (1–3 Years)',
          desc: 'Individuals in legacy industries (retail banking, traditional operations) seeking to break into tech, fintech, or consulting.'
        },
        {
          title: 'Recent Graduates in Unrelated Majors',
          desc: 'Humanities, science, or engineering graduates transitioning into product, marketing, finance, or business operations.'
        },
        {
          title: 'Burned-Out Professionals',
          desc: 'Young professionals experiencing exhaustion in high-stress roles seeking healthier, higher-trajectory careers.'
        }
      ],
      objectives: [
        'Identify and quantify at least 6 high-value transferable skills that apply directly to your target new industry.',
        'Re-author your resume, LinkedIn, and personal elevator pitch to showcase a logical, intentional career evolution.',
        'Complete 1 industry bridge capstone project demonstrating practical domain competence in your new field.'
      ]
    },
    learningModules: [
      {
        number: '01',
        title: 'Transferable Skills Audit & Industry Mapping',
        overview: 'Deconstruct your past experience to identify the operational, analytical, and leadership skills that cross industry lines.',
        topics: ['Transferable Capability Matrix', 'Identifying High-Growth Target Niches', 'Evaluating Compensation & Seniority Parity']
      },
      {
        number: '02',
        title: 'The Cohesive Pivot Narrative',
        overview: 'Re-author your career story so employers perceive your past experience as an asset rather than a liability.',
        topics: ['Connecting the Dots Across Industries', 'Answering "Why Are You Switching?" Flawlessly', 'Reframing Past Responsibilities in New Industry Terminology']
      },
      {
        number: '03',
        title: 'The Bridge Project: Proving Competence Fast',
        overview: 'Build a practical, public case study in your new target domain to eliminate doubts regarding your industry knowledge.',
        topics: ['Selecting an Industry Brief', 'Executing an Actionable Deliverable', 'Publishing the Project Case Study on LinkedIn']
      },
      {
        number: '04',
        title: 'Inroad Networking & Offer Positioning',
        overview: 'Target decision-makers who value cross-functional backgrounds and negotiate compensation that preserves your seniority.',
        topics: ['Bypassing Gatekeepers with Domain Warm Outreach', 'Interviewing for Roles Where You Lack Direct Experience', 'Preserving Seniority & Title Progression']
      }
    ],
    benefits: [
      {
        icon: 'bi-shuffle',
        title: 'No Need to Start at the Bottom',
        desc: 'Position your existing experience so you transition laterally or upward in compensation.'
      },
      {
        icon: 'bi-bullseye',
        title: 'Targeted Domain Clarity',
        desc: 'Select an industry vertical aligned with your strengths rather than jumping into another dead-end role.'
      },
      {
        icon: 'bi-briefcase',
        title: 'Bridge Project Proof',
        desc: 'Silence the "you don’t have experience in this industry" objection with live proof of capability.'
      },
      {
        icon: 'bi-cash-coin',
        title: 'Average 22% Salary Increase',
        desc: 'Transitioning from legacy fields into modern industries typically yields significant immediate compensation gains.'
      }
    ],
    structure: {
      duration: '6 to 8 Weeks Guided Pivot Track',
      format: '1-on-1 Strategic Consulting + Bridge Project Mentorship',
      stages: [
        { phase: 'Stage 1', name: 'Transferable Audit', details: 'Skills inventory and target industry validation.' },
        { phase: 'Stage 2', name: 'Narrative Re-engineering', details: 'Rewriting resume and LinkedIn for the new industry.' },
        { phase: 'Stage 3', name: 'Bridge Project', details: 'Creating a domain capstone proving hands-on competence.' },
        { phase: 'Stage 4', name: 'Networking & Interviews', details: 'Targeted outreach and pivot interview rehearsal.' }
      ]
    },
    faqs: [
      {
        question: 'Will I have to take a pay cut to switch careers?',
        answer: 'In the vast majority of cases, no. By targeting growing industries (technology, modern consulting, data) and demonstrating transferable business impact, our clients typically maintain or increase their compensation.'
      },
      {
        question: 'How do I explain my lack of direct industry experience in interviews?',
        answer: 'We teach you how to turn your previous background into a superpower. For example, an engineer pivoting to product management brings deep technical empathy that business-only candidates lack.'
      },
      {
        question: 'What if I don’t know which new industry to pivot into?',
        answer: 'Stage 1 includes an aptitude and industry mapping phase to explore 3 potential sectors before committing to one path.'
      },
      {
        question: 'How long does a career transition typically take?',
        answer: 'Most clients complete their transition within 3 to 5 months of starting the program, from initial skills audit to their first signed offer letter.'
      }
    ]
  }
};

// =========================================================================
// BACKWARD COMPATIBILITY ALIASES
// =========================================================================
PROGRAMS_DATA['career-counseling'] = PROGRAMS_DATA['career-direction-counselling'];
PROGRAMS_DATA['skill-development'] = PROGRAMS_DATA['skill-development-accelerator'];
PROGRAMS_DATA['professional-growth'] = PROGRAMS_DATA['workplace-communication-presence'];
PROGRAMS_DATA['internship-support'] = PROGRAMS_DATA['internship-placement-launchpad'];
PROGRAMS_DATA['resume-building-ats-guidance'] = PROGRAMS_DATA['resume-linkedin-branding'];
PROGRAMS_DATA['communication-soft-skills-mastery'] = PROGRAMS_DATA['workplace-communication-presence'];
PROGRAMS_DATA['job-readiness-training'] = PROGRAMS_DATA['internship-placement-launchpad'];
PROGRAMS_DATA['personal-branding-linkedin-guidance'] = PROGRAMS_DATA['resume-linkedin-branding'];

// =========================================================================
// DYNAMIC PAGE RENDERING ENGINE
// =========================================================================
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // 1. Resolve Slug & URL Query Overrides (name & img in URL)
  const urlParams = new URLSearchParams(window.location.search);
  const paramName = urlParams.get('name') ? decodeURIComponent(urlParams.get('name')) : null;
  const paramImg = urlParams.get('img') ? decodeURIComponent(urlParams.get('img')) : null;
  const querySlug = urlParams.get('slug');

  function getRequestedSlug() {
    // Check query param: ?slug=career-direction-counselling
    if (querySlug && PROGRAMS_DATA[querySlug]) {
      return querySlug;
    }

    // Check path: /programs/:slug
    const path = window.location.pathname.replace(/\/$/, '');
    const parts = path.split('/');
    const lastPart = parts[parts.length - 1];

    if (lastPart && PROGRAMS_DATA[lastPart]) {
      return lastPart;
    }

    // Try finding by paramName
    if (paramName) {
      const lower = paramName.toLowerCase();
      for (const key in PROGRAMS_DATA) {
        if (PROGRAMS_DATA[key].title.toLowerCase().includes(lower) || lower.includes(PROGRAMS_DATA[key].title.toLowerCase())) {
          return key;
        }
      }
    }

    // Default fallback
    return 'career-direction-counselling';
  }

  const slug = getRequestedSlug();
  const baseProgram = PROGRAMS_DATA[slug] || PROGRAMS_DATA['career-direction-counselling'];

  // Clone program object so we can apply URL query overrides cleanly
  const program = JSON.parse(JSON.stringify(baseProgram));

  // If name is passed in URL query, override title
  if (paramName) {
    program.title = paramName;
  }
  // If img is passed in URL query, override heroImage
  if (paramImg) {
    program.heroImage = paramImg;
  }

  // 2. Populate Page Title & Meta
  document.title = `${program.title} | CareerSpring Student Guidance & Coaching`;

  // 3. Populate Breadcrumb
  const breadcrumbEl = document.getElementById('program-breadcrumb-title');
  if (breadcrumbEl) {
    breadcrumbEl.textContent = program.title;
  }

  // 4. Populate Hero
  const heroEyebrow = document.getElementById('hero-program-eyebrow');
  if (heroEyebrow) heroEyebrow.textContent = program.eyebrow;

  const heroTitle = document.getElementById('hero-program-title');
  if (heroTitle) {
    heroTitle.innerHTML = `${program.title} – <span class="serif-accent">Your Path Forward.</span>`;
  }

  const heroLead = document.getElementById('hero-program-lead');
  if (heroLead) heroLead.textContent = program.heroLead;

  const heroImg = document.getElementById('hero-program-img');
  if (heroImg) {
    heroImg.src = program.heroImage;
    heroImg.alt = program.title + ' Session';
  }

  const heroBadge = document.getElementById('hero-program-badge');
  if (heroBadge) heroBadge.textContent = program.badge;

  // Hero Stats Grid
  const statsContainer = document.getElementById('hero-program-stats');
  if (statsContainer) {
    statsContainer.innerHTML = program.stats.map(s => `
      <div class="program-stat-pill">
        <i class="bi ${s.icon} text-terracotta"></i>
        <div class="stat-text-block">
          <span class="stat-label">${s.label}</span>
          <strong class="stat-value">${s.value}</strong>
        </div>
      </div>
    `).join('');
  }

  // 5. Populate About Section
  const aboutTitle = document.getElementById('about-program-title');
  if (aboutTitle) aboutTitle.innerHTML = `About the <span class="serif-accent">${program.title}</span> Course`;

  const aboutDesc1 = document.getElementById('about-program-desc-1');
  if (aboutDesc1) aboutDesc1.textContent = program.about.description;

  const aboutDesc2 = document.getElementById('about-program-desc-2');
  if (aboutDesc2) aboutDesc2.textContent = program.about.descriptionSecondary;

  const whoJoinList = document.getElementById('about-who-join-list');
  if (whoJoinList) {
    whoJoinList.innerHTML = program.about.whoShouldJoin.map(w => `
      <div class="who-join-card">
        <div class="who-icon-box"><i class="bi bi-person-check-fill"></i></div>
        <div class="who-info">
          <h4>${w.title}</h4>
          <p>${w.desc}</p>
        </div>
      </div>
    `).join('');
  }

  const objectivesList = document.getElementById('about-objectives-list');
  if (objectivesList) {
    objectivesList.innerHTML = program.about.objectives.map(obj => `
      <li class="objective-item">
        <i class="bi bi-check-circle-fill text-terracotta"></i>
        <span>${obj}</span>
      </li>
    `).join('');
  }

  // 6. Populate What You'll Learn (Curriculum)
  const curriculumTitle = document.getElementById('curriculum-program-title');
  if (curriculumTitle) curriculumTitle.innerHTML = `What You Will <span class="serif-accent">Learn & Master.</span>`;

  const modulesContainer = document.getElementById('curriculum-modules-grid');
  if (modulesContainer) {
    modulesContainer.innerHTML = program.learningModules.map(m => `
      <div class="module-editorial-card">
        <div class="module-number-pill">Module ${m.number}</div>
        <h3 class="module-heading">${m.title}</h3>
        <p class="module-overview">${m.overview}</p>
        <div class="module-tags-list">
          ${m.topics.map(t => `<span class="module-topic-tag"><i class="bi bi-tag-fill me-1"></i>${t}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  // 7. Populate Program Benefits
  const benefitsTitle = document.getElementById('benefits-program-title');
  if (benefitsTitle) benefitsTitle.innerHTML = `Key Advantages & <span class="serif-accent">Career Benefits.</span>`;

  const benefitsGrid = document.getElementById('benefits-cards-grid');
  if (benefitsGrid) {
    benefitsGrid.innerHTML = program.benefits.map(b => `
      <div class="program-benefit-card">
        <div class="benefit-card-icon"><i class="bi ${b.icon}"></i></div>
        <h4>${b.title}</h4>
        <p>${b.desc}</p>
      </div>
    `).join('');
  }

  // 8. Populate Program Structure
  const structureTitle = document.getElementById('structure-program-title');
  if (structureTitle) structureTitle.innerHTML = `Structured <span class="serif-accent">Learning Stages.</span>`;

  const structureMeta = document.getElementById('structure-meta-bar');
  if (structureMeta) {
    structureMeta.innerHTML = `
      <div class="structure-meta-item">
        <i class="bi bi-calendar3 text-terracotta"></i>
        <div>
          <span>Verified Duration</span>
          <strong>${program.structure.duration}</strong>
        </div>
      </div>
      <div class="structure-meta-divider"></div>
      <div class="structure-meta-item">
        <i class="bi bi-person-workspace text-amber"></i>
        <div>
          <span>Learning Format</span>
          <strong>${program.structure.format}</strong>
        </div>
      </div>
    `;
  }

  const stagesTimeline = document.getElementById('structure-stages-timeline');
  if (stagesTimeline) {
    stagesTimeline.innerHTML = program.structure.stages.map((st, i) => `
      <div class="stage-timeline-item">
        <div class="stage-num-marker">0${i + 1}</div>
        <div class="stage-card-body">
          <span class="stage-phase-label">${st.phase}</span>
          <h4 class="stage-name">${st.name}</h4>
          <p class="stage-details">${st.details}</p>
        </div>
      </div>
    `).join('');
  }

  // 9. Populate FAQs
  const faqTitle = document.getElementById('faq-program-title');
  if (faqTitle) faqTitle.innerHTML = `Frequently Asked <span class="serif-accent">Questions.</span>`;

  const faqAccordion = document.getElementById('program-faq-accordion');
  if (faqAccordion) {
    faqAccordion.innerHTML = program.faqs.map((f, i) => `
      <div class="accordion-card ${i === 0 ? 'active' : ''}">
        <button class="accordion-header-btn" aria-expanded="${i === 0 ? 'true' : 'false'}">
          <span class="faq-question">${f.question}</span>
          <span class="accordion-chevron"><i class="bi bi-chevron-down"></i></span>
        </button>
        <div class="accordion-body-collapse" style="${i === 0 ? 'max-height: 250px;' : 'max-height: 0;'}">
          <div class="accordion-inner-text">${f.answer}</div>
        </div>
      </div>
    `).join('');

    // Attach Accordion event listeners
    const accordions = faqAccordion.querySelectorAll('.accordion-card');
    accordions.forEach(card => {
      const headerBtn = card.querySelector('.accordion-header-btn');
      const bodyCollapse = card.querySelector('.accordion-body-collapse');
      headerBtn.addEventListener('click', function () {
        const isActive = card.classList.contains('active');
        accordions.forEach(c => {
          c.classList.remove('active');
          c.querySelector('.accordion-header-btn').setAttribute('aria-expanded', 'false');
          c.querySelector('.accordion-body-collapse').style.maxHeight = '0px';
        });
        if (!isActive) {
          card.classList.add('active');
          headerBtn.setAttribute('aria-expanded', 'true');
          bodyCollapse.style.maxHeight = bodyCollapse.scrollHeight + 30 + 'px';
        }
      });
    });
  }

  // 10. Populate Enrollment CTA
  const ctaTitle = document.getElementById('cta-program-title');
  if (ctaTitle) {
    ctaTitle.innerHTML = `Ready to Excel with <br><span class="serif-accent">${program.title}?</span>`;
  }

  // Pre-select program in consultation modal if opened
  const programSelect = document.getElementById('client-program');
  if (programSelect) {
    for (let i = 0; i < programSelect.options.length; i++) {
      if (programSelect.options[i].text.toLowerCase().includes(program.title.toLowerCase())) {
        programSelect.selectedIndex = i;
        break;
      }
    }
  }

  console.log(`CareerSpring Course/Program Details rendered for: ${program.title} (${slug}) with image: ${program.heroImage}`);
});
