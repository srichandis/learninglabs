import { AssessmentSolution, ComparisonRow, ProcessStep, ImpactMetric, ResourceCard } from "./types";

export const ASSESSMENT_SOLUTIONS: AssessmentSolution[] = [
  {
    id: "technical",
    title: "Technical Assessments",
    description: "Python, Java, Cloud",
    subtext: "Assess real coding talent through algorithmic, sandbox-based, and multi-file code challenges that prevent cheating automatically.",
    iconName: "Terminal",
    color: "from-sky-500 to-indigo-600",
    sampleQuestions: [
      {
        question: "Which of the following describes the core difference between a List and a Set in Python?",
        options: [
          "Lists are ordered and allow duplicate elements, while Sets are unordered and guarantee unique elements.",
          "Sets are always sorted in alphabetical order, while Lists are completely random.",
          "Lists are immutable sequence types, whereas Sets can be modified at any runtime stage.",
          "There is no difference; they are syntactic aliases for the same underlying array structure."
        ],
        correctIndex: 0,
        explanation: "In Python, a List is an ordered collection that permits duplicate items. A Set is an unordered collection with no duplicate elements, backed by a hashtable which provides O(1) average lookup times."
      },
      {
        question: "In React, what is the primary purpose of keys in Lists?",
        options: [
          "To uniquely bind styles to elements.",
          "To identify which items have changed, been added, or been removed during reconciliation.",
          "To force a complete component re-render on every state update.",
          "To establish multi-threading capability in the virtual browser DOM."
        ],
        correctIndex: 1,
        explanation: "Keys help React identify which items have changed, are added, or are removed. This gives the elements a stable identity, allowing React to optimize performance during reconciliation."
      }
    ]
  },
  {
    id: "behavioral",
    title: "Behavioral Assessments",
    description: "cognitive, personality",
    subtext: "Understand candidate work styles, collaboration potential, and situational judgment using scientifically-backed personality inventories.",
    iconName: "Brain",
    color: "from-teal-500 to-emerald-600",
    sampleQuestions: [
      {
        question: "Your team lead proposes a technical architecture that you are certain contains a scaling bottleneck. How do you respond?",
        options: [
          "Confront them immediately in front of the entire client team to prevent immediate implementation.",
          "Schedule a private 1-on-1, present a clear performance simulation of the bottleneck, and suggest collaborative alternatives.",
          "Ignore it and hope another developer finds the issue later so you don't rock the boat.",
          "Complain to the department VP about the lead's lack of technical competence."
        ],
        correctIndex: 1,
        explanation: "A proactive, private, data-driven approach respects authority while safeguarding project scaling requirements and promoting healthy team psychological safety."
      }
    ]
  },
  {
    id: "communication",
    title: "Communication Skills",
    description: "written, spoken",
    subtext: "Analyze vocal clarity, vocabulary density, and empathy metrics in writing through secure voice-to-text and NLP prose audits.",
    iconName: "MessageSquare",
    color: "from-purple-500 to-pink-600",
    sampleQuestions: [
      {
        question: "A high-priority enterprise client sends an angry email about a minor system outage that is already being resolved. What is the optimal tone?",
        options: [
          "Defensive: remind them of the service agreement clause regarding scheduled maintenance limits.",
          "Empathetic & Decisive: acknowledge the impact, explain the root cause and immediate recovery steps, and offer a post-incident review.",
          "Delayed: wait for the outage to be fully fixed before sending any reply to ensure no wrong status is communicated.",
          "Brief: reply with a simple 'We are working on it.' to save time."
        ],
        correctIndex: 1,
        explanation: "Empathetic communication coupled with transparent action calms escalated clients, restores trust, and establishes high customer success standards."
      }
    ]
  },
  {
    id: "benchmarking",
    title: "Talent Benchmarking",
    description: "peer comparison",
    subtext: "Compare candidates' raw scores instantly against global industry percentile thresholds to see where they sit in the global tech talent pool.",
    iconName: "BarChart3",
    color: "from-amber-500 to-orange-600",
    sampleQuestions: [
      {
        question: "If a candidate scores in the 85th percentile on Python skills, what does this mathematically represent?",
        options: [
          "They scored exactly 85% correct answers on their particular test template.",
          "They scored higher than or equal to 85% of all candidates in the benchmarking database.",
          "There is an 85% probability that they will succeed in their first 6 months of employment.",
          "They failed to meet the required standard by 15%."
        ],
        correctIndex: 1,
        explanation: "A percentile score indicates the percentage of scores that a given candidate's score surpassed. An 85th percentile means they outperformed 85% of the peer population."
      }
    ]
  },
  {
    id: "campus",
    title: "Campus Hiring",
    description: "fresh graduates",
    subtext: "Deploy customized, engaging assessment challenges designed to screen thousands of college applicants simultaneously without administrative overhead.",
    iconName: "GraduationCap",
    color: "from-rose-500 to-red-600",
    sampleQuestions: [
      {
        question: "What is the primary factor campus recruiters should evaluate to identify high-potential fresh graduates?",
        options: [
          "The number of lines of code written in high-school projects.",
          "Willingness to work unlimited overtime without compensation.",
          "Learning agility, foundational computer science concepts, and collaborative project experience.",
          "The exact brand name of their college laptop model."
        ],
        correctIndex: 2,
        explanation: "For fresh graduates, learning agility, curiosity, and sound computer science foundations are the highest predictors of long-term software engineering performance."
      }
    ]
  },
  {
    id: "lateral",
    title: "Lateral Hiring",
    description: "experienced hires",
    subtext: "Assess specialized system design, domain-specific architecture, and seasoned leadership abilities in candidates for senior positions.",
    iconName: "Briefcase",
    color: "from-blue-500 to-cyan-600",
    sampleQuestions: [
      {
        question: "When designing a highly available microservices system, what is the best mechanism to decouple read and write operations?",
        options: [
          "Synchronous HTTP REST calls across all database nodes.",
          "CQRS (Command Query Responsibility Segregation) paired with an event-driven message bus.",
          "Running all operations inside a single, heavily indexed monolithic database table.",
          "Disabling database transactions completely to maximize speed."
        ],
        correctIndex: 1,
        explanation: "CQRS decouples the read and write models, allowing them to be scaled, optimized, and queried independently, typically synchronized via event streams on a message bus."
      }
    ]
  }
];

