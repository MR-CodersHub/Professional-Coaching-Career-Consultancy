/**
 * CareerSpring – Service Detail Page Controller & Data Store
 * Supports 8 Dedicated Service Landing Pages with Customized Pricing, Coaches & Curricula:
 * 1. Resume Building & ATS Optimization Guidance
 * 2. Job Interview Mastery & Realistic Mock Drills
 * 3. Professional Development & Leadership Poise
 * 4. 1-on-1 Career Direction & Aptitude Counselling
 * 5. Communication & Workplace Soft Skills Mastery
 * 6. Job Readiness Training & Corporate Launchpad
 * 7. Strategic Career Planning & Higher Ed Admissions
 * 8. Personal Branding & LinkedIn Career Guidance
 *
 * Supports dynamic URL query parameters:
 * ?slug=<slug>&name=<encodedName>&img=<encodedImage>
 * Also supports direct routes: /services/:slug
 */

const SERVICES_DETAIL_DATA = {
  // =========================================================================
  // SERVICE 1: RESUME BUILDING & GUIDANCE
  // =========================================================================
  'resume-building-guidance': {
    id: 'resume-building-guidance',
    slug: 'resume-building-guidance',
    title: 'Resume Building & ATS Optimization Guidance',
    category: 'Core Document Foundation',
    eyebrow: 'SERVICE 01 • DOCUMENT STRATEGY & ATS OPTIMIZATION',
    headline: 'Your Experience Deserves a Better Presentation.',
    headlineHtml: 'Your Experience Deserves a<br><em>Better Presentation.</em>',
    heroLead: 'Get expert 1-on-1 guidance to create a professional resume that highlights your education, academic projects, technical skills, and commercial potential to tier-1 hiring recruiters.',
    heroImage: 'assets/images/resume-mockup-showcase.jpg',
    startingPrice: 'Contact for Pricing',
    duration: '2–3 Weeks',
    format: '1-on-1 Video & Line-Item Edits',
    badge: 'Popular Foundation',
    achieve: {
      headline: 'More Than Just a Document. Your Professional Introduction.',
      headlineHtml: 'More Than Just a Document.<br><em>Your Professional Introduction.</em>',
      lead: 'A resume should never be an exhaustive archive of duties; it is a persuasive business case demonstrating your proven capability to create value.',
      points: [
        { icon: 'bi-mortarboard', title: 'Present Your Education Professionally', desc: 'Frame university credentials, coursework, and honors to highlight commercial relevance.' },
        { icon: 'bi-code-slash', title: 'Highlight Projects and Technical Skills', desc: 'Transform academic projects into Problem-Action-Result (PAR) bullets with measurable impact.' },
        { icon: 'bi-person-check', title: 'Create a Fresher-Friendly Architecture', desc: 'Position emerging talent without corporate history as proactive, disciplined contributors.' },
        { icon: 'bi-layout-text-window-reverse', title: 'Improve Formatting and Readability', desc: 'Ensure clean semantic hierarchy, executive typography, and instant 6-second scanability.' },
        { icon: 'bi-cpu', title: 'Pass Automated ATS Filter Algorithms', desc: 'Eliminate parse errors and keyword mismatches that cause automated rejections.' }
      ]
    },
    included: [
      { title: '1-on-1 Comprehensive Resume Audit', desc: 'A line-by-line diagnostic of your current CV assessing narrative clarity and recruiter impact.' },
      { title: 'ATS Semantic Layout Restructuring', desc: 'Re-engineering formatting to comply with modern Applicant Tracking System parsers.' },
      { title: 'PAR Bullet Point Formulation', desc: 'Rewriting passive task descriptions into quantifiable Problem-Action-Result achievements.' },
      { title: 'Industry Keyword Matrix Alignment', desc: 'Injecting high-priority technical and domain terminology requested by target employers.' },
      { title: 'Recruiter Polish & Typographic Hierarchy', desc: 'Meticulous margin, font, and spacing adjustments for optimal human readability.' },
      { title: 'Editable Source Files & High-Res PDF', desc: 'Delivered in clean, editable formats (DOCX/LaTeX) alongside presentation-ready PDFs.' }
    ],
    howItWorks: [
      { step: '01', title: 'Share Your Background', desc: 'Submit your existing resume, academic transcripts, and target job descriptions.' },
      { step: '02', title: 'Discuss Your Goals', desc: '45-minute intake session with your mentor to uncover unwritten achievements and ambitions.' },
      { step: '03', title: 'Collaborative Overhaul', desc: 'Iterative line-by-line drafting, restructuring your narrative from academic to professional.' },
      { step: '04', title: 'ATS & Recruiter Polish', desc: 'Rigorous algorithmic parse testing and recruiter readability verification.' },
      { step: '05', title: 'Review Final Version', desc: 'Final walkthrough, deliverable sign-off, and customized application distribution strategy.' }
    ],
    coach: {
      name: 'David Thorne',
      role: 'Resume & Personal Branding Consultant',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
      intro: 'Former technology recruitment leader with 12+ years evaluating software engineering and consulting candidates across EMEA and North America. David has guided over 800 students into top-tier corporate positions.',
      profileUrl: 'about.html#our-people'
    },
    pricing: [
      {
        tier: 'Starter',
        name: 'Basic Resume Review',
        price: 'Contact for Pricing',
        period: 'One-Time Review',
        desc: 'Ideal for students seeking an initial expert critique before application deadlines.',
        features: [
          'Initial 30-min service consultation',
          'Comprehensive margin & layout audit',
          'Detailed written improvement suggestions',
          'ATS parse compatibility score check',
          'Standard 3-day turnaround'
        ],
        ctaText: 'Enquire for Starter',
        recommended: false
      },
      {
        tier: 'Professional',
        name: 'Professional Resume Guidance',
        price: 'Contact for Pricing',
        period: 'Complete Overhaul',
        desc: 'Our most popular track for candidates wanting an end-to-end resume transformation.',
        features: [
          'Everything in Starter package',
          'Personalised 1-on-1 drafting session',
          'Full Problem-Action-Result bullet rewrite',
          'Target industry keyword integration',
          'Two iterative revision rounds',
          'Editable DOCX & high-res PDF deliverables'
        ],
        ctaText: 'Choose Professional',
        recommended: true
      },
      {
        tier: 'Premium',
        name: 'Complete Resume & Portfolio Support',
        price: 'Contact for Pricing',
        period: 'Executive Bundle',
        desc: 'For students targeting competitive internships and Fortune 500 corporate roles.',
        features: [
          'Everything in Professional package',
          'Dedicated senior recruiter sign-off',
          'LinkedIn profile headline & summary alignment',
          'Customizable cover letter framework',
          'Target company shortlisting guidance',
          'Priority 24-hour turnaround on revisions'
        ],
        ctaText: 'Contact for Premium',
        recommended: false
      }
    ],
    faqs: [
      { q: 'Is this suitable for fresh graduates with minimal formal experience?', a: 'Yes, absolutely. Our fresher frameworks accentuate academic capstones, hackathons, relevant coursework, leadership initiatives, and self-directed projects to demonstrate commercial value.' },
      { q: 'Can I get help highlighting my academic and technical course projects?', a: 'Yes. We deconstruct your projects using the Problem-Action-Result (PAR) methodology, highlighting your technical stack, constraints faced, and measurable outcomes.' },
      { q: 'How many review sessions and revisions are included?', a: 'The Starter package includes a single in-depth written audit. The Professional package includes two collaborative revision cycles, and the Premium package provides unlimited revisions within a 3-week window.' },
      { q: 'Will I receive an editable resume document?', a: 'Yes. Upon project completion, you will receive fully editable source files (Microsoft Word / Google Docs / LaTeX) along with an ATS-compliant PDF.' },
      { q: 'How do I book a session with David Thorne?', a: 'Click the "Book This Service" or "Enquire Now" button on any package. Our advisory board will confirm your intake session within 24 hours.' }
    ]
  },

  // =========================================================================
  // SERVICE 2: INTERVIEW PREPARATION
  // =========================================================================
  'interview-preparation': {
    id: 'interview-preparation',
    slug: 'interview-preparation',
    title: 'Job Interview Mastery & Realistic Mock Drills',
    category: 'Live Performance Coaching',
    eyebrow: 'SERVICE 02 • LIVE SIMULATION & STAR FRAMEWORK',
    headline: 'Turn Interviews Into Opportunities.',
    headlineHtml: 'Master the Interview.<br><em>Secure the Offer.</em>',
    heroLead: 'Master technical case rounds, behavioral STAR storytelling, and salary negotiation under the guidance of former corporate hiring managers who have conducted 1,000+ panels.',
    heroImage: 'assets/images/mock-interview-session.jpg',
    startingPrice: 'Contact for Pricing',
    duration: '3–4 Weeks',
    format: 'Live Video Simulations & Debriefs',
    badge: 'High Impact Track',
    achieve: {
      headline: 'Replace Interview Anxiety With Effortless Muscle Memory.',
      headlineHtml: 'Beyond Rehearsed Answers.<br><em>Authentic Executive Poise.</em>',
      lead: 'Interviews are structured, predictable dialogues. We replace hesitation with polished storytelling and objective mentor feedback.',
      points: [
        { icon: 'bi-camera-video', title: 'Overcome Nervousness with Live Practice', desc: 'Condition yourself through recorded video simulations mimicking high-stakes corporate panels.' },
        { icon: 'bi-stars', title: 'Master the STAR Behavioral Framework', desc: 'Structure answers into clear Situation, Task, Action, and Result without rambling.' },
        { icon: 'bi-shield-check', title: 'Defend Against Red-Flag Questions', desc: 'Confidently handle inquiries regarding employment gaps, low GPAs, or lack of direct experience.' },
        { icon: 'bi-diagram-3', title: 'Tackle Technical Cases With Composure', desc: 'Framework-based decomposition of engineering design challenges and consulting case studies.' },
        { icon: 'bi-currency-exchange', title: 'Negotiate Compensation Packages Confidently', desc: 'Scripted compensation counter-offers, equity discussions, and signing bonus maximization.' }
      ]
    },
    included: [
      { title: '45-Minute Live Recorded Video Simulations', desc: 'Realistic interview rounds conducted over video conferencing matching your target firm.' },
      { title: 'Diagnostic Line-Item Rubric Scorecard', desc: 'Objective performance grading on communication clarity, technical depth, and executive poise.' },
      { title: 'STAR Framework Response Restructuring', desc: '1-on-1 rewriting of your top 8 core personal stories to highlight business value.' },
      { title: 'Technical & Case Study Drill Scenarios', desc: 'Domain-specific whiteboard, architecture, or market sizing problems with solutions.' },
      { title: 'Salary & Offer Negotiation Playbook', desc: 'Scripted counter-proposals and timing strategies to maximize your starting package.' },
      { title: 'Full Video Archive for Self-Critique', desc: 'Immediate access to recorded simulations with timestamped mentor feedback.' }
    ],
    howItWorks: [
      { step: '01', title: 'Submit Target Job Specs', desc: 'Provide details on your upcoming interviews, target companies, and specific role requirements.' },
      { step: '02', title: 'Baseline Diagnostic Mock', desc: 'Conduct an initial 45-minute simulation to identify unconscious speech habits and weaknesses.' },
      { step: '03', title: 'Rubric Scoring & Coaching', desc: 'Line-by-line debrief deconstructing your answers and rebuilding your narrative structure.' },
      { step: '04', title: 'Advanced Practice Drills', desc: 'Targeted simulations focusing on your weakest areas with senior domain specialists.' },
      { step: '05', title: 'Final Readiness Sign-Off', desc: 'Final mock round verification and strategic day-of interview mental preparation.' }
    ],
    coach: {
      name: 'Marcus Vance',
      role: 'Head of Interview Coaching & Skill Readiness',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      intro: 'Former Director of Campus Talent Acquisition for Fortune 100 enterprise organizations. Marcus has trained hundreds of university graduates to ace competitive interview loops at Google, McKinsey, and Goldman Sachs.',
      profileUrl: 'about.html#our-people'
    },
    pricing: [
      {
        tier: 'Starter',
        name: 'Single Mock Interview',
        price: 'Contact for Pricing',
        period: '1 Live Simulation',
        desc: 'Ideal for immediate practice right before an upcoming interview loop.',
        features: [
          'One 45-min live simulated interview',
          '15-minute immediate verbal debrief',
          'Standard diagnostic rubric scorecard',
          'Full video recording access',
          'Basic behavioral response tips'
        ],
        ctaText: 'Enquire for Mock Session',
        recommended: false
      },
      {
        tier: 'Professional',
        name: 'Interview Coaching Track',
        price: 'Contact for Pricing',
        period: '3 Live Simulations',
        desc: 'Comprehensive multi-round preparation across behavioral, technical, and executive rounds.',
        features: [
          'Three 45-min live simulated interviews',
          'STAR framework response re-engineering',
          'Dedicated behavioral and case prep',
          'Full recorded video archive with timestamps',
          'Difficult question defense scripts',
          'Post-session action plan'
        ],
        ctaText: 'Choose Professional',
        recommended: true
      },
      {
        tier: 'Premium',
        name: 'Complete Interview Preparation',
        price: 'Contact for Pricing',
        period: '5 Live Simulations',
        desc: 'Full-service preparation covering every interview stage through final offer negotiation.',
        features: [
          'Five comprehensive simulation rounds',
          'Partner-level executive mock drill',
          'Offer evaluation and compensation negotiation',
          'Async mentor question review via WhatsApp/Email',
          'Company-specific culture prep',
          'Priority scheduling within 12 hours'
        ],
        ctaText: 'Contact for Premium',
        recommended: false
      }
    ],
    faqs: [
      { q: 'How are the mock interviews conducted?', a: 'Sessions are conducted 1-on-1 over secure high-definition video conferencing. You receive a link prior to the session, and the entire simulation is recorded for your review.' },
      { q: 'Can I practice for specific companies like Amazon, Google, or Deloitte?', a: 'Yes. Marcus and our mentor team customize questions, case studies, and behavioral prompts to mirror the exact historical hiring formats of your target employers.' },
      { q: 'Do I get access to the session recordings?', a: 'Yes. All video simulations are privately uploaded to your secure client folder within 2 hours of session completion.' },
      { q: 'Will we practice both technical and behavioral questions?', a: 'Yes. We calibrate the simulation balance based on your target discipline (software engineering, finance modeling, marketing, or general management).' },
      { q: 'How soon can I schedule my mock drill before an upcoming interview?', a: 'We recommend booking 3 to 5 days in advance, but emergency 24-hour fast-track sessions are available for urgent interview loops.' }
    ]
  },

  // =========================================================================
  // SERVICE 3: PROFESSIONAL DEVELOPMENT
  // =========================================================================
  'professional-development': {
    id: 'professional-development',
    slug: 'professional-development',
    title: 'Professional Development & Leadership Poise',
    category: 'Executive Poise & Career Velocity',
    eyebrow: 'SERVICE 03 • WORKPLACE EXCELLENCE & DIPLOMACY',
    headline: 'Build Skills That Go Beyond Your Degree.',
    headlineHtml: 'Executive Presence &<br><em>Workplace Communication.</em>',
    heroLead: 'Cultivate executive presence, corporate communication etiquette, and cross-functional leadership stamina required to thrive in multinational organizations.',
    heroImage: 'assets/images/why-choose-mentor-scene.jpg',
    startingPrice: 'Contact for Pricing',
    duration: '4–6 Weeks',
    format: '1-on-1 Executive Coaching',
    badge: 'Leadership Track',
    achieve: {
      headline: 'Executive Maturity Is the True Catalyst of Career Acceleration.',
      headlineHtml: 'Workplace Navigation That<br><em>Propels Promotion.</em>',
      lead: 'Technical skills open the door, but emotional intelligence, assertive communication, and organizational diplomacy determine how quickly you ascend.',
      points: [
        { icon: 'bi-award', title: 'Cultivate Executive Presence', desc: 'Command respect in meetings with poise, active listening, and concise contributions.' },
        { icon: 'bi-people', title: 'Navigate Complex Stakeholders', desc: 'Manage relationships with managers, peers, and cross-functional teams smoothly.' },
        { icon: 'bi-building', title: 'Master Corporate Culture & Etiquette', desc: 'Understand unwritten workplace norms, office politics, and corporate communication standards.' },
        { icon: 'bi-clock-history', title: 'Drive Accountability & Time Discipline', desc: 'Execute against aggressive sprint deliverables without burning out.' },
        { icon: 'bi-graph-up-arrow', title: 'Position Yourself for Early Promotion', desc: 'Document quantifiable business impact and build a compelling promotion case.' }
      ]
    },
    included: [
      { title: 'Workplace Psychology Diagnostic', desc: 'Assessment of personal communication style, conflict reflexes, and executive presence.' },
      { title: 'Executive Briefing Frameworks', desc: 'Mastering the Pyramid Principle to communicate complex concepts to leadership clearly.' },
      { title: 'Stakeholder Diplomacy Playbook', desc: 'Strategies for managing up, setting boundaries, and handling difficult workplace feedback.' },
      { title: 'Meeting & Presentation Mastery', desc: 'Voice modulation, body posture, and slide deck structuring for boardroom impact.' },
      { title: 'Performance Review Strategic Planning', desc: 'How to curate an achievement log and negotiate title promotions and salary increases.' },
      { title: 'Bi-Weekly Mentorship Check-Ins', desc: 'Personalized advisory sessions navigating live workplace scenarios and challenges.' }
    ],
    howItWorks: [
      { step: '01', title: 'Professional Assessment', desc: 'Evaluate your current workplace environment, team dynamics, and immediate friction points.' },
      { step: '02', title: 'Presence Blueprint', desc: 'Design an individualized developmental roadmap targeting executive presence and diplomacy.' },
      { step: '03', title: 'Scenario Roleplaying', desc: 'Interactive simulations of high-stakes presentations, salary reviews, and manager 1-on-1s.' },
      { step: '04', title: 'Live Workplace Application', desc: 'Apply techniques in real time during your work week with ongoing mentor debriefs.' },
      { step: '05', title: 'Career Acceleration Review', desc: 'Evaluate measurable reputation growth, peer feedback, and future leadership positioning.' }
    ],
    coach: {
      name: 'Dr. Sarah Jenkins',
      role: 'Student Mindset & Confidence Coach',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80',
      intro: 'Organizational psychologist and former corporate leadership consultant with 14+ years developing high-potential graduates and early-career managers at global consulting firms.',
      profileUrl: 'about.html#our-people'
    },
    pricing: [
      {
        tier: 'Starter',
        name: 'Workplace Readiness Essentials',
        price: 'Contact for Pricing',
        period: '2 Weeks Sprint',
        desc: 'Essential corporate communication and workplace etiquette for interns and freshers.',
        features: [
          'Initial communication style assessment',
          'Two 45-min private coaching sessions',
          'Corporate email & messaging playbook',
          'Meeting etiquette & active listening guide',
          'Email support for workplace questions'
        ],
        ctaText: 'Enquire for Essentials',
        recommended: false
      },
      {
        tier: 'Professional',
        name: 'Executive Poise & Leadership',
        price: 'Contact for Pricing',
        period: '4 Weeks Track',
        desc: 'Comprehensive training in executive presentation, stakeholder management, and assertiveness.',
        features: [
          'Four 1-on-1 private coaching sessions',
          'The Pyramid Principle presentation training',
          'Managing up & boundary setting frameworks',
          'Live meeting performance roleplays',
          'Promotion & achievement tracker template',
          'Priority email & WhatsApp mentor access'
        ],
        ctaText: 'Choose Professional',
        recommended: true
      },
      {
        tier: 'Premium',
        name: 'Comprehensive Leadership Accelerator',
        price: 'Contact for Pricing',
        period: '8 Weeks Intensive',
        desc: 'Full-spectrum executive development for ambitious professionals targeting leadership.',
        features: [
          'Eight dedicated 1-on-1 coaching sessions',
          '360° leadership evaluation simulation',
          'High-stakes negotiation coaching (compensation & title)',
          'Crisis communication & conflict resolution playbook',
          'Personalized leadership reputation blueprint',
          'Direct mentorship hotline for critical workplace meetings'
        ],
        ctaText: 'Contact for Premium',
        recommended: false
      }
    ],
    faqs: [
      { q: 'Who is this professional development service intended for?', a: 'It is tailored for students entering competitive corporate internships, fresh graduates starting full-time roles, and early-career professionals feeling overlooked for promotions.' },
      { q: 'How does organizational coaching differ from standard technical training?', a: 'Technical skills teach you how to do the job; professional development teaches you how to influence decision-makers, lead teams, and navigate corporate politics.' },
      { q: 'Can Dr. Sarah Jenkins help with specific workplace conflicts or performance issues?', a: 'Yes. Sessions are strictly confidential and frequently focus on de-escalating team tensions, managing challenging supervisors, and overcoming imposter syndrome.' },
      { q: 'Are sessions held individually or in cohorts?', a: 'All core advisory sessions are strictly 1-on-1 to protect confidentiality and tailor frameworks to your exact workplace situation.' }
    ]
  },

  // =========================================================================
  // SERVICE 4: CAREER COACHING & PLANNING
  // =========================================================================
  'career-coaching': {
    id: 'career-coaching',
    slug: 'career-coaching',
    title: '1-on-1 Career Direction & Aptitude Counselling',
    category: 'Strategic Navigation & Discovery',
    eyebrow: 'SERVICE 04 • STRATEGIC CLARITY & ROADMAPPING',
    headline: 'Find a Career Path That Feels Right for You.',
    headlineHtml: 'Find a Career Path That<br><em>Feels Right for You.</em>',
    heroLead: 'Systematically discover your natural cognitive strengths, explore high-growth market sectors, and build a customized 24-month career trajectory with an expert mentor.',
    heroImage: 'assets/images/collaborative-career-coaching-session.png',
    startingPrice: 'Contact for Pricing',
    duration: '4–6 Weeks',
    format: '1-on-1 Strategic Advisory',
    badge: 'Foundational Clarity',
    achieve: {
      headline: 'Stop Guessing Where You Belong. Build an Intentional Career.',
      headlineHtml: 'Stop Guessing Where You Belong.<br><em>Build an Intentional Career.</em>',
      lead: 'Modern employment offers endless choices but little direction. Our scientific framework aligns intrinsic motivations with verifiable hiring market demands.',
      points: [
        { icon: 'bi-compass', title: 'Uncover Your Natural Cognitive Strengths', desc: 'Identify your unfair advantage through scientific aptitude diagnostics and self-audits.' },
        { icon: 'bi-bar-chart-line', title: 'Evaluate Lucrative Industry Sectors', desc: 'Analyze real-world hiring trends, automation risks, and compensation curves across markets.' },
        { icon: 'bi-signpost-split', title: 'Eliminate Career Choice Paralysis', desc: 'Filter competing options down to a high-conviction primary target and backup trajectories.' },
        { icon: 'bi-calendar-check', title: 'Produce an Actionable 2-Year Roadmap', desc: 'Map out semester-by-semester skill certifications, internships, and networking targets.' },
        { icon: 'bi-person-check', title: 'Gain Ongoing Mentor Accountability', desc: 'Receive dedicated guidance that keeps you disciplined and focused on the right opportunities.' }
      ]
    },
    included: [
      { title: 'Vocational & Aptitude Profile Diagnostic', desc: 'Comprehensive assessment analyzing cognitive preferences, personality traits, and career motivators.' },
      { title: 'Industry & Sector Deconstruction Reports', desc: 'Tailored research briefs on 5 target verticals including compensation curves and hiring standards.' },
      { title: 'Degree-to-Market Translation Plan', desc: 'Strategic mapping converting theoretical university coursework into commercial value propositions.' },
      { title: 'Personalized 24-Month Execution Roadmap', desc: 'Quarter-by-quarter milestone guide covering skills, networking targets, and application timelines.' },
      { title: 'Target Employer Shortlist (Top 30)', desc: 'Curated list of tier-1 and high-growth firms matching your profile with hiring manager contacts.' },
      { title: 'Bi-Weekly Mentorship Strategy Calls', desc: 'Direct advisory sessions with your senior strategist for feedback and course correction.' }
    ],
    howItWorks: [
      { step: '01', title: 'Diagnostic Discovery', desc: 'Complete our vocational assessment and 1-on-1 intake reviewing your academic history.' },
      { step: '02', title: 'Aptitude & Strengths Audit', desc: 'Synthesize your intrinsic drivers, technical abilities, and work style into a core profile.' },
      { step: '03', title: 'Market Exploration', desc: 'Deep dive into 3 to 5 realistic industries, evaluating day-to-day work and salary ceilings.' },
      { step: '04', title: 'Milestone Roadmapping', desc: 'Build your concrete 24-month roadmap with defined internship and certification gates.' },
      { step: '05', title: 'Execution Launchpad', desc: 'Final review, employer shortlist activation, and introduction to domain mentors.' }
    ],
    coach: {
      name: 'Elena Rostova',
      role: 'Lead Student Career Strategist',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      intro: 'Former University Career Services Director and international educational consultant with 15+ years advising undergraduates, MBAs, and career switchers across the UK and North America.',
      profileUrl: 'about.html#our-people'
    },
    pricing: [
      {
        tier: 'Starter',
        name: 'Career Discovery Assessment',
        price: 'Contact for Pricing',
        period: '2 Weeks Sprint',
        desc: 'Ideal for students seeking rapid clarity between two or three competing degree paths.',
        features: [
          'Comprehensive aptitude & interests diagnostic',
          'Two 45-min strategic discovery sessions',
          'Industry viability & salary benchmark report',
          'Written summary of top 2 career directions',
          'Curated reading and skill resource list'
        ],
        ctaText: 'Enquire for Discovery',
        recommended: false
      },
      {
        tier: 'Professional',
        name: 'Personal Career Coaching Track',
        price: 'Contact for Pricing',
        period: '4 Weeks Track',
        desc: 'Our flagship personalized guidance track for students needing a full strategic roadmap.',
        features: [
          'Four 1-on-1 private strategy sessions',
          'Full 24-month semester milestone blueprint',
          'Target 30-company prioritized employer list',
          'Degree-to-industry translation positioning',
          'Resume alignment review with target roles',
          'Direct email advisory support between sessions'
        ],
        ctaText: 'Choose Professional',
        recommended: true
      },
      {
        tier: 'Premium',
        name: 'Extended Trajectory Blueprint',
        price: 'Contact for Pricing',
        period: '8 Weeks Intensive',
        desc: 'Comprehensive multi-stage advisory for students planning long-term competitive placement.',
        features: [
          'Eight dedicated 1-on-1 strategy sessions',
          'Multi-year academic, internship & graduate roadmap',
          'Alumni mentor introductions in target sectors',
          'Resume and LinkedIn optimization integration',
          'Quarterly accountability progress check-ins',
          'Priority direct phone and messaging access'
        ],
        ctaText: 'Contact for Premium',
        recommended: false
      }
    ],
    faqs: [
      { q: 'How does CareerSpring career coaching differ from standard university career centers?', a: 'University centers typically provide generic, one-size-fits-all advice. We offer dedicated, continuous 1-on-1 advisory with deep industry benchmarking backed by actual recruitment data.' },
      { q: 'Is this track helpful if I have no idea what I want to do?', a: 'Yes! That is exactly what this track is engineered for. We start with diagnostic self-assessment before exploring industries, removing the stress of having to choose blindly.' },
      { q: 'What deliverables will I walk away with?', a: 'You receive a completed diagnostic profile, an industry benchmarking analysis, a curated 30-company target list, and an actionable 24-month semester-by-semester execution roadmap.' }
    ]
  },

  // =========================================================================
  // SERVICE 5: COMMUNICATION & SOFT SKILLS
  // =========================================================================
  'communication-soft-skills': {
    id: 'communication-soft-skills',
    slug: 'communication-soft-skills',
    title: 'Communication & Workplace Soft Skills Mastery',
    category: 'Interpersonal & Speech Fluency',
    eyebrow: 'SERVICE 05 • EXECUTIVE PRESENTATION & SPEECH',
    headline: 'Speak With Clarity. Lead With Conviction.',
    headlineHtml: 'Speak With Authority,<br><em>Listen With Intent.</em>',
    heroLead: 'Hone commanding verbal articulation, concise email diplomacy, presentation skills, and the Pyramid Principle to stand out in corporate team environments.',
    heroImage: 'assets/images/learning-path-skills.jpg',
    startingPrice: 'Contact for Pricing',
    duration: '4–5 Weeks',
    format: 'Speech Labs & 1-on-1 Video Critiques',
    badge: 'Fluency & Poise',
    achieve: {
      headline: 'The Ability to Communicate Clearly Is Your Ultimate Multiplier.',
      headlineHtml: 'Precision, Diplomacy &<br><em>Active Persuasion.</em>',
      lead: 'Brilliant technical ideas mean nothing if you cannot articulate them persuasively to colleagues, clients, and senior leaders.',
      points: [
        { icon: 'bi-mic', title: 'Eliminate Verbal Fillers and Hesitation', desc: 'Overcome "umms", vocal fry, and rushing through structured speech drills.' },
        { icon: 'bi-easel', title: 'Master the Pyramid Principle for Slides', desc: 'Structure presentations so conclusions lead first, backed by logical supporting evidence.' },
        { icon: 'bi-chat-dots', title: 'Practice Assertive Yet Diplomatic Dialogue', desc: 'Speak up in senior meetings without coming across as aggressive or timid.' },
        { icon: 'bi-envelope', title: 'Draft Concise Executive Emails', desc: 'Write emails that busy senior leaders read and approve within 30 seconds.' },
        { icon: 'bi-heart-pulse', title: 'Develop Active Listening & Empathy', desc: 'Build trust and de-escalate tension across multidisciplinary teams.' }
      ]
    },
    included: [
      { title: 'Speech & Cadence Diagnostic Audio Audit', desc: 'Detailed breakdown of pacing, inflection, filler word frequency, and vocal clarity.' },
      { title: 'The Pyramid Principle Presentation Lab', desc: 'Framework-based structuring of presentations, elevator pitches, and project updates.' },
      { title: 'Corporate Writing & Email Templates', desc: 'Ready-to-use frameworks for status updates, escalations, and meeting agendas.' },
      { title: 'Live Impromptu Speaking Drills', desc: 'Real-time practice handling unexpected questions from executives without stumbling.' },
      { title: 'Body Posture & Virtual Presence Coaching', desc: 'Camera framing, eye contact, and non-verbal cues for video conferencing and boardrooms.' },
      { title: 'Weekly Personalized Practice Exercises', desc: 'Targeted recorded speaking homework with line-item mentor feedback.' }
    ],
    howItWorks: [
      { step: '01', title: 'Vocal Diagnostic', desc: 'Record a 3-minute baseline pitch to analyze tone, clarity, and unconscious speech patterns.' },
      { step: '02', title: 'Structure Frameworks', desc: 'Learn executive briefing models (Pyramid Principle, PREP framework, STAR format).' },
      { step: '03', title: 'Live Speech Drills', desc: 'Interactive practice sessions with real-time mentor coaching on voice modulation.' },
      { step: '04', title: 'Presentation Simulation', desc: 'Deliver an executive briefing simulation with challenging Q&A interruptions.' },
      { step: '05', title: 'Confidence Certification', desc: 'Final evaluation with documented before-and-after metrics and lifelong speaking habits.' }
    ],
    coach: {
      name: 'Dr. Sarah Jenkins',
      role: 'Student Mindset & Confidence Coach',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80',
      intro: 'Specialist in vocal dynamics and corporate persuasion with 14+ years coaching high-potential talent to speak with clarity and authority in executive boardrooms.',
      profileUrl: 'about.html#our-people'
    },
    pricing: [
      {
        tier: 'Starter',
        name: 'Vocal & Speech Polish',
        price: 'Contact for Pricing',
        period: '2 Weeks Lab',
        desc: 'Targeted speech calibration to eliminate filler words and build vocal confidence.',
        features: [
          'Initial speech & vocal habits audit',
          'Two 45-min speech coaching sessions',
          'Filler word reduction exercises',
          'Elevator pitch development template',
          'Audio recording feedback'
        ],
        ctaText: 'Enquire for Speech Polish',
        recommended: false
      },
      {
        tier: 'Professional',
        name: 'Executive Presentation Track',
        price: 'Contact for Pricing',
        period: '4 Weeks Track',
        desc: 'Comprehensive training in presentation design, public speaking, and impromptu Q&A.',
        features: [
          'Four 1-on-1 private coaching sessions',
          'The Pyramid Principle presentation structuring',
          'Live impromptu speaking drills',
          'Executive email and written memo guide',
          'Slide deck narrative storytelling review',
          'WhatsApp audio check-in feedback'
        ],
        ctaText: 'Choose Professional',
        recommended: true
      },
      {
        tier: 'Premium',
        name: 'Complete Workplace Communication',
        price: 'Contact for Pricing',
        period: '6 Weeks Intensive',
        desc: 'Full-spectrum communication mastery for candidates preparing for leadership roles.',
        features: [
          'Six dedicated 1-on-1 coaching sessions',
          'High-stakes stakeholder persuasion coaching',
          'Difficult conversation & negotiation roleplays',
          'Virtual presence and body posture coaching',
          'Custom communication playbook for target firm',
          'Priority mentor access before key presentations'
        ],
        ctaText: 'Contact for Premium',
        recommended: false
      }
    ],
    faqs: [
      { q: 'Will this help if English is not my first language?', a: 'Yes. We work extensively with international students, focusing on cadence, clear articulation, and eliminating hesitation rather than erasing your natural accent.' },
      { q: 'How quickly can I expect to see improvements in my speaking?', a: 'Most students notice a dramatic reduction in filler words and increased composure within the first two sessions after understanding our structured breathing and pause techniques.' },
      { q: 'Do we practice with my real presentation slide decks?', a: 'Yes. In the Professional and Premium packages, you can bring actual university capstone or workplace presentations for line-by-line critique.' }
    ]
  },

  // =========================================================================
  // SERVICE 6: JOB READINESS TRAINING
  // =========================================================================
  'job-readiness-training': {
    id: 'job-readiness-training',
    slug: 'job-readiness-training',
    title: 'Job Readiness Training & Corporate Launchpad',
    category: 'Workplace Simulation & Placement',
    eyebrow: 'SERVICE 06 • CAMPUS PLACEMENT & RECRUITMENT PIPELINE',
    headline: 'Bridge the Gap Between University and Employment.',
    headlineHtml: 'Bridge the Gap From<br><em>Campus to Corporate.</em>',
    heroLead: 'Prepare for competitive campus hiring pipelines with prioritized employer shortlists, proactive networking scripts, and corporate onboarding playbooks.',
    heroImage: 'assets/images/learning-path-prep.jpg',
    startingPrice: 'Contact for Pricing',
    duration: '6–8 Weeks',
    format: 'Placement Sprints & 1-on-1 Mentorship',
    badge: 'Placement Accelerator',
    achieve: {
      headline: 'Transition Seamlessly From Classroom Theory to Corporate Execution.',
      headlineHtml: 'Practical Corporate Competence<br><em>From Day One.</em>',
      lead: 'Landing top graduate roles requires more than submitting resumes into online portals. We teach you how to build a strategic pipeline that produces interviews.',
      points: [
        { icon: 'bi-funnel', title: 'Build a 30-Company Prioritized Target Pipeline', desc: 'Categorize employers into Reach, Target, and Safety tiers with verified hiring calendars.' },
        { icon: 'bi-send-check', title: 'Master Direct Referral Outreach Scripts', desc: 'Reach out to alumni and managers on LinkedIn with messages that receive 40%+ reply rates.' },
        { icon: 'bi-kanban', title: 'Operate in Agile Sprint Environments', desc: 'Familiarize yourself with Jira, Asana, Notion, and corporate ticketing frameworks.' },
        { icon: 'bi-trophy', title: 'Execute a Return-Offer Strategy for Interns', desc: 'Learn the exact behaviors that convert summer internships into full-time employment offers.' },
        { icon: 'bi-briefcase', title: 'Prepare for First 90 Days on the Job', desc: 'Build an onboarding success plan to earn fast credibility with senior management.' }
      ]
    },
    included: [
      { title: 'Target 30-Company Pipeline Database', desc: 'Curated list of hiring firms aligned with your discipline with application deadlines.' },
      { title: 'Cold Outreach & LinkedIn Referral Templates', desc: 'Tested messaging scripts tailored for alumni, recruiters, and engineering managers.' },
      { title: 'Corporate Tooling & Agile Fundamentals', desc: 'Practical walkthroughs of enterprise collaboration and sprint management platforms.' },
      { title: 'Application Tracking & Follow-up Cadence', desc: 'Structured system to manage 50+ applications without dropping communication balls.' },
      { title: 'Intern-to-Full-Time Conversion Playbook', desc: 'Strategies to stand out during internships and secure guaranteed return offers.' },
      { title: 'Weekly Application Review & Mentorship', desc: 'Ongoing feedback on live cover letters, outreach responses, and recruiter emails.' }
    ],
    howItWorks: [
      { step: '01', title: 'Pipeline Definition', desc: 'Build your customized target employer list categorizing firms by hiring cycle and criteria.' },
      { step: '02', title: 'Asset Preparation', desc: 'Tailor your resume, portfolio, and outreach messages for your top 10 target companies.' },
      { step: '03', title: 'Network Activation', desc: 'Deploy targeted outreach to university alumni and industry contacts to generate internal referrals.' },
      { step: '04', title: 'Application Sprints', desc: 'Execute structured weekly application rounds with mentor tracking and optimization.' },
      { step: '05', title: 'Offer & Onboarding Strategy', desc: 'Evaluate competing offers, negotiate terms, and prepare your 90-day onboarding plan.' }
    ],
    coach: {
      name: 'Marcus Vance',
      role: 'Head of Interview Coaching & Skill Readiness',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      intro: 'Former Campus Talent Acquisition Director with deep relationships across top technology, finance, and engineering employers.',
      profileUrl: 'about.html#our-people'
    },
    pricing: [
      {
        tier: 'Starter',
        name: 'Corporate Foundations',
        price: 'Contact for Pricing',
        period: '3 Weeks Sprint',
        desc: 'Essential pipeline setup and networking scripts for active job seekers.',
        features: [
          'Target 15-company employer shortlist',
          'LinkedIn outreach and referral message templates',
          'Two 45-min strategy coaching sessions',
          'Application tracker spreadsheet setup',
          'Basic email review support'
        ],
        ctaText: 'Enquire for Foundations',
        recommended: false
      },
      {
        tier: 'Professional',
        name: 'Placement Accelerator Track',
        price: 'Contact for Pricing',
        period: '6 Weeks Track',
        desc: 'Our comprehensive placement coaching program to generate consistent interview invites.',
        features: [
          'Target 30-company prioritized pipeline',
          'Six 1-on-1 private strategy sessions',
          'Alumni referral generation strategy',
          'Weekly cover letter and application reviews',
          'Mock recruiter screening drill',
          'Ongoing messaging review via WhatsApp'
        ],
        ctaText: 'Choose Professional',
        recommended: true
      },
      {
        tier: 'Premium',
        name: 'Full Launchpad Fellowship',
        price: 'Contact for Pricing',
        period: '10 Weeks Comprehensive',
        desc: 'End-to-end placement mentorship from first application to final offer negotiation.',
        features: [
          'Ten dedicated 1-on-1 strategy sessions',
          'Full interview coaching and mock drills included',
          'Offer evaluation and compensation negotiation',
          'Internship-to-return-offer conversion coaching',
          'First 90 days onboarding roadmap',
          'Priority direct mentor hotline'
        ],
        ctaText: 'Contact for Premium',
        recommended: false
      }
    ],
    faqs: [
      { q: 'Is this track suitable if my campus placements have already ended?', a: 'Yes. Over 60% of our candidates use our off-campus referral strategy to generate interviews at companies that do not visit their universities.' },
      { q: 'How effective are cold outreach messages on LinkedIn?', a: 'Our tested alumni-outreach frameworks average a 38% response rate, far exceeding standard cold messaging because we focus on genuine shared affinity.' },
      { q: 'What happens if I receive multiple competing offers?', a: 'We guide you through offer comparison, corporate reputation analysis, and competitive salary negotiation scripts to maximize your package.' }
    ]
  },

  // =========================================================================
  // SERVICE 7: CAREER PLANNING & HIGHER EDUCATION
  // =========================================================================
  'career-planning-guidance': {
    id: 'career-planning-guidance',
    slug: 'career-planning-guidance',
    title: 'Strategic Career Planning & Higher Ed Admissions',
    category: 'Admissions & Trajectory Planning',
    eyebrow: 'SERVICE 07 • GRADUATE ADMISSIONS & SCHOLARSHIPS',
    headline: 'A Clear Blueprint for Your Higher Education & Milestones.',
    headlineHtml: 'Strategic Planning for<br><em>Long-Term Trajectory.</em>',
    heroLead: 'Target elite graduate programs, top MBA institutions, and prestigious international universities with comprehensive portfolio planning and essay mentorship.',
    heroImage: 'assets/images/learning-path-direction.jpg',
    startingPrice: 'Contact for Pricing',
    duration: '8–10 Weeks',
    format: 'Essay Mentorship & Admissions Advisory',
    badge: 'Admissions Advisory',
    achieve: {
      headline: 'Transform Your Academic Credentials Into Elite University Admissions.',
      headlineHtml: 'Clarity, Milestone Roadmaps &<br><em>Uncompromising Vision.</em>',
      lead: 'Securing admission and scholarships at top-tier institutions requires an authentic personal narrative that connects past coursework with future research and leadership impact.',
      points: [
        { icon: 'bi-mortarboard', title: 'Shortlist an Optimal 8-University Portfolio', desc: 'Balance dream, target, and safe institutions across the US, UK, Europe, and Asia.' },
        { icon: 'bi-pencil-square', title: 'Master Your Statement of Purpose (SOP)', desc: 'Iteratively write compelling personal statements that stand out to faculty review committees.' },
        { icon: 'bi-cash-coin', title: 'Target Merit Scholarships and Fellowships', desc: 'Identify institutional scholarships, research assistantships, and external grant opportunities.' },
        { icon: 'bi-person-badge', title: 'Strategize Letters of Recommendation', desc: 'Guide professors and managers on what specific achievements and attributes to highlight.' },
        { icon: 'bi-chat-left-quote', title: 'Ace Faculty and Admissions Interviews', desc: 'Prepare for academic and panel interviews with realistic university-specific simulations.' }
      ]
    },
    included: [
      { title: '8-University Portfolio Shortlisting', desc: 'Strategic analysis matching your GPA, test scores, and research interests to target programs.' },
      { title: 'Statement of Purpose (SOP) Iterative Editing', desc: 'Up to 4 rounds of line-by-line developmental and stylistic editing on your primary essay.' },
      { title: 'Diversity & Supplemental Essay Guides', desc: 'Frameworks and reviews for university-specific short answers and personal histories.' },
      { title: 'Academic CV / Resume Reconstruction', desc: 'Formatting your CV to academic standards emphasizing publications, projects, and honors.' },
      { title: 'Letter of Recommendation Strategy Brief', desc: 'Drafting bullet points and guidance packets for your recommending professors.' },
      { title: 'Admissions Interview Preparation Drill', desc: 'A 45-minute mock admissions interview with an advisor familiar with your target universities.' }
    ],
    howItWorks: [
      { step: '01', title: 'Profile Evaluation', desc: 'Assess academic transcripts, test scores, research publications, and career ambitions.' },
      { step: '02', title: 'University Selection', desc: 'Build a balanced shortlist of 8 programs across dream, target, and safety tiers.' },
      { step: '03', title: 'Narrative Architecture', desc: 'Brainstorm core themes for your Statement of Purpose (SOP) connecting past to future.' },
      { step: '04', title: 'Iterative Essay Editing', desc: 'Multiple rounds of structural, grammatical, and thematic polish until essays shine.' },
      { step: '05', title: 'Application Submission', desc: 'Final application dossier review, submission verification, and scholarship tracking.' }
    ],
    coach: {
      name: 'Elena Rostova',
      role: 'Lead Student Career Strategist',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      intro: 'Former University Admissions Advisor with 15+ years guiding students into Ivy League, Russell Group, and European institutions with over $2M in awarded scholarships.',
      profileUrl: 'about.html#our-people'
    },
    pricing: [
      {
        tier: 'Starter',
        name: 'Admissions Strategy & Review',
        price: 'Contact for Pricing',
        period: '3 Weeks Sprint',
        desc: 'Ideal for students with drafted essays who need an expert admissions review.',
        features: [
          'Balanced 5-university shortlist evaluation',
          'Comprehensive review of primary Statement of Purpose',
          'Detailed line-item feedback and improvement notes',
          'Academic CV formatting critique',
          'Two 45-min strategy consultations'
        ],
        ctaText: 'Enquire for Admissions Review',
        recommended: false
      },
      {
        tier: 'Professional',
        name: 'Complete Application Mentorship',
        price: 'Contact for Pricing',
        period: '8 Weeks Track',
        desc: 'Full-service guidance from university selection through essay drafting and submission.',
        features: [
          '8-university customized portfolio shortlist',
          'Four revision rounds on primary Statement of Purpose',
          'Up to 3 university supplemental essay reviews',
          'Academic CV full restructuring',
          'Letter of recommendation guidance brief',
          'One 45-min mock admissions interview'
        ],
        ctaText: 'Choose Professional',
        recommended: true
      },
      {
        tier: 'Premium',
        name: 'Elite Fellowship & Scholarship Track',
        price: 'Contact for Pricing',
        period: '12 Weeks Comprehensive',
        desc: 'For students targeting top-10 global universities and competitive scholarship grants.',
        features: [
          'Unlimited essay revisions across up to 10 programs',
          'Merit scholarship and assistantship essay coaching',
          'Two full mock admissions interview drills',
          'Direct mentorship support through decision day',
          'Waitlist strategy and appeal assistance',
          'Priority 24-hour turnaround on essay drafts'
        ],
        ctaText: 'Contact for Premium',
        recommended: false
      }
    ],
    faqs: [
      { q: 'Which countries and universities do you cover?', a: 'We specialize in Master’s, MBA, and PhD admissions for universities in the United States, United Kingdom, Canada, Germany, Netherlands, and Singapore.' },
      { q: 'Do you write the essays for the student?', a: 'No, writing essays on behalf of a student violates academic integrity codes. We provide developmental editing, brainstorming frameworks, and line-by-line feedback to make your authentic voice shine.' },
      { q: 'Can you help with scholarship applications?', a: 'Yes. The Professional and Premium tracks include scholarship essay guidance, highlighting research potential and financial need effectively.' }
    ]
  },

  // =========================================================================
  // SERVICE 8: PERSONAL BRANDING & LINKEDIN
  // =========================================================================
  'personal-branding-linkedin': {
    id: 'personal-branding-linkedin',
    slug: 'personal-branding-linkedin',
    title: 'Personal Branding & LinkedIn Career Guidance',
    category: 'Digital Authority & Inbound Discovery',
    eyebrow: 'SERVICE 08 • DIGITAL REPUTATION & THOUGHT LEADERSHIP',
    headline: 'Attract High-Value Career Opportunities Inbound.',
    headlineHtml: 'Your Professional Story,<br><em>Engineered for Visibility.</em>',
    heroLead: 'Build an authoritative digital presence, optimize your LinkedIn profile for recruiter discovery algorithms, and engage decision-makers to attract unadvertised corporate mandates.',
    heroImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    startingPrice: 'Contact for Pricing',
    duration: '3–4 Weeks',
    format: 'Profile Optimization & 1-on-1 Content Strategy',
    badge: 'Digital Authority',
    achieve: {
      headline: 'The Best Opportunities Never Appear on Public Job Boards.',
      headlineHtml: 'Command Attention in the<br><em>Modern Talent Marketplace.</em>',
      lead: 'Executive recruiters rely heavily on LinkedIn search algorithms. We transform your profile from a passive resume into an active inbound opportunity magnet.',
      points: [
        { icon: 'bi-search', title: 'Rank at the Top of Recruiter Searches', desc: 'Optimize headline, skills, and experience sections for LinkedIn’s search indexing algorithms.' },
        { icon: 'bi-file-earmark-person', title: 'Craft a Compelling "About" Narrative', desc: 'Write a hook-driven personal story that engages recruiters within the first 3 lines.' },
        { icon: 'bi-newspaper', title: 'Publish Authoritative Domain Insights', desc: 'Share project learnings, case analyses, and industry commentary that showcase expertise.' },
        { icon: 'bi-diagram-3', title: 'Connect With High-Level Decision Makers', desc: 'Deploy relationship-first connection notes that earn acceptance from directors and partners.' },
        { icon: 'bi-globe2', title: 'Build a Cohesive Digital Portfolio', desc: 'Align your GitHub, personal website, and LinkedIn into a consistent professional identity.' }
      ]
    },
    included: [
      { title: 'Complete LinkedIn Profile Audit & Rewrite', desc: 'Rewriting your headline, about summary, experience bullets, and skills section.' },
      { title: 'Recruiter Search Algorithm Optimization', desc: 'SEO keyword optimization ensuring your profile matches recruiter search filters.' },
      { title: 'Featured Section & Portfolio Curation', desc: 'Designing media carousels showcasing your capstones, awards, and certifications.' },
      { title: 'Content Creation & Publishing Strategy', desc: 'A 30-day content calendar with 5 customizable post templates for your discipline.' },
      { title: 'Executive Networking Outreach Scripts', desc: 'Tested messaging playbooks to connect with alumni, hiring managers, and founders.' },
      { title: '1-on-1 Personal Brand Consultation', desc: '45-minute live strategic session reviewing your digital footprint and inbound workflow.' }
    ],
    howItWorks: [
      { step: '01', title: 'Digital Audit', desc: 'Review your existing LinkedIn profile, Google search results, and portfolio links.' },
      { step: '02', title: 'Narrative Positioning', desc: 'Define your unique personal brand statement and core domain expertise pillars.' },
      { step: '03', title: 'Profile Overhaul', desc: 'Rewrite all sections with high-converting copy and algorithm-friendly keyword density.' },
      { step: '04', title: 'Content & Network Strategy', desc: 'Implement proven publishing cadences and connection workflows with decision-makers.' },
      { step: '05', title: 'Inbound Review', desc: 'Analyze profile views, search appearances, and inbound recruiter messages.' }
    ],
    coach: {
      name: 'David Thorne',
      role: 'Resume & Personal Branding Consultant',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
      intro: 'Digital brand strategist and former corporate recruiter who has helped over 500 professionals and graduates generate high-paying inbound offers through LinkedIn.',
      profileUrl: 'about.html#our-people'
    },
    pricing: [
      {
        tier: 'Starter',
        name: 'LinkedIn Profile Audit',
        price: 'Contact for Pricing',
        period: 'One-Time Review',
        desc: 'Ideal for candidates wanting an expert critique and optimization checklist.',
        features: [
          'Detailed profile audit report',
          'Headline and summary rewrite suggestions',
          'Core keyword checklist for target roles',
          'One 30-min strategy review call',
          'Standard 3-day turnaround'
        ],
        ctaText: 'Enquire for Profile Audit',
        recommended: false
      },
      {
        tier: 'Professional',
        name: 'Personal Brand Transformation',
        price: 'Contact for Pricing',
        period: '3 Weeks Track',
        desc: 'Our complete LinkedIn overhaul and inbound networking system.',
        features: [
          'Complete profile rewrite (Headline, About, Experience)',
          'Recruiter search algorithm (SEO) optimization',
          'Featured portfolio section curation',
          'Two 1-on-1 coaching consultations',
          'Executive outreach & networking scripts',
          '30-day post ideas and templates'
        ],
        ctaText: 'Choose Professional',
        recommended: true
      },
      {
        tier: 'Premium',
        name: 'Authority & Inbound Architecture',
        price: 'Contact for Pricing',
        period: '6 Weeks Intensive',
        desc: 'Comprehensive personal branding, thought leadership, and inbound recruiter funnel.',
        features: [
          'Full LinkedIn, GitHub, and portfolio site alignment',
          'Four 1-on-1 brand strategy sessions',
          'Ghostwritten thought-leadership post series (3 articles)',
          'Direct network introductions to target industry contacts',
          'Inbound recruiter response playbook & screening prep',
          'Priority WhatsApp advisory support'
        ],
        ctaText: 'Contact for Premium',
        recommended: false
      }
    ],
    faqs: [
      { q: 'Will optimizing my LinkedIn profile really attract recruiter messages?', a: 'Yes. Recruiter search tools sort candidates by keyword relevance, profile completeness, and activity. Our clients typically see a 3x to 5x increase in weekly recruiter search appearances.' },
      { q: 'Do I need to post content every day to have a good personal brand?', a: 'No. Quality consistently outperforms quantity. We teach a sustainable cadence of 1 or 2 high-value, insight-driven posts per week.' },
      { q: 'Can I keep my job search confidential from my current employer or college?', a: 'Yes. We show you the exact LinkedIn privacy and visibility settings to broadcast readiness to third-party recruiters while concealing it from your current organization.' }
    ]
  }
};

