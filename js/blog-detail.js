/**
 * CareerSpring Knowledge Magazine - Blog Data & Controller
 * Powers dynamic article rendering on blog-detail.html and provides
 * articles data for blog.html listing, category filters, and search.
 */

const BLOG_ARTICLES_DATA = {
  '1': {
    id: '1',
    slug: 'how-to-choose-career-path',
    category: 'Career Guidance',
    categorySlug: 'career-guidance',
    title: 'How to Choose the Right Career Path When You Feel Completely Undecided',
    date: 'March 15, 2026',
    readTime: '8 min read',
    author: {
      name: 'Dr. Sarah Jenkins',
      role: 'Head of Career Psychology & Higher Ed Advisory',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
    },
    heroImage: 'assets/images/learning-path-direction.jpg',
    excerpt: 'Navigating conflicting advice from family, faculty, and peer circles can feel paralyzing. Here is our 4-stage framework for identifying your real strengths, testing industry assumptions, and making high-conviction decisions without premature specialization.',
    takeaways: [
      'Separate genuine intellectual curiosities from peer-driven prestige expectations.',
      'Deploy the "3-Conversations Rule" before locking into postgraduate degrees or corporate schemes.',
      'Recognize that early career paths are iterative scaffolds, not irreversible 40-year life sentences.',
      'Evaluate entry-level roles by rate of skill compounding rather than initial brand perception alone.'
    ],
    contentHtml: `
      <p class="article-lead">Every year, thousands of capable students find themselves frozen at the same existential crossroads: <em>"Everyone else seems to have their entire five-year plan figured out, but I have no clear direction."</em> The secret nobody shares on LinkedIn is that almost nobody actually has it mapped out—they simply make directional bets and adjust along the way.</p>
      
      <h2>1. The Illusion of the "One True Calling"</h2>
      <p>Modern career anxiety often stems from the myth that there exists a single pre-destined career perfectly matched to your personality. In reality, career satisfaction is cultivated through competence, autonomy, and impact. When you develop rare and valuable skills, you earn the agency to shape your working life to your values.</p>
      
      <blockquote>
        "Don't wait for blinding passion to strike before taking action. Action generates feedback, feedback builds mastery, and mastery breeds genuine career passion."
      </blockquote>

      <h2>2. The 3-Conversations Testing Framework</h2>
      <p>Before committing to expensive certifications or 24-month master's degrees, conduct low-stakes discovery experiments. Reach out to three professionals currently working in roles you think you might enjoy: one who graduated two years ago, one mid-level manager, and one senior director. Ask them:</p>
      <ul>
        <li>What does an average, unglamorous Tuesday morning look like on your calendar?</li>
        <li>What surprised you most about the actual day-to-day work vs. what university prepared you for?</li>
        <li>If you were starting again today at 21, what specific skill would you prioritize building?</li>
      </ul>

      <h2>3. Treat Your Early Career as a Series of 2-Year Sprints</h2>
      <p>Your first job after graduation does not define your permanent identity. It provides foundational business acumen: learning how cross-functional teams communicate, how revenue is generated, and how project milestones are delivered. Focus on entering an environment that mentors you rigorously and rewards curiosity.</p>
    `,
    relatedIds: ['2', '3', '6']
  },

  '2': {
    id: '2',
    slug: 'perfect-fresher-resume',
    category: 'Resume Tips',
    categorySlug: 'resume-tips',
    title: 'The Perfect Fresher Resume: 6 Formatting Rules Recruiters Scan in 6 Seconds',
    date: 'March 18, 2026',
    readTime: '6 min read',
    author: {
      name: 'Elena Rostova',
      role: 'Partner, Executive Navigation & Placement Strategy',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80'
    },
    heroImage: 'assets/images/resume-mockup-showcase.jpg',
    excerpt: 'Corporate talent acquisition teams spend an average of six seconds on an initial resume review. Discover how to format academic coursework, projects, and internships into clean, ATS-compliant bullet points that secure human review.',
    takeaways: [
      'Replace vague duty descriptions with the Problem-Action-Result (PAR) formula.',
      'Eliminate multi-column tables, visual rating bars, and graphics that break Applicant Tracking Systems.',
      'Front-load technical keywords, capstone projects, and measurable quantitative outputs.',
      'Ensure standard single-page length with generous 0.65+ inch margins for visual scanning.'
    ],
    contentHtml: `
      <p class="article-lead">Recruiters do not read your resume top-to-bottom like a novel. They scan in an F-pattern: eye jumping across the top header, descending along the left margin of experience bullet points, and seeking immediate metric proof of competency.</p>

      <h2>1. The Problem With Graphic and Canva Resumes</h2>
      <p>Decorative dual-column templates featuring colored progress bars ("Java: 85%", "Leadership: 4.5/5") look aesthetically appealing in design portfolios, but they cause severe parsing errors inside enterprise ATS engines like Taleo, Workday, and Greenhouse. The system dumps your text into a scrambled block, leaving recruiters with broken data.</p>

      <h2>2. Crafting Bullet Points With the PAR Formula</h2>
      <p>Transform passive duty lists into persuasive achievement statements:</p>
      <ul>
        <li><strong>Before:</strong> "Responsible for assisting the marketing team with social media posts."</li>
        <li><strong>After:</strong> "Researched and drafted 14 technical LinkedIn articles, boosting student engagement by 38% and driving 420 event registrations across a 6-week campus drive."</li>
      </ul>

      <h2>3. Highlighting Academic Capstone Projects as Real Experience</h2>
      <p>When you have limited internship history, your final-year engineering capstone or business case competition <em>is</em> legitimate professional experience. Detail the architecture, the collaboration constraints, and the final deliverable with the same rigor as corporate work.</p>
    `,
    relatedIds: ['1', '8', '9']
  },

  '3': {
    id: '3',
    slug: 'mastering-star-technique',
    category: 'Interview Preparation',
    categorySlug: 'interview-prep',
    title: 'Mastering the STAR Technique: How to Answer Behavioral Interview Questions Without Rambling',
    date: 'March 12, 2026',
    readTime: '7 min read',
    author: {
      name: 'Marcus Vance',
      role: 'Head of Interview Coaching & Skill Readiness',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80'
    },
    heroImage: 'assets/images/mock-interview-session.jpg',
    excerpt: 'Questions like "Tell me about a time you handled conflict" or "Describe a project that failed" trigger intense anxiety. Learn the exact sentence-by-sentence pacing to deliver structured, high-impact responses under pressure.',
    takeaways: [
      'Allocate 70% of your spoken time to the Action and Result stages, not prolonged backstory.',
      'Quantify the positive outcome or the specific organizational lesson extracted from adversity.',
      'Prepare a flexible "Story Matrix" of 5 core career moments that can answer 20+ distinct questions.',
      'Avoid blaming teammates; frame challenges around systemic bottlenecks and collaborative resolution.'
    ],
    contentHtml: `
      <p class="article-lead">The single most common critique from hiring panels during campus and entry-level interviews is not a lack of intelligence—it is verbosity. Candidates spend three minutes explaining what class they were in and who assigned the project, leaving only thirty seconds for what they personally accomplished.</p>

      <h2>1. Pacing the STAR Blueprint (90–120 Seconds Total)</h2>
      <p>Keep your response tightly disciplined using this breakdown:</p>
      <ul>
        <li><strong>Situation (15 seconds):</strong> Contextualize the setting, team size, and stakes in two crisp sentences.</li>
        <li><strong>Task (15 seconds):</strong> Define the specific challenge or metric benchmark you were assigned to solve.</li>
        <li><strong>Action (45 seconds):</strong> The crucial core. Detail the exact tools, methodologies, and leadership interventions <em>you</em> executed.</li>
        <li><strong>Result (30 seconds):</strong> The measurable impact, metrics improved, and what the experience taught you about team dynamics.</li>
      </ul>

      <h2>2. What to Do When a Question Catches You Off Guard</h2>
      <p>Never rush into an answer immediately. Say with composure: <em>"That's a thoughtful question. Give me five seconds to select the most relevant example from my coursework."</em> That brief pause signals executive maturity and self-regulation rather than panic.</p>
    `,
    relatedIds: ['1', '4', '7']
  },

  '4': {
    id: '4',
    slug: 'college-to-corporate-leap',
    category: 'Student Life',
    categorySlug: 'student-life',
    title: 'The College-to-Corporate Leap: What First-Time Hires Wish They Knew on Day 1',
    date: 'March 8, 2026',
    readTime: '6 min read',
    author: {
      name: 'David Thorne',
      role: 'Managing Director, Advisory & Corporate Alliances',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    },
    heroImage: 'assets/images/why-choose-mentor-scene.jpg',
    excerpt: 'College evaluates you on exams with known rubrics and fixed deadlines. The workplace evaluates you on ambiguous problem-solving, stakeholder communication, and proactive ownership. Here is how to conquer your first 90 days.',
    takeaways: [
      'Master the art of the 15-minute question batch instead of pinging senior mentors every 4 minutes.',
      'Document everything: meeting action items, workflow logins, and unwritten team norms.',
      'Shift from "student mindset" (waiting for homework) to "owner mindset" (proposing solutions).',
      'Build relationships outside your immediate silo during informal coffee chats and lunch breaks.'
    ],
    contentHtml: `
      <p class="article-lead">Transitioning from the university campus to a full-time corporate role is one of the sharpest psychological shifts an ambitious graduate will navigate. In college, success is solitary: you study, sit for the test, and receive your grade. In business, success is inherently collaborative and often ambiguous.</p>

      <h2>1. Managing "The Ask": Don't Be a Slack Spammer</h2>
      <p>When you are stuck on a task, avoid firing off fragmented messages every time you hit an obstacle. Spend 20 minutes attempting to solve it yourself, write down what you tried and where you encountered a wall, and then ask for 10 minutes to review your findings. Senior managers love junior hires who bring preliminary solutions alongside their questions.</p>

      <h2>2. The First 90 Days Visibility Blueprint</h2>
      <p>Your goal in your first quarter is not to revolutionize the company. It is to demonstrate reliability, learn the team's operational rhythms, and become someone others can trust with zero oversight on small deliverables.</p>
    `,
    relatedIds: ['6', '8', '10']
  },

  '5': {
    id: '5',
    slug: 'breaking-career-plateaus',
    category: 'Career Guidance',
    categorySlug: 'career-guidance',
    title: 'The Modern Playbook for Breaking Through Mid-Career Plateaus & Accelerating Growth',
    date: 'March 4, 2026',
    readTime: '9 min read',
    author: {
      name: 'Elena Rostova',
      role: 'Partner, Executive Navigation & Placement Strategy',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80'
    },
    heroImage: 'assets/images/collaborative-career-coaching-session.png',
    excerpt: 'Why relying purely on hard technical execution stalls professional advancement after early promotions, and how deliberate positioning, executive presence, and commercial narrative unlock non-linear trajectory jumps.',
    takeaways: [
      'Execution gets you hired; narrative positioning and commercial literacy get you promoted.',
      'Build internal sponsorship across senior decision-makers who speak on your behalf in closed rooms.',
      'Cultivate an external market profile that generates inbound executive search opportunities.',
      'Recognize when your current organization has run out of runway for your ambitions.'
    ],
    contentHtml: `
      <p class="article-lead">Almost every high-performing professional hits the execution plateau. You worked long hours, delivered complex projects, and earned excellent performance reviews—yet when the next leadership tier opens up, someone with less technical depth but stronger executive presence gets the nod.</p>

      <h2>1. The Transition from Specialist to Commercial Leader</h2>
      <p>As you advance, the metric of your value changes. You are no longer judged on how fast you personally code, design, or audit. You are evaluated on how effectively you unblock cross-functional dependencies, manage risk, and align technical initiatives with corporate revenue targets.</p>
    `,
    relatedIds: ['1', '6', '10']
  },

  '6': {
    id: '6',
    slug: 'top-10-soft-skills-recruiters-seek',
    category: 'Skill Development',
    categorySlug: 'skill-development',
    title: 'Top 10 Soft Skills Tech & Finance Recruiters Look for Beyond Your Degree',
    date: 'February 28, 2026',
    readTime: '5 min read',
    author: {
      name: 'Dr. Sarah Jenkins',
      role: 'Head of Career Psychology & Higher Ed Advisory',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
    },
    heroImage: 'assets/images/learning-path-skills.jpg',
    excerpt: 'With technical frameworks evolving every 18 months, talent heads increasingly filter candidates by meta-skills: cognitive adaptability, verbal synthesis, emotional composure, and diplomatic disagreement.',
    takeaways: [
      'Verbal synthesis: Explaining intricate technical ideas to non-technical stakeholders in plain English.',
      'Constructive disagreement: Challenging project assumptions without attacking interpersonal trust.',
      'Time boundary stewardship: Prioritizing high-leverage outputs under tight resource limits.',
      'Active listening: Capturing unstated user requirements during client meetings.'
    ],
    contentHtml: `
      <p class="article-lead">In an era where AI tools can generate code boilerplates and financial model templates in seconds, the differentiator in candidate evaluation has decisively shifted to emotional intelligence, problem framing, and interpersonal poise.</p>

      <h2>1. The Ability to Synthesize Under Pressure</h2>
      <p>Can you summarize a 40-page quarterly report into three actionable bullets that a CEO can review in thirty seconds? That single skill separates individual contributors from emerging leaders.</p>
    `,
    relatedIds: ['3', '4', '7']
  },

  '7': {
    id: '7',
    slug: '2026-hiring-outlook-ai',
    category: 'Industry Insights',
    categorySlug: 'industry-insights',
    title: 'The 2026 Hiring Outlook: Emerging Roles, AI in Hiring, and What It Means for Graduates',
    date: 'February 24, 2026',
    readTime: '8 min read',
    author: {
      name: 'David Thorne',
      role: 'Managing Director, Advisory & Corporate Alliances',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    },
    heroImage: 'assets/images/Woman Climbing to Golden Success.png',
    excerpt: 'An evidence-backed look into how corporate talent acquisition systems are transforming: automated video screenings, prompt engineering literacy, and the rise of hybrid technical-commercial roles.',
    takeaways: [
      'How AI interview screening tools score eye contact, vocal cadence, and keyword frequency.',
      'The explosive demand for "hybrid talent" who bridge data science with domain business acumen.',
      'Why human networking and direct alumni referrals have become twice as potent as portal applications.',
      'Practical ways to demonstrate AI literacy in your portfolio without buzzword padding.'
    ],
    contentHtml: `
      <p class="article-lead">Hiring is not disappearing—it is polarizing. Routine, repetitive tasks are being automated, while high-agency roles that require contextual judgment, client empathy, and cross-functional orchestration are seeing unprecedented wage premiums.</p>

      <h2>1. Navigating AI Screening Algorithms</h2>
      <p>Companies are deploying conversational AI agents to conduct initial screening rounds. Candidates must understand how to speak clearly, frame structured answers, and ensure their spoken narratives include verified industry terminology.</p>
    `,
    relatedIds: ['2', '3', '5']
  },

  '8': {
    id: '8',
    slug: 'landing-internships-zero-experience',
    category: 'Student Life',
    categorySlug: 'student-life',
    title: 'How to Land High-Impact Summer Internships When You Have Zero Prior Experience',
    date: 'February 20, 2026',
    readTime: '6 min read',
    author: {
      name: 'Marcus Vance',
      role: 'Head of Interview Coaching & Skill Readiness',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80'
    },
    heroImage: 'assets/images/learning-path-prep.jpg',
    excerpt: 'The ultimate beginner dilemma: "Every internship requires experience, but how do I get experience without an internship?" Here is the alternative pathway using open-source contributions, spec work, and cold outreach.',
    takeaways: [
      'Build "Spec Projects" that solve actual friction points for your target companies.',
      'Engage university alumni on LinkedIn using curiosity-driven coffee chat requests.',
      'Contribute to open-source software or student community non-profits to establish public track records.',
      'Track 30 target employers across Reach, Match, and Safety tiers with organized deadlines.'
    ],
    contentHtml: `
      <p class="article-lead">Waiting for on-campus recruiters to knock on your classroom door is a passive strategy that limits your options. The most successful interns create their own luck by building public evidence of capability before anyone offers them a contract.</p>

      <h2>1. The "Spec Project" Superpower</h2>
      <p>Find a company you admire, inspect their mobile app, marketing campaign, or data reporting, and build an improved concept redesign or analysis. Send it to the relevant team lead with a respectful note: <em>"I noticed this optimization opportunity and built a proof-of-concept prototype. Hope this provides value to your sprint!"</em></p>
    `,
    relatedIds: ['2', '4', '9']
  },

  '9': {
    id: '9',
    slug: 'linkedin-optimization-for-students',
    category: 'Resume Tips',
    categorySlug: 'resume-tips',
    title: 'LinkedIn Optimization for Students: Turning Your University Profile into an Inbound Magnet',
    date: 'February 15, 2026',
    readTime: '6 min read',
    author: {
      name: 'Elena Rostova',
      role: 'Partner, Executive Navigation & Placement Strategy',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80'
    },
    heroImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'How to author an engaging headline that recruiters search for, write an authentic "About" story that highlights ambition without pretending to be a 20-year veteran, and showcase class projects effectively.',
    takeaways: [
      'Rewrite your headline from "Student at University X" to "[Target Role] Aspirant | [Core Skills] | [Key Project]".',
      'Curate a Featured section with slide decks, GitHub repositories, and article write-ups.',
      'Publish 1 high-value learning breakdown per week summarizing college workshops or book insights.',
      'Turn on "Open to Work" with precise recruiter-only visibility settings.'
    ],
    contentHtml: `
      <p class="article-lead">Most student LinkedIn profiles look completely abandoned: an awkward graduation selfie, a generic university title, and zero activity. With just 45 minutes of thoughtful curation, your profile can leap into the top 5% of candidate search queries in your discipline.</p>

      <h2>1. The Formula for a High-Converting Student Headline</h2>
      <p>Recruiter search filters query the Headline field heavily. Never waste it on a passive statement like "Student at City University". Use this structured syntax instead: <em>"Aspiring Product Analyst | Python, SQL & Tableau | Capstone Researcher on FinTech Adoption"</em>.</p>
    `,
    relatedIds: ['2', '8', '10']
  },

  '10': {
    id: '10',
    slug: 'negotiating-first-job-offer',
    category: 'Career Guidance',
    categorySlug: 'career-guidance',
    title: 'Negotiating Your First Job Offer: Respectful Scripts for Starting Compensation',
    date: 'February 10, 2026',
    readTime: '7 min read',
    author: {
      name: 'David Thorne',
      role: 'Managing Director, Advisory & Corporate Alliances',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    },
    heroImage: 'assets/images/why-choose-mentor-scene.jpg',
    excerpt: 'Contrary to widespread student fear, asking thoughtful questions about offer letters will not get your offer rescinded. Learn how to evaluate total compensation, ask for signing bonuses or relocation support, and negotiate gracefully.',
    takeaways: [
      'Always express sincere excitement and gratitude before raising commercial questions.',
      'Negotiate on total compensation: base salary, relocation stipend, learning budget, and review cycles.',
      'Use objective benchmark data from Glassdoor, Levels.fyi, and peer alumni rather than personal financial needs.',
      'Get all agreed modifications confirmed in writing within an updated offer addendum.'
    ],
    contentHtml: `
      <p class="article-lead">Receiving your first full-time offer is exhilarating. But the moment excitement settles, anxiety takes over: <em>"Should I accept immediately, or will they think I'm ungrateful if I negotiate?"</em> Professional companies expect mature candidates to review details thoroughly.</p>

      <h2>1. The "Excited but Thorough" Response Script</h2>
      <p>When the recruiter calls or emails with an offer, never accept on the spot. Reply: <em>"Thank you so much! I'm genuinely thrilled about this team and the role. I'd love to review the complete offer letter and benefits documentation over the next 48 hours before confirming my acceptance. Could you share the written packet?"</em></p>
    `,
    relatedIds: ['1', '4', '5']
  }
};

