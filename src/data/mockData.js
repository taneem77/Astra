// Student Profile Data
export const studentProfile = {
  name: "Sanjana Medarametla",
  branch: "CSE",
  year: 3,
  cgpa: 8.7,
  skills: ["Python", "React", "Machine Learning", "SQL", "Data Structures"],
  github_score: 72,
  leetcode_score: 58,
  interests: ["AI/ML", "Web Dev", "Research"],
  applied: ["Flipkart Grid 6.0", "Smart India Hackathon"],
};

// Skill Gap Data for Roadmap
export const skillGaps = [
  { skill: "Machine Learning", current: 65, required: 85 },
  { skill: "System Design", current: 30, required: 70 },
  { skill: "DSA / LeetCode", current: 58, required: 80 },
  { skill: "Cloud (AWS/GCP)", current: 20, required: 60 },
  { skill: "React / Frontend", current: 72, required: 75 },
  { skill: "SQL / Databases", current: 60, required: 70 },
  { skill: "Open Source", current: 40, required: 65 },
];

// Institutional Data
export const institutionalData = {
  department: "CSE",
  totalStudents: 180,
  skillDistribution: [
    { skill: "Python", count: 142 },
    { skill: "DSA", count: 131 },
    { skill: "Web Dev", count: 98 },
    { skill: "ML/AI", count: 76 },
    { skill: "Cloud", count: 34 },
    { skill: "Blockchain", count: 18 },
  ],
  placementTrend: [
    { month: "Sep", students: 22 },
    { month: "Oct", students: 31 },
    { month: "Nov", students: 28 },
    { month: "Dec", students: 45 },
    { month: "Jan", students: 52 },
    { month: "Feb", students: 61 }
  ],
  topCompanies: ["TCS", "Infosys", "Microsoft", "Amazon", "Adobe", "Flipkart"]
};

