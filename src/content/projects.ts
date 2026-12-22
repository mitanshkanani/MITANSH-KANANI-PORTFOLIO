/**
 * Project copy. Every claim comes from Mitansh's resume, the project
 * repositories, or the live sites.
 */
export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  role: string;
  timeframe: string;
  technologies: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  image?: { src: string; alt: string };
}

export const goco: Project = {
  slug: "goco",
  title: "GOCO",
  tagline: "A programming language, its compiler, and a full IDE, built for learners.",
  description:
    "GOCO is a beginner-first programming language with its own simplified syntax, backed by a custom desktop IDE. It removes accidental complexity so new programmers focus on logic, then grows with them through a competitive 1-vs-1 coding arena.",
  highlights: [
    "Designed and built a custom IDE for the GOCO language, starting on Vite and later migrated to Electron, implementing core language features, input sequences, display functions and arrays across 50+ code operations.",
    "Engineered an advanced editor with compiler integration that cut compilation time by 60% and enabled debug execution of 50+ GOCO programs for 10+ developers.",
    "Directed language expansion: default parameters, broadened expressions, 2D/3D arrays, and new math and array standard-library modules.",
    "Guided a competitive-programming match interface with JSON-based test-case validation.",
  ],
  role: "Co-Founder & Technical Lead",
  timeframe: "January 2025 to now",
  technologies: ["Electron.js", "JavaCC", "Node.js", "PostgreSQL", "Sequelize", "Supabase", "Vite"],
  liveUrl: "https://gocoide.com/",
  liveLabel: "Visit gocoide.com",
};

export const creditRisk: Project = {
  slug: "ai-credit-risk",
  title: "AI Credit Risk & Loan Approval Engine",
  tagline:
    "An end-to-end credit-risk engine that turns a loan application into an explainable approve, review or decline decision.",
  description:
    "Built on 1.35M resolved LendingClub loans, the engine estimates each applicant's probability of default and wraps it in a decision layer: risk bands, approve/review/decline thresholds, expected loss and SHAP reason codes. The model never sees LendingClub's own grade or rate, yet out-ranks LendingClub's pricing on a sealed out-of-time test set. Deployed as a FastAPI + Docker web app.",
  highlights: [
    "Audited all 151 columns for data leakage, used an out-of-time train/validation/test split, and verified the fitted preprocessing pipeline with 72 automated audits.",
    "Benchmarked 5 models (baseline, Logistic Regression, Random Forest, LightGBM, XGBoost) and shipped a monotonic, calibrated LightGBM: ROC-AUC 0.746 vs 0.715 for LendingClub's own pricing on a sealed 212,801-loan test set.",
    "Built a decision layer with risk bands, expected loss (PD × EAD × LGD) and SHAP reason codes, cutting loss per dollar lent from 13.6% to 6.2%.",
    "Deployed with a checksummed model bundle; removed zip code after a fairness ablation and added audit-driven guardrails (out-of-scope referral, affordability rules, strict input validation).",
  ],
  role: "Author",
  timeframe: "September to October 2026",
  technologies: ["Python", "LightGBM", "SHAP", "FastAPI", "Docker"],
  liveUrl: "https://credit-risk-engine-dhib.onrender.com",
  liveLabel: "Try the live engine",
  githubUrl: "https://github.com/mitanshkanani/AI-Credit-Risk-Loan-Approval-Engine",
  image: {
    src: "/work/credit-risk.webp",
    alt: "The credit risk engine approving a real 2015 applicant with a 19.5% probability of default, listing the reasons that raised and lowered the risk.",
  },
};

export const cnn: Project = {
  slug: "cnn-shape-classification",
  title: "CNN Shape Classification",
  tagline: "A convolutional neural network implemented from scratch in pure Java, with zero ML frameworks.",
  description:
    "Every layer (Convolution, ReLU, MaxPooling, Flatten, Fully Connected) and both forward and backward propagation are written by hand. Trained on 500+ generated images using gradient descent, it achieves 90%+ accuracy on triangle-vs-square recognition.",
  highlights: [
    "Implemented complete CNN layers with custom forward and backward propagation in pure Java.",
    "Built a Spring Boot REST API (@RestController, @Service, @PostMapping) accepting image uploads and returning real-time shape predictions with probability scores in JSON.",
  ],
  role: "Author",
  timeframe: "September to October 2025",
  technologies: ["Java", "Spring Boot"],
  githubUrl: "https://github.com/mitanshkanani/JavaCNNShaper",
};

export const moneyOverflow: Project = {
  slug: "moneyoverflow",
  title: "MoneyOverflow",
  tagline: "AI-assisted financial literacy platform with a full learning ecosystem.",
  description:
    "A comprehensive financial-education platform pairing structured learning paths with AI-driven assistance. It combines interactive modules, calculators, live financial news and a community Q&A into a single guided experience.",
  highlights: [
    "Built an AI-enabled financial literacy platform with 10+ learning modules, financial blogs, real-time news, 5+ calculators, gamified quizzes, investment simulation and community Q&A.",
    "Implemented AI automation via the Gemini API to power intelligent Q&A responses, blog summaries, financial analytics and a learning-assistant chatbot.",
    "Designed a comprehensive financial-education learning path serving 50+ users across integrated frontend and backend modules.",
    "Created a responsive blog page with dynamic content loading for latest financial news, reducing load time by 40%.",
  ],
  role: "Full-Stack Developer",
  timeframe: "May to June 2025",
  technologies: ["React.js", "Node.js", "Express.js", "Mongoose", "Gemini API"],
  liveUrl: "https://moneyoverflow.vercel.app/",
  liveLabel: "Visit MoneyOverflow",
  githubUrl: "https://github.com/MonilMehta/MoneyOverflow",
  image: { src: "/work/moneyoverflow.webp", alt: "MoneyOverflow's home page, with its name set in huge black and orange italics." },
};

export const smallerProjects: Project[] = [
  {
    slug: "socialflow",
    title: "SocialFlow",
    tagline: "Privacy-first social networking for authentic, close-circle sharing.",
    description:
      "A social platform built around privacy and intent rather than reach. It centers end-to-end encrypted conversations, trusted circles and pressure-free sharing designed to reduce social-media anxiety, with 0% data tracking.",
    highlights: [],
    role: "Developer",
    timeframe: "2025",
    technologies: ["React.js", "Node.js", "TailwindCSS"],
    liveUrl: "https://socialfloww.vercel.app/",
    liveLabel: "Visit SocialFlow",
    image: { src: "/work/socialflow.webp", alt: "SocialFlow's home page, headed: Share your private moments with your loved ones." },
  },
  {
    slug: "nurturenest",
    title: "NurtureNest",
    tagline: "A non-profit donation platform focused on child welfare and education.",
    description:
      "Built at the NFC 3.0 hackathon with team Hack Panthers. It surfaces causes across education, healthcare, nutrition and child protection, and makes the flow from donor to impact clear and trustworthy.",
    highlights: [],
    role: "Hackathon team, Hack Panthers",
    timeframe: "NFC 3.0",
    technologies: ["React.js", "Node.js", "TailwindCSS"],
    liveUrl: "https://nfc-3-0-hack-panthers.vercel.app/",
    liveLabel: "Visit NurtureNest",
    image: { src: "/work/nurturenest.webp", alt: "NurtureNest's home page, with smiling children and the words Helping Hands." },
  },
];