// Aliases mapping slug strings to article ids
const BLOG_SLUG_MAP = {};
Object.keys(BLOG_ARTICLES_DATA).forEach(function (id) {
  var article = BLOG_ARTICLES_DATA[id];
  BLOG_SLUG_MAP[article.slug] = id;
});

// Browser Controller
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var isDetailPage = document.body.classList.contains('blog-detail-body') || window.location.pathname.includes('blog-detail');
    if (isDetailPage) {
      renderBlogDetailPage();
    }
  });

  function resolveArticleData() {
    var params = new URLSearchParams(window.location.search);
    var idParam = params.get('id');
    var slugParam = params.get('slug');

    if (!idParam && !slugParam) {
      // Default page has static curated layout for Elena Rostova - The Modern Playbook
      return null;
    }

    var articleId = idParam || (slugParam && BLOG_SLUG_MAP[slugParam]) || '1';
    var article = BLOG_ARTICLES_DATA[articleId];
    return article;
  }

  function renderBlogDetailPage() {
    var article = resolveArticleData();
    if (!article) return;

    // Document title
    document.title = article.title + ' | CareerSpring Knowledge Magazine';

    // Breadcrumb
    var crumbEl = document.querySelector('.current-crumb');
    if (crumbEl) crumbEl.textContent = article.category;

    // Category badge
    var catBadge = document.querySelector('.article-cat-badge');
    if (catBadge) catBadge.textContent = article.category;

    // Title
    var titleEl = document.querySelector('.article-main-title');
    if (titleEl) titleEl.textContent = article.title;

    // Metadata (date & read time)
    var dateEl = document.querySelector('.article-pub-date');
    if (dateEl) dateEl.textContent = article.date;
    var readTimeEl = document.querySelector('.article-read-time');
    if (readTimeEl) readTimeEl.textContent = article.readTime;

    // Author
    var authorNameEl = document.querySelector('.article-author-name');
    if (authorNameEl) authorNameEl.textContent = article.author.name;
    var authorRoleEl = document.querySelector('.article-author-role');
    if (authorRoleEl) authorRoleEl.textContent = article.author.role;
    var authorImgEl = document.querySelector('.article-author-avatar');
    if (authorImgEl) {
      authorImgEl.src = article.author.avatar;
      authorImgEl.alt = article.author.name;
    }

    // Hero image
    var heroImgEl = document.querySelector('.article-featured-img');
    if (heroImgEl) {
      heroImgEl.src = article.heroImage;
      heroImgEl.alt = article.title;
    }

    // Takeaways
    var takeawaysContainer = document.querySelector('.article-takeaways-list');
    if (takeawaysContainer && article.takeaways) {
      takeawaysContainer.innerHTML = article.takeaways.map(function (item) {
        return '<li><i class="bi bi-check2-circle"></i><span>' + item + '</span></li>';
      }).join('');
    }

    // Body content
    var contentContainer = document.querySelector('.article-prose-content');
    if (contentContainer && article.contentHtml) {
      contentContainer.innerHTML = article.contentHtml;
    }

    // Related articles
    var relatedContainer = document.querySelector('.related-articles-grid');
    if (relatedContainer && article.relatedIds) {
      relatedContainer.innerHTML = article.relatedIds.map(function (relId) {
        var rel = BLOG_ARTICLES_DATA[relId];
        if (!rel) return '';
        return `
          <a href="blog-detail.html?id=${rel.id}" class="related-article-card">
            <div class="related-img-wrap">
              <img src="${rel.heroImage}" alt="${rel.title}" loading="lazy">
              <span class="related-cat-tag">${rel.category}</span>
            </div>
            <div class="related-body">
              <span class="related-time"><i class="bi bi-clock"></i> ${rel.readTime}</span>
              <h4 class="related-card-title">${rel.title}</h4>
              <span class="related-read-more">Read Story <i class="bi bi-arrow-right"></i></span>
            </div>
          </a>
        `;
      }).join('');
    }
  }

})();

  // =========================================================================
  // INTERACTIVE BLOG DETAIL CONTROLLER ENHANCEMENTS
  // =========================================================================
  document.addEventListener('DOMContentLoaded', function () {
    // 1. Reading Progress Bar
    var progressBar = document.getElementById('reading-progress-bar');
    if (progressBar) {
      window.addEventListener('scroll', function () {
        var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        var scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
      });
    }

    // 2. Table of Contents Scrollspy
    var tocItems = document.querySelectorAll('.toc-link-item');
    var trackedSections = [
      document.getElementById('section-execution-trap'),
      document.getElementById('section-three-levers'),
      document.getElementById('section-orchestrating-future'),
      document.getElementById('plateau-diagnostic')
    ];

    if (tocItems.length && trackedSections[0]) {
      window.addEventListener('scroll', function () {
        var scrollPos = window.scrollY + 160;
        trackedSections.forEach(function (sec, idx) {
          if (!sec) return;
          var top = sec.offsetTop;
          var height = sec.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            tocItems.forEach(function (item) { item.classList.remove('active'); });
            if (tocItems[idx]) tocItems[idx].classList.add('active');
          }
        });
      });
    }

    // 3. Interactive Plateau Diagnostic Tool
    var checkInputs = document.querySelectorAll('.diagnostic-check-input');
    var scoreDisplay = document.getElementById('diagnostic-score-display');
    if (checkInputs.length && scoreDisplay) {
      function updateDiagnosticScore() {
        var checkedCount = 0;
        checkInputs.forEach(function (inp) {
          var item = inp.closest('.diagnostic-check-item');
          if (inp.checked) {
            checkedCount++;
            if (item) item.classList.add('checked');
          } else {
            if (item) item.classList.remove('checked');
          }
        });

        if (checkedCount === 0) {
          scoreDisplay.textContent = '0 of 4 Signals Identified (Low Stagnation Risk)';
          scoreDisplay.style.color = '#4CAF50';
        } else if (checkedCount === 1) {
          scoreDisplay.textContent = '1 of 4 Signals Identified (Early Warning Signs)';
          scoreDisplay.style.color = '#E9A847';
        } else if (checkedCount === 2) {
          scoreDisplay.textContent = '2 of 4 Signals Identified (Moderate Career Plateau)';
          scoreDisplay.style.color = '#DE7958';
        } else {
          scoreDisplay.textContent = checkedCount + ' of 4 Signals Identified (Critical Plateau - Immediate Intervention Advised)';
          scoreDisplay.style.color = '#DE5A34';
        }
      }

      checkInputs.forEach(function (inp) {
        inp.addEventListener('change', updateDiagnosticScore);
      });
    }

    // 4. FAQ Accordion Toggles
    var faqItems = document.querySelectorAll('.faq-card-item');
    faqItems.forEach(function (item) {
      var btn = item.querySelector('.faq-header-btn');
      var body = item.querySelector('.faq-body-content');
      if (btn && body) {
        btn.addEventListener('click', function () {
          var isOpen = body.style.display !== 'none';
          body.style.display = isOpen ? 'none' : 'block';
          var icon = btn.querySelector('i');
          if (icon) {
            icon.className = isOpen ? 'bi bi-chevron-down' : 'bi bi-chevron-up';
          }
        });
      }
    });

    // 5. Social Share & Bookmark Buttons
    var copyBtn = document.getElementById('share-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        navigator.clipboard.writeText(window.location.href).then(function () {
          alert('Article link copied to clipboard!');
        }).catch(function () {
          alert('Article link: ' + window.location.href);
        });
      });
    }

    var bookmarkBtn = document.getElementById('bookmark-article-btn');
    if (bookmarkBtn) {
      bookmarkBtn.addEventListener('click', function () {
        var icon = bookmarkBtn.querySelector('i');
        if (icon) {
          var isSaved = icon.classList.contains('bi-bookmark-fill');
          icon.className = isSaved ? 'bi bi-bookmark' : 'bi bi-bookmark-fill text-terracotta';
          alert(isSaved ? 'Article removed from saved briefings.' : 'Article saved to your CareerSpring briefings!');
        }
      });
    }
  });
