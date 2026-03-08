export type ArticleCategory =
  | "National"
  | "International"
  | "Economy"
  | "Science & Technology"
  | "Environment"
  | "Education"
  | "Politics"
  | "Sports";

export type Article = {
  id: string;
  title: string;
  image: string;
  date: string;
  category: ArticleCategory;
  excerpt: string;
  contentType?: "news" | "affairs";
};

export const newsArticles: Article[] = [
  {
    id: "n1",
    title: "National Education Framework Receives Digital Upgrade",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1400&q=80",
    date: "March 8, 2026",
    category: "National",
    excerpt: "Education boards announce integrated digital curriculum and real-time performance dashboards.",
    contentType: "news"
  },
  {
    id: "n2",
    title: "Global Leaders Meet for Climate Financing Dialogue",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80",
    date: "March 7, 2026",
    category: "International",
    excerpt: "Developing nations seek stronger commitments on clean energy transitions and adaptation funds.",
    contentType: "news"
  },
  {
    id: "n3",
    title: "Inflation Eases as Core Sectors Report Stable Growth",
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1400&q=80",
    date: "March 6, 2026",
    category: "Economy",
    excerpt: "Analysts observe better retail sentiment and improved investment confidence in key markets.",
    contentType: "news"
  },
  {
    id: "n4",
    title: "New Satellite Mission Expands Weather Prediction Accuracy",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1400&q=80",
    date: "March 8, 2026",
    category: "Science & Technology",
    excerpt: "The mission aims to improve disaster preparedness with advanced climate data modelling.",
    contentType: "news"
  },
  {
    id: "n5",
    title: "River Restoration Campaign Enters Phase Two",
    image: "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?auto=format&fit=crop&w=1400&q=80",
    date: "March 5, 2026",
    category: "Environment",
    excerpt: "Authorities and local communities collaborate on biodiversity and pollution control outcomes.",
    contentType: "news"
  },
  {
    id: "n6",
    title: "Parliament Debates New Data Governance Policy",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1400&q=80",
    date: "March 4, 2026",
    category: "Politics",
    excerpt: "The proposal focuses on user rights, cybersecurity accountability, and transparency obligations.",
    contentType: "news"
  },
  {
    id: "n7",
    title: "National Championship Final Sets New Viewership Record",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=80",
    date: "March 8, 2026",
    category: "Sports",
    excerpt: "A dramatic finish and emerging stars helped attract record digital streaming numbers.",
    contentType: "news"
  },
  {
    id: "n8",
    title: "Universities Launch AI-Integrated Research Programs",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
    date: "March 3, 2026",
    category: "Education",
    excerpt: "Institutions expand interdisciplinary labs to align academic output with future workforce demands.",
    contentType: "news"
  }
];

export const currentAffairs = {
  daily: [
    "Cabinet approves semiconductor innovation corridor across three states.",
    "Space agency shares first data from ocean-monitoring satellite payload.",
    "Public transport authorities announce contactless unified ticketing rollout."
  ],
  weekly: [
    "Weekly focus: renewable energy auctions, defense partnerships, digital health pilots.",
    "Policy tracker: amendments on startup taxation and urban housing incentives."
  ],
  monthly: [
    "Monthly digest highlights global diplomacy, climate talks, economic reforms, and exam-relevant milestones.",
    "Current affairs recap includes awards, rankings, reports, appointments, and major summits."
  ]
};

export type GKCategory = "History" | "Geography" | "Polity" | "Science" | "Economy" | "Static GK";

export type GKItem = {
  id: string;
  category: GKCategory;
  question: string;
  answer: string;
};

export const gkQuestions: GKItem[] = [
  {
    id: "gk1",
    category: "History",
    question: "Who founded the Maurya Empire?",
    answer: "Chandragupta Maurya founded the Maurya Empire."
  },
  {
    id: "gk2",
    category: "Geography",
    question: "Which is the longest river in the world?",
    answer: "The Nile is commonly regarded as the longest river in the world."
  },
  {
    id: "gk3",
    category: "Polity",
    question: "What is the maximum strength of the Lok Sabha?",
    answer: "The maximum strength is 552 members under the Constitution of India."
  },
  {
    id: "gk4",
    category: "Science",
    question: "What is the SI unit of electric current?",
    answer: "The SI unit of electric current is Ampere (A)."
  },
  {
    id: "gk5",
    category: "Economy",
    question: "What does GDP stand for?",
    answer: "GDP stands for Gross Domestic Product."
  },
  {
    id: "gk6",
    category: "Static GK",
    question: "Which is the highest civilian award in India?",
    answer: "Bharat Ratna is the highest civilian award in India."
  }
];

export type QuizQuestion = {
  id: string;
  category: "Daily Quiz" | "Weekly Quiz" | "Current Affairs Quiz" | "GK Quiz";
  question: string;
  options: string[];
  answerIndex: number;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    category: "Daily Quiz",
    question: "Which body presents the Union Budget in India?",
    options: ["Finance Ministry", "Reserve Bank", "NITI Aayog", "Election Commission"],
    answerIndex: 0
  },
  {
    id: "q2",
    category: "Weekly Quiz",
    question: "What is the currency of Japan?",
    options: ["Won", "Dollar", "Yen", "Ruble"],
    answerIndex: 2
  },
  {
    id: "q3",
    category: "Current Affairs Quiz",
    question: "Climate agreements at global summits usually focus on reducing what?",
    options: ["Import tariffs", "Greenhouse gas emissions", "Voting age", "Bank rates"],
    answerIndex: 1
  },
  {
    id: "q4",
    category: "GK Quiz",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Saturn", "Mars", "Mercury"],
    answerIndex: 2
  }
];

export const trendingTopics = [
  "Budget 2026",
  "AI in Education",
  "Climate Action",
  "Global Elections",
  "Space Missions",
  "Digital Economy"
];

export const examPrep = {
  importantQuestions: [
    "Explain the significance of Directive Principles in policy making.",
    "Discuss the impact of inflation on household consumption.",
    "Describe key constitutional amendments after independence."
  ],
  oneLiners: [
    "Article 21 guarantees the Right to Life and Personal Liberty.",
    "ISRO stands for Indian Space Research Organisation.",
    "GDP measures the total value of final goods and services produced."
  ],
  practiceSets: ["Practice Set 1: Polity Basics", "Practice Set 2: Economy Essentials", "Practice Set 3: Science & Tech"],
  previousYear: ["UPSC 2025 GS Q1", "SSC CGL 2025 Tier-I General Awareness", "State PSC 2024 Current Affairs"]
};