// Opportunities Dataset
export const opportunitiesList = [
  {
    id: 1, title: "Smart India Hackathon 2025", organizer: "AICTE", type: "Hackathon",
    deadline: "2025-04-10", duration: "2 days", stipend: null,
    required_skills: ["Python", "ML"], min_cgpa: 7.0, platform: "Unstop",
    description: "National level hackathon organized by AICTE for solving problem statements provided by various ministries and industries.",
    match_score: 91, status: "Open", tags: ["AI", "National Level"]
  },
  {
    id: 2, title: "Flipkart Grid 6.0", organizer: "Flipkart", type: "Hackathon",
    deadline: "2025-05-15", duration: "1 month", stipend: null,
    required_skills: ["DSA", "React"], min_cgpa: 7.5, platform: "Unstop",
    description: "Flipkart's flagship engineering campus challenge for students in India.",
    match_score: 88, status: "Closing Soon", tags: ["E-commerce", "Fullstack"]
  },
  {
    id: 3, title: "Google Summer of Code", organizer: "Google", type: "Fellowship",
    deadline: "2025-05-01", duration: "3 months", stipend: "$1500",
    required_skills: ["Python", "Open Source"], min_cgpa: 6.0, platform: "Official",
    description: "A global program focused on bringing more student developers into open source software development.",
    match_score: 83, status: "Open", tags: ["Open Source", "Global"]
  },
  {
    id: 4, title: "Microsoft Research Intern", organizer: "Microsoft", type: "Internship",
    deadline: "2025-06-20", duration: "2 months", stipend: "₹80,000/mo",
    required_skills: ["ML", "Python"], min_cgpa: 8.5, platform: "LinkedIn",
    description: "Research internship in applied ML and systems at MSR India.",
    match_score: 79, status: "Open", tags: ["Research", "Big Tech"]
  },
  {
    id: 5, title: "Kaggle AI Challenge", organizer: "Kaggle", type: "Hackathon",
    deadline: "2025-04-05", duration: "2 weeks", stipend: null,
    required_skills: ["ML", "Data Science"], min_cgpa: 6.5, platform: "Kaggle",
    description: "Predictive modeling challenge using deep learning for computer vision.",
    match_score: 94, status: "Closing Soon", tags: ["Computer Vision", "Data Science"]
  },
  {
    id: 6, title: "IIT Bombay Research Internship", organizer: "IIT-B", type: "Research",
    deadline: "2025-04-25", duration: "6 months", stipend: "₹10,000/mo",
    required_skills: ["Python", "Research"], min_cgpa: 8.0, platform: "IIT Portal",
    description: "Summer research internship program at IIT Bombay Computer Science department.",
    match_score: 76, status: "Open", tags: ["Academic", "Research"]
  },
  {
    id: 7, title: "Adobe India Research", organizer: "Adobe", type: "Internship",
    deadline: "2025-07-10", duration: "3 months", stipend: "₹1,00,000/mo",
    required_skills: ["ML", "Computer Vision"], min_cgpa: 8.0, platform: "LinkedIn",
    description: "Work on cutting-edge generative AI research at Adobe.",
    match_score: 71, status: "Open", tags: ["Generative AI", "Big Tech"]
  },
  {
    id: 8, title: "TCS Innovation Contest", organizer: "TCS", type: "Hackathon",
    deadline: "2025-04-18", duration: "3 days", stipend: null,
    required_skills: ["Any"], min_cgpa: 6.0, platform: "Unstop",
    description: "Annual innovation contest to solve enterprise problems.",
    match_score: 85, status: "Open", tags: ["Enterprise", "Innovation"]
  },
  {
    id: 9, title: "ISRO Space Tech Challenge", organizer: "ISRO", type: "Research",
    deadline: "2025-05-30", duration: "4 months", stipend: "₹25,000/mo",
    required_skills: ["Python", "Embedded"], min_cgpa: 7.5, platform: "Official",
    description: "Research fellowship to work on satellite data processing algorithms.",
    match_score: 62, status: "Open", tags: ["Space Tech", "Gov"]
  },
  {
    id: 10, title: "Devfolio ETHIndia", organizer: "Devfolio", type: "Hackathon",
    deadline: "2025-11-01", duration: "3 days", stipend: null,
    required_skills: ["Blockchain", "React"], min_cgpa: 6.0, platform: "Devpost",
    description: "Asia's largest Ethereum hackathon.",
    match_score: 55, status: "Open", tags: ["Web3", "Blockchain"]
  },
  {
    id: 11, title: "AWS Build On India", organizer: "Amazon", type: "Hackathon",
    deadline: "2025-08-15", duration: "2 months", stipend: null,
    required_skills: ["Cloud", "Python"], min_cgpa: 6.5, platform: "Official",
    description: "Serverless application building competition on AWS platform.",
    match_score: 78, status: "Open", tags: ["Cloud", "Serverless"]
  },
  {
    id: 12, title: "Goldman Sachs Internship", organizer: "Goldman Sachs", type: "Internship",
    deadline: "2025-06-01", duration: "2 months", stipend: "₹1,20,000/mo",
    required_skills: ["Python", "SQL", "Finance"], min_cgpa: 8.5, platform: "LinkedIn",
    description: "Summer engineering internship in the core wealth management tech division.",
    match_score: 66, status: "Open", tags: ["Fintech", "High Paying"]
  },
  {
    id: 13, title: "NASSCOM AI Conclave", organizer: "NASSCOM", type: "Fellowship",
    deadline: "2025-09-10", duration: "6 months", stipend: "₹15,000/mo",
    required_skills: ["AI", "ML"], min_cgpa: 7.0, platform: "Official",
    description: "Fellowship aimed at building AI tools for social impact in India.",
    match_score: 80, status: "Open", tags: ["Social Impact", "AI"]
  },
  {
    id: 14, title: "GitHub Externship", organizer: "GitHub", type: "Fellowship",
    deadline: "2025-10-01", duration: "3 months", stipend: "₹20,000/mo",
    required_skills: ["Open Source", "Git"], min_cgpa: 6.0, platform: "Official",
    description: "Contribute to prominent open source projects under expert mentorship.",
    match_score: 88, status: "Open", tags: ["Open Source", "Mentorship"]
  },
  {
    id: 15, title: "Walmart CodeHive", organizer: "Walmart", type: "Hackathon",
    deadline: "2025-04-20", duration: "2 days", stipend: null,
    required_skills: ["DSA", "SQL"], min_cgpa: 7.0, platform: "Unstop",
    description: "Supply chain optimization and automation coding challenge.",
    match_score: 74, status: "Closing Soon", tags: ["Retail", "Optimization"]
  }
];