export const COMPARISON_DATA: ComparisonRow[] = [
  {
    traditionalText: "Gut Feeling & Bias",
    learningLabsText: "Data-Driven Insights"
  },
  {
    traditionalText: "Inconsistent Process",
    learningLabsText: "Standardized & Scalable"
  },
  {
    traditionalText: "Slow Time to Hire",
    learningLabsText: "Faster Hiring Cycle"
  },
  {
    traditionalText: "High Attrition Risk",
    learningLabsText: "Improved Retention"
  },
  {
    traditionalText: "Poor Candidate Experience",
    learningLabsText: "Engaging & Fair Process"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Analyze",
    description: "Define role requirements.",
    expandedDetails: "Map core technical, behavioral, and communication proficiencies needed for the specific job description using AI-driven role archetypes.",
    iconName: "Search",
    badge: "Role Profiling"
  },
  {
    step: 2,
    title: "Articulate",
    description: "Create custom assessments.",
    expandedDetails: "Generate highly adaptive tests matching the role requirements, blending coding boxes, situational questions, and custom business case studies.",
    iconName: "FileSpreadsheet",
    badge: "Customization"
  },
  {
    step: 3,
    title: "Assimilate",
    description: "Candidates complete tests.",
    expandedDetails: "Candidates take assessments in a modern, dark-mode sandbox environment featuring automated anti-plagiarism and screen-lock supervision.",
    iconName: "Inbox",
    badge: "Fluid Experience"
  },
  {
    step: 4,
    title: "Calibrate",
    description: "AI scores and ranks.",
    expandedDetails: "Our grading engine automatically evaluates answers, summarizes semantic coding efficiency, and generates easy-to-read candidate dossiers.",
    iconName: "Sliders",
    badge: "Calibrated Bias-Free"
  },
  {
    step: 5,
    title: "Act",
    description: "Make informed decisions.",
    expandedDetails: "Recruiters access ranked dashboards, filter by key skill dimensions, and send instant interview invitations with high-confidence calibration.",
    iconName: "Rocket",
    badge: "Talent Unlocked"
  }
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "40%",
    title: "Faster Hiring",
    description: "Reduced time-to-fill by automating top-of-funnel engineering filters.",
    color: "text-sky-600 bg-sky-50"
  },
  {
    value: "40%",
    title: "Lower Attrition",
    description: "Improved quality of hire by matching scientific traits to team cultures.",
    color: "text-emerald-600 bg-emerald-50"
  },
  {
    value: "30%",
    title: "Reduced Cost",
    description: "Optimized recruitment spend by filtering out unqualified profiles early.",
    color: "text-teal-600 bg-teal-50"
  },
  {
    value: "80%",
    title: "Recruiter Efficiency",
    description: "Automated workflows free up recruiters to focus on deep interview relationships.",
    color: "text-indigo-600 bg-indigo-50"
  }
];

export const RESOURCE_CARDS: ResourceCard[] = [
  {
    title: "Technical Hiring Guide",
    category: "Guide",
    description: "A Complete Guide to Assessing Software Engineers. Best practices for coding sandboxes, algorithmic challenges, and architectural reviews.",
    readTime: "8 min read",
    badge: "Featured Guide",
    iconName: "BookOpen"
  },
  {
    title: "Case Study",
    category: "Case Study",
    description: "How FinTech Co. Scaled Hiring with LearningLabs. Learn how a leading startup scaled their tech squad from 20 to 180 engineers in 11 months.",
    readTime: "6 min read",
    badge: "Success Story",
    iconName: "TrendingUp"
  },
  {
    title: "Whitepaper",
    category: "Whitepaper",
    description: "The Future of AI in Talent Acquisition. A detailed overview of algorithmic bias mitigation, automated grading, and fair assessment design.",
    readTime: "12 min read",
    badge: "Whitepaper",
    iconName: "FileText"
  }
];

export const COMPANY_LOGOS = [
  { name: "TCS", text: "tcs", styledClass: "font-bold tracking-tight text-slate-400 text-lg hover:text-slate-800 transition" },
  { name: "Infosys", text: "Infosys", styledClass: "font-extrabold text-blue-500/80 tracking-wide text-xl hover:text-blue-600 transition" },
  { name: "Wipro", text: "wipro", styledClass: "font-semibold italic text-emerald-500/80 text-lg hover:text-emerald-600 transition" },
  { name: "Accenture", text: "> accenture", styledClass: "font-extrabold italic text-slate-500 text-lg hover:text-black transition" },
  { name: "Deloitte", text: "Deloitte.", styledClass: "font-black tracking-tight text-slate-600 text-lg hover:text-slate-900 transition" }
];