// Aliases mapping alternate URL slugs to canonical keys
const SLUG_ALIASES = {
  'resume-building': 'resume-building-guidance',
  'resume-building-ats-guidance': 'resume-building-guidance',
  'interview-mastery': 'interview-preparation',
  'interview-mastery-coaching': 'interview-preparation',
  'workplace-communication': 'professional-development',
  'workplace-communication-presence': 'professional-development',
  'career-direction': 'career-coaching',
  'career-direction-counselling': 'career-coaching',
  'career-counseling': 'career-coaching',
  'communication-skills': 'communication-soft-skills',
  'communication-soft-skills-mastery': 'communication-soft-skills',
  'skill-development': 'communication-soft-skills',
  'job-readiness': 'job-readiness-training',
  'internship-support': 'job-readiness-training',
  'career-planning': 'career-planning-guidance',
  'higher-education-admissions': 'career-planning-guidance',
  'personal-branding': 'personal-branding-linkedin',
  'personal-branding-linkedin-guidance': 'personal-branding-linkedin',
  'professional-growth': 'personal-branding-linkedin'
};

// Main Controller
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var serviceData = resolveServiceData();
    renderServiceDetail(serviceData);
    initDetailAccordion();
    initConsultationModal(serviceData);
  });

  /**
   * Resolve service data from URL query params or path fallback
   */
  function resolveServiceData() {
    var urlParams = new URLSearchParams(window.location.search);
    var rawSlug = urlParams.get('slug');

    // Fallback: Check pathname (e.g., /services/resume-building-guidance)
    if (!rawSlug) {
      var pathParts = window.location.pathname.split('/').filter(Boolean);
      var lastPart = pathParts[pathParts.length - 1];
      if (lastPart && !lastPart.includes('.html')) {
        rawSlug = lastPart;
      }
    }

    var normalizedSlug = rawSlug ? rawSlug.toLowerCase().trim() : 'resume-building-guidance';
    var canonicalKey = SLUG_ALIASES[normalizedSlug] || normalizedSlug;
    var baseData = SERVICES_DETAIL_DATA[canonicalKey] || SERVICES_DETAIL_DATA['resume-building-guidance'];

    // Clone data so we can apply dynamic query overrides safely
    var resolved = JSON.parse(JSON.stringify(baseData));

    // Dynamic query overrides for title and image
    var overrideName = urlParams.get('name');
    var overrideImg = urlParams.get('img');

    if (overrideName && overrideName.trim()) {
      resolved.title = decodeURIComponent(overrideName).trim();
    }
    if (overrideImg && overrideImg.trim()) {
      resolved.heroImage = decodeURIComponent(overrideImg).trim();
    }

    return resolved;
  }

  /**
   * Populate all 8 sections in the DOM
   */
  function renderServiceDetail(data) {
    // 1. Page Title & Breadcrumb
    document.title = data.title + ' – CareerSpring Services';
    var breadcrumbTitle = document.getElementById('service-breadcrumb-title');
    if (breadcrumbTitle) breadcrumbTitle.textContent = data.title;

    // 2. Section 01: Hero
    setElemText('hero-service-eyebrow', data.eyebrow);
    setElemHtml('hero-service-title', data.headlineHtml || formatTwoLineHeading(data.headline));
    setElemText('hero-service-lead', data.heroLead);
    setElemText('hero-starting-price', data.startingPrice);
    setElemText('hero-stat-duration', data.duration);
    setElemText('hero-stat-format', data.format);

    var heroImg = document.getElementById('hero-service-img');
    if (heroImg) {
      heroImg.src = data.heroImage;
      heroImg.alt = data.title;
    }

    // 3. Section 02: What This Service Helps You Achieve
    setElemHtml('achieve-section-title', (data.achieve && data.achieve.headlineHtml) || formatTwoLineHeading(data.achieve.headline));
    setElemText('achieve-section-lead', data.achieve.lead);
    var achieveGrid = document.getElementById('achieve-points-grid');
    if (achieveGrid && data.achieve.points) {
      achieveGrid.innerHTML = data.achieve.points.map(function (pt) {
        return '<div class="achieve-point-card">' +
                 '<div class="achieve-icon-wrap"><i class="bi ' + pt.icon + '"></i></div>' +
                 '<div class="achieve-point-content">' +
                   '<h4 class="achieve-point-title">' + pt.title + '</h4>' +
                   '<p class="achieve-point-desc">' + pt.desc + '</p>' +
                 '</div>' +
               '</div>';
      }).join('');
    }

    // 4. Section 03: What's Included In This Service
    var includedGrid = document.getElementById('included-deliverables-grid');
    if (includedGrid && data.included) {
      includedGrid.innerHTML = data.included.map(function (item, idx) {
        return '<div class="included-card">' +
                 '<div class="included-header">' +
                   '<div class="included-badge-num">0' + (idx + 1) + '</div>' +
                   '<i class="bi bi-check-circle-fill included-check-icon"></i>' +
                 '</div>' +
                 '<h4 class="included-card-title">' + item.title + '</h4>' +
                 '<p class="included-card-desc">' + item.desc + '</p>' +
               '</div>';
      }).join('');
    }

    // 5. Section 04: How It Works
    var processTimeline = document.getElementById('how-it-works-timeline');
    if (processTimeline && data.howItWorks) {
      processTimeline.innerHTML = data.howItWorks.map(function (st) {
        return '<div class="process-stage-card">' +
                 '<div class="process-node-circle">' + st.step + '</div>' +
                 '<h4 class="process-stage-title">' + st.title + '</h4>' +
                 '<p class="process-stage-desc">' + st.desc + '</p>' +
               '</div>';
      }).join('');
    }

    // 6. Section 05: Meet Your Coach
    if (data.coach) {
      setElemText('coach-name', data.coach.name);
      setElemText('coach-role', data.coach.role);
      setElemText('coach-intro', data.coach.intro);
      var coachImg = document.getElementById('coach-img');
      if (coachImg) {
        coachImg.src = data.coach.image;
        coachImg.alt = data.coach.name;
      }
      var coachLink = document.getElementById('coach-profile-link');
      if (coachLink) {
        coachLink.href = data.coach.profileUrl || 'about.html#our-people';
      }
    }

    // 7. Section 06: Pricing & Packages
    var pricingGrid = document.getElementById('pricing-packages-grid');
    if (pricingGrid && data.pricing) {
      pricingGrid.innerHTML = data.pricing.map(function (pkg) {
        var isRec = pkg.recommended;
        var badgeHtml = isRec ? '<div class="pricing-popular-badge"><i class="bi bi-star-fill me-1"></i> Popular Choice</div>' : '';
        var cardClass = 'pricing-package-card' + (isRec ? ' featured-tier' : '');
        var featuresList = pkg.features.map(function (f) {
          return '<li><i class="bi bi-check2 text-terracotta"></i> <span>' + f + '</span></li>';
        }).join('');

        return '<div class="' + cardClass + '">' +
                 badgeHtml +
                 '<div class="pricing-card-header">' +
                   '<span class="pricing-tier-tag">' + pkg.tier + '</span>' +
                   '<h3 class="pricing-package-name">' + pkg.name + '</h3>' +
                   '<p class="pricing-package-desc">' + pkg.desc + '</p>' +
                 '</div>' +
                 '<div class="pricing-price-box">' +
                   '<div class="pricing-amount">' + pkg.price + '</div>' +
                   '<div class="pricing-period">' + pkg.period + '</div>' +
                 '</div>' +
                 '<ul class="pricing-features-list">' +
                   featuresList +
                 '</ul>' +
                 '<div class="pricing-card-footer">' +
                   '<button type="button" class="cs-btn ' + (isRec ? 'cs-btn-terracotta' : 'cs-btn-outline') + ' w-100" ' +
                     'data-open-modal="consultation" data-package="' + pkg.name + '" data-service="' + data.title + '">' +
                     '<span>' + pkg.ctaText + '</span>' +
                     '<i class="bi bi-arrow-right"></i>' +
                   '</button>' +
                 '</div>' +
               '</div>';
      }).join('');
    }

    // 8. Section 07: Frequently Asked Questions
    var faqAccordion = document.getElementById('service-faq-accordion');
    if (faqAccordion && data.faqs) {
      faqAccordion.innerHTML = data.faqs.map(function (faq, idx) {
        var isActive = idx === 0 ? ' active' : '';
        var isExpanded = idx === 0 ? 'true' : 'false';
        return '<div class="accordion-item-cs' + isActive + '">' +
                 '<button class="accordion-header-cs" aria-expanded="' + isExpanded + '">' +
                   '<span>' + faq.q + '</span>' +
                   '<span class="accordion-toggle-icon"><i class="bi bi-chevron-down"></i></span>' +
                 '</button>' +
                 '<div class="accordion-body-cs">' +
                   '<p>' + faq.a + '</p>' +
                 '</div>' +
               '</div>';
      }).join('');
    }
  }

  function setElemText(id, text) {
    var el = document.getElementById(id);
    if (el && text) el.textContent = text;
  }

  /**
   * FAQ Accordion Handler
   */
  function initDetailAccordion() {
    var accordion = document.getElementById('service-faq-accordion');
    if (!accordion) return;

    accordion.addEventListener('click', function (e) {
      var header = e.target.closest('.accordion-header-cs');
      if (!header) return;

      var currentItem = header.closest('.accordion-item-cs');
      var isActive = currentItem.classList.contains('active');

      accordion.querySelectorAll('.accordion-item-cs').forEach(function (item) {
        item.classList.remove('active');
        var btn = item.querySelector('.accordion-header-cs');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        currentItem.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
      }
    
  function setElemHtml(id, html) {
    var el = document.getElementById(id);
    if (el && html) el.innerHTML = html;
  }

  function formatTwoLineHeading(text) {
    if (!text) return '';
    if (text.includes('<br>') || text.includes('<em>')) return text;
    var parts = text.split(/\s*[-•|]\s*|\.\s+|\s+&\s+/);
    if (parts.length >= 2 && parts[0].length >= 8) {
      return parts[0].trim() + '<br><em>' + parts.slice(1).join(' ').trim() + '</em>';
    }
    var words = text.split(' ');
    if (words.length <= 3) return text;
    var mid = Math.ceil(words.length / 2);
    return words.slice(0, mid).join(' ') + '<br><em>' + words.slice(mid).join(' ') + '</em>';
  }

  });
  }

  /**
   * Consultation Modal Integration with Selected Package Pre-fill
   */
  function initConsultationModal(serviceData) {
    var modal = document.getElementById('consultation-modal');
    if (!modal) return;

    var openButtons = document.querySelectorAll('[data-open-modal="consultation"]');
    var closeButtons = modal.querySelectorAll('[data-close-modal]');
    var form = document.getElementById('consultation-booking-form');
    var successMsg = document.getElementById('modal-booking-success');

    function openModalWithPackage(pkgName) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';

      var select = document.getElementById('client-program');
      var notes = document.getElementById('client-notes');

      if (select) {
        // Map service title to select option
        var matched = false;
        for (var i = 0; i < select.options.length; i++) {
          if (serviceData.title.toLowerCase().includes(select.options[i].text.toLowerCase()) ||
              select.options[i].text.toLowerCase().includes(serviceData.category.toLowerCase())) {
            select.selectedIndex = i;
            matched = true;
            break;
          }
        }
        if (!matched && select.options.length > 1) {
          select.selectedIndex = 1;
        }
      }

      if (notes && pkgName) {
        notes.value = 'Interested in Package: ' + pkgName + ' for ' + serviceData.title;
      }
    }

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      if (form) {
        setTimeout(function () {
          form.reset();
          form.style.display = 'block';
          if (successMsg) successMsg.classList.remove('active');
        }, 300);
      }
    }

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-open-modal="consultation"]');
      if (btn) {
        e.preventDefault();
        var pkg = btn.getAttribute('data-package') || '';
        openModalWithPackage(pkg);
      }
    });

    closeButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        closeModal();
      });
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        form.style.display = 'none';
        if (successMsg) successMsg.classList.add('active');
      });
    }
  }

})();
