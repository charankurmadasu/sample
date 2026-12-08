/**
 * CareerPath AI Service
 * ---------------------
 * Currently uses a structured local matching engine so the frontend works
 * out of the box with zero API keys.
 *
 * Future Gemini AI Integration:
 * Replace the body of `generateCareerPath(userProfile)` with a call to your
 * backend endpoint or the Gemini API (e.g., `@google/genai`) returning the
 * same `{ recommendations: CareerOption[] }` shape.
 */

export const CAREER_TRACKS = [
  {
    id: 'ai-ml-engineer',
    title: 'AI & Machine Learning Engineer',
    tagline: 'Build intelligent systems, LLM apps, and predictive models.',
    salaryRange: '$110k – $175k',
    demand: 'Very High',
    timeToReady: '4–6 months',
    keywords: [
      'ai',
      'machine learning',
      'ml',
      'deep learning',
      'python',
      'data',
      'math',
      'llm',
      'gemini',
      'nlp',
      'research',
      'automation',
      'computer science',
    ],
    keySkills: ['Python', 'PyTorch / TensorFlow', 'Prompt Engineering', 'LLMs & RAG', 'Linear Algebra'],
    roadmap: [
      {
        phase: 'Phase 1: Foundations',
        duration: 'Weeks 1–4',
        topics: [
          { id: 'ai-1', title: 'Python Programming & Data Structures', skill: 'Python', estHours: '12h' },
          { id: 'ai-2', title: 'Linear Algebra, Probability & Statistics', skill: 'Math', estHours: '10h' },
          { id: 'ai-3', title: 'Data Manipulation with NumPy & Pandas', skill: 'Data Prep', estHours: '8h' },
        ],
      },
      {
        phase: 'Phase 2: Core Machine Learning & AI',
        duration: 'Weeks 5–10',
        topics: [
          { id: 'ai-4', title: 'Supervised & Unsupervised Learning (Scikit-Learn)', skill: 'ML Core', estHours: '14h' },
          { id: 'ai-5', title: 'Neural Networks & Deep Learning Basics', skill: 'Deep Learning', estHours: '14h' },
          { id: 'ai-6', title: 'Generative AI, Gemini API & Prompt Engineering', skill: 'GenAI', estHours: '10h' },
        ],
      },
      {
        phase: 'Phase 3: Real-World Projects',
        duration: 'Weeks 11–16',
        topics: [
          { id: 'ai-7', title: 'Build a RAG Chatbot with Vector Databases', skill: 'Applied AI', estHours: '12h' },
          { id: 'ai-8', title: 'Model Evaluation, Deployment & FastAPI', skill: 'MLOps', estHours: '10h' },
        ],
      },
    ],
  },
  {
    id: 'fullstack-developer',
    title: 'Full-Stack Web Developer',
    tagline: 'Design and ship modern web applications from UI to database.',
    salaryRange: '$90k – $150k',
    demand: 'High',
    timeToReady: '3–5 months',
    keywords: [
      'web',
      'frontend',
      'backend',
      'full-stack',
      'fullstack',
      'javascript',
      'react',
      'node',
      'html',
      'css',
      'tailwind',
      'saas',
      'software',
      'app',
      'api',
    ],
    keySkills: ['React', 'JavaScript / TypeScript', 'Tailwind CSS', 'Node.js & APIs', 'SQL / Databases'],
    roadmap: [
      {
        phase: 'Phase 1: Web Foundations',
        duration: 'Weeks 1–4',
        topics: [
          { id: 'fs-1', title: 'Semantic HTML5, Modern CSS & Flexbox/Grid', skill: 'UI Basics', estHours: '10h' },
          { id: 'fs-2', title: 'JavaScript ES6+, Async/Await & DOM', skill: 'JavaScript', estHours: '14h' },
          { id: 'fs-3', title: 'Git, GitHub & Responsive Tailwind CSS', skill: 'Tooling', estHours: '8h' },
        ],
      },
      {
        phase: 'Phase 2: Frontend & Backend Core',
        duration: 'Weeks 5–10',
        topics: [
          { id: 'fs-4', title: 'React Components, Hooks & State Management', skill: 'React', estHours: '16h' },
          { id: 'fs-5', title: 'REST APIs with Node.js & Express', skill: 'Backend', estHours: '12h' },
          { id: 'fs-6', title: 'Database Design with PostgreSQL / MongoDB', skill: 'Databases', estHours: '10h' },
        ],
      },
      {
        phase: 'Phase 3: Production & Portfolio',
        duration: 'Weeks 11–14',
        topics: [
          { id: 'fs-7', title: 'Authentication, Security & Cloud Deployment', skill: 'Deployment', estHours: '10h' },
          { id: 'fs-8', title: 'Ship a Full-Stack SaaS Capstone Project', skill: 'Portfolio', estHours: '16h' },
        ],
      },
    ],
  },
  {
    id: 'data-scientist',
    title: 'Data Analyst & Data Scientist',
    tagline: 'Turn raw datasets into actionable business insights and forecasts.',
    salaryRange: '$85k – $140k',
    demand: 'High',
    timeToReady: '3–5 months',
    keywords: [
      'data',
      'analytics',
      'sql',
      'python',
      'excel',
      'business',
      'statistics',
      'visualization',
      'tableau',
      'power bi',
      'finance',
      'insights',
    ],
    keySkills: ['SQL', 'Python (Pandas)', 'Data Visualization', 'Statistics & A/B Testing', 'Storytelling'],
    roadmap: [
      {
        phase: 'Phase 1: Data Foundations',
        duration: 'Weeks 1–4',
        topics: [
          { id: 'ds-1', title: 'SQL Queries, Joins & Aggregations', skill: 'SQL', estHours: '12h' },
          { id: 'ds-2', title: 'Spreadsheets & Exploratory Data Analysis', skill: 'Analysis', estHours: '8h' },
          { id: 'ds-3', title: 'Descriptive & Inferential Statistics', skill: 'Statistics', estHours: '10h' },
        ],
      },
      {
        phase: 'Phase 2: Visualization & Modeling',
        duration: 'Weeks 5–9',
        topics: [
          { id: 'ds-4', title: 'Python for Data Analysis (Pandas & Matplotlib)', skill: 'Python', estHours: '12h' },
          { id: 'ds-5', title: 'Interactive Dashboards (Power BI / Tableau)', skill: 'BI Tools', estHours: '10h' },
          { id: 'ds-6', title: 'A/B Testing & Predictive Regression Models', skill: 'Modeling', estHours: '10h' },
        ],
      },
      {
        phase: 'Phase 3: Business Impact',
        duration: 'Weeks 10–12',
        topics: [
          { id: 'ds-7', title: 'End-to-End Business Case Study & Presentation', skill: 'Storytelling', estHours: '12h' },
        ],
      },
    ],
  },
  {
    id: 'ui-ux-designer',
    title: 'Product & UI/UX Designer',
    tagline: 'Craft intuitive user experiences, design systems, and interfaces.',
    salaryRange: '$80k – $135k',
    demand: 'Steady Growth',
    timeToReady: '3–4 months',
    keywords: [
      'design',
      'ui',
      'ux',
      'figma',
      'creative',
      'art',
      'product',
      'user experience',
      'prototype',
      'accessibility',
      'visual',
      'frontend',
    ],
    keySkills: ['Figma', 'User Research', 'Wireframing & Prototyping', 'Design Systems', 'Accessibility'],
    roadmap: [
      {
        phase: 'Phase 1: Design Principles',
        duration: 'Weeks 1–3',
        topics: [
          { id: 'ux-1', title: 'Visual Hierarchy, Typography & Color Theory', skill: 'Visual Design', estHours: '8h' },
          { id: 'ux-2', title: 'UX Research, Personas & User Journey Mapping', skill: 'UX Research', estHours: '10h' },
        ],
      },
      {
        phase: 'Phase 2: Tools & Systems',
        duration: 'Weeks 4–8',
        topics: [
          { id: 'ux-3', title: 'Mastering Figma: Auto-Layout & Components', skill: 'Figma', estHours: '12h' },
          { id: 'ux-4', title: 'Interactive Prototyping & Usability Testing', skill: 'Prototyping', estHours: '10h' },
          { id: 'ux-5', title: 'Building Scalable Design Systems & WCAG A11y', skill: 'Design Systems', estHours: '10h' },
        ],
      },
      {
        phase: 'Phase 3: Portfolio Case Studies',
        duration: 'Weeks 9–12',
        topics: [
          { id: 'ux-6', title: 'Redesign a SaaS Product & Publish 2 Case Studies', skill: 'Portfolio', estHours: '14h' },
        ],
      },
    ],
  },
  {
    id: 'cloud-devops-engineer',
    title: 'Cloud & DevOps Engineer',
    tagline: 'Automate deployments, scale cloud infrastructure, and ensure uptime.',
    salaryRange: '$105k – $165k',
    demand: 'Very High',
    timeToReady: '4–6 months',
    keywords: [
      'cloud',
      'devops',
      'aws',
      'gcp',
      'azure',
      'docker',
      'kubernetes',
      'linux',
      'ci/cd',
      'security',
      'cybersecurity',
      'networking',
      'infrastructure',
    ],
    keySkills: ['Linux & Networking', 'Docker & Containers', 'AWS / Google Cloud', 'CI/CD Pipelines', 'Terraform'],
    roadmap: [
      {
        phase: 'Phase 1: Systems & Networking',
        duration: 'Weeks 1–4',
        topics: [
          { id: 'cd-1', title: 'Linux Command Line, Bash & Process Management', skill: 'Linux', estHours: '10h' },
          { id: 'cd-2', title: 'Networking Fundamentals (DNS, HTTP, TLS, VPC)', skill: 'Networking', estHours: '10h' },
        ],
      },
      {
        phase: 'Phase 2: Containers & Cloud',
        duration: 'Weeks 5–10',
        topics: [
          { id: 'cd-3', title: 'Docker Containers & Multi-Service Compose', skill: 'Docker', estHours: '10h' },
          { id: 'cd-4', title: 'Cloud Core Services (AWS / GCP Compute & IAM)', skill: 'Cloud', estHours: '14h' },
          { id: 'cd-5', title: 'CI/CD Automation with GitHub Actions', skill: 'CI/CD', estHours: '8h' },
        ],
      },
      {
        phase: 'Phase 3: Orchestration & IaC',
        duration: 'Weeks 11–14',
        topics: [
          { id: 'cd-6', title: 'Infrastructure as Code with Terraform & Monitoring', skill: 'IaC', estHours: '12h' },
        ],
      },
    ],
  },
];

/**
 * Scores each career track against the user's profile and returns the top 3 matches.
 */
function scoreCareerTracks(profile) {
  const combinedText = [
    profile.education,
    profile.interests,
    profile.skills,
    profile.careerGoals,
  ]
    .join(' ')
    .toLowerCase();

  const scored = CAREER_TRACKS.map((track, index) => {
    let hits = 0;
    const matchedKeywords = [];

    for (const kw of track.keywords) {
      if (combinedText.includes(kw)) {
        hits += 1;
        matchedKeywords.push(kw);
      }
    }

    // Calculate a realistic 72% - 98% match score
    const baseScore = 72 + Math.min(24, hits * 5);
    // Slight deterministic tie-breaker so order is always stable
    const matchScore = Math.min(98, baseScore + (hits > 0 ? 2 : 0));

    const fitReason =
      matchedKeywords.length > 0
        ? `Aligned with your background in ${matchedKeywords.slice(0, 3).join(', ')}.`
        : `Strong growth trajectory matching your goal to build future-ready skills.`;

    return {
      ...track,
      matchScore,
      fitReason,
      _hits: hits,
      _order: index,
    };
  });

  return scored
    .sort((a, b) => b._hits - a._hits || a._order - b._order)
    .slice(0, 3)
    .map(({ _hits, _order, ...rest }) => rest);
}

/**
 * Generates personalized career recommendations & learning roadmaps.
 * Async signature makes it drop-in ready for a future Gemini AI API call.
 */
export async function generateCareerPath(userProfile) {
  // Simulate brief AI processing latency for smooth UX
  await new Promise((resolve) => setTimeout(resolve, 650));

  /*
   * FUTURE GEMINI AI INTEGRATION EXAMPLE:
   * ------------------------------------
   * const response = await fetch('/api/gemini-career-path', {
   *   method: 'POST',
   *   headers: { 'Content-Type': 'application/json' },
   *   body: JSON.stringify(userProfile),
   * });
   * return await response.json();
   */

  const recommendations = scoreCareerTracks(userProfile);

  return {
    generatedAt: new Date().toISOString(),
    profile: userProfile,
    recommendations,
  };
}
