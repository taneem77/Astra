import React, { useState, useMemo } from 'react';
import { 
  Compass, LayoutDashboard, Briefcase, BarChart2, Map, User, Activity, 
  Users, PieChart, Bell, Building2, ChevronDown, ChevronRight, LogOut, Settings,
  Target, Clock, AlertTriangle, FileText, Search, Filter, ArrowUpDown, Bookmark,
  X, CheckCircle, TrendingUp, TrendingDown, Minus, AlertOctagon,
  Lightbulb, Calendar, ExternalLink, Sparkles
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart as RechartsPieChart, Pie, Cell, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from 'recharts';

// --- DATA CONSTANTS ---

const SKILLS = [
  { skill: 'Machine Learning', current: 65, required: 85, resource: 'Fast.ai Deep Learning Course', time: '8 weeks at 1hr/day' },
  { skill: 'System Design', current: 30, required: 70, resource: 'Grokking System Design — Educative.io', time: '6 weeks at 1hr/day' },
  { skill: 'DSA / LeetCode', current: 58, required: 80, resource: 'LeetCode 75 Study Plan — LeetCode.com', time: '5 weeks at 2hrs/day' },
  { skill: 'Cloud (AWS/GCP)', current: 20, required: 60, resource: 'AWS Cloud Practitioner — AWS Training', time: '4 weeks at 1hr/day' },
  { skill: 'React / Frontend', current: 72, required: 75, resource: 'React Docs + build 1 project', time: '1 week' },
  { skill: 'SQL / Databases', current: 60, required: 70, resource: 'SQLZoo + Mode Analytics SQL Tutorial', time: '2 weeks at 1hr/day' },
  { skill: 'Open Source', current: 40, required: 65, resource: 'First Contributions GitHub guide', time: '3 weeks, 2 PRs/week' },
];

const OPPORTUNITIES = [
  {
    id: 1, title: 'Kaggle AI Challenge', organizer: 'Kaggle',
    type: 'Hackathon', platform: 'Kaggle',
    deadline: 'Apr 5, 2025', daysLeft: 20, duration: '4 weeks',
    stipend: null, min_cgpa: 6.5,
    required_skills: ['Machine Learning', 'Data Science', 'Python'],
    description: 'Build predictive models on real-world Kaggle datasets. Top teams win cash prizes and internship fast-tracks at Kaggle partner companies. Open to all engineering students.',
    match_score: 94, status: 'Closing Soon',
    tags: ['ML', 'DATA SCIENCE'],
  },
  {
    id: 2, title: 'Smart India Hackathon 2025', organizer: 'AICTE',
    type: 'Hackathon', platform: 'Unstop',
    deadline: 'Apr 10, 2025', daysLeft: 25, duration: '36 hrs',
    stipend: null, min_cgpa: 7.0,
    required_skills: ['Python', 'Machine Learning', 'React'],
    description: "India's largest hackathon. Solve real problem statements from government ministries. 1 lakh+ participants, prizes worth ₹1Cr+. Teams of 6.",
    match_score: 91, status: 'Open',
    tags: ['PYTHON', 'ML'],
  },
  {
    id: 3, title: 'Flipkart Grid 6.0', organizer: 'Flipkart',
    type: 'Hackathon', platform: 'Unstop',
    deadline: 'May 15, 2025', daysLeft: 60, duration: '48 hrs',
    stipend: null, min_cgpa: 7.5,
    required_skills: ['Data Structures', 'React', 'System Design'],
    description: 'Flipkart Grid is the flagship engineering challenge. Focus areas include robotics, AI, and e-commerce tech. Shortlisted students get PPO interviews.',
    match_score: 88, status: 'Closing Soon',
    tags: ['DSA', 'REACT'],
  },
  {
    id: 4, title: 'GitHub Externship', organizer: 'GitHub',
    type: 'Fellowship', platform: 'Official',
    deadline: 'May 30, 2025', daysLeft: 75, duration: '3 months',
    stipend: '₹30,000/mo', min_cgpa: 6.0,
    required_skills: ['Python', 'Open Source', 'React'],
    description: 'A paid fellowship where students contribute to open source under GitHub mentors. Adds verified open-source credentials to your GitHub profile.',
    match_score: 88, status: 'Open',
    tags: ['OPEN SOURCE', 'GIT'],
  },
  {
    id: 5, title: 'TCS Innovation Contest', organizer: 'TCS',
    type: 'Hackathon', platform: 'Unstop',
    deadline: 'Apr 18, 2025', daysLeft: 33, duration: '24 hrs',
    stipend: null, min_cgpa: 6.0,
    required_skills: ['Python', 'SQL', 'Machine Learning'],
    description: 'TCS annual innovation challenge open to all branches. Problem statements focus on enterprise solutions using AI, IoT, and cloud technologies.',
    match_score: 85, status: 'Open',
    tags: ['ANY'],
  },
  {
    id: 6, title: 'Google Summer of Code', organizer: 'Google',
    type: 'Fellowship', platform: 'Official',
    deadline: 'May 10, 2025', daysLeft: 55, duration: '3 months',
    stipend: '$1500–$3300', min_cgpa: 6.0,
    required_skills: ['Python', 'Open Source', 'Data Structures'],
    description: 'GSoC is a global program where students contribute to open source organizations under mentor guidance. Stipend paid by Google. Highly prestigious.',
    match_score: 83, status: 'Open',
    tags: ['PYTHON', 'OPEN SOURCE'],
  },
  {
    id: 7, title: 'AWS Build On India', organizer: 'Amazon',
    type: 'Hackathon', platform: 'Official',
    deadline: 'Apr 25, 2025', daysLeft: 40, duration: '48 hrs',
    stipend: null, min_cgpa: 6.5,
    required_skills: ['Python', 'SQL', 'React'],
    description: 'Build cloud-native solutions using AWS services. Categories: AI/ML, Sustainability, and FinTech. Winners get AWS credits and recruitment interviews.',
    match_score: 78, status: 'Open',
    tags: ['CLOUD', 'PYTHON'],
  },
  {
    id: 8, title: 'Microsoft Research Internship', organizer: 'Microsoft',
    type: 'Internship', platform: 'LinkedIn',
    deadline: 'Jun 1, 2025', daysLeft: 77, duration: '6 months',
    stipend: '₹80,000/mo', min_cgpa: 8.5,
    required_skills: ['Machine Learning', 'Python', 'Research'],
    description: 'Work directly with Microsoft Research scientists on cutting-edge AI/ML projects. Strong preference for students with publications or research experience.',
    match_score: 79, status: 'Open',
    tags: ['ML', 'PYTHON'],
  },
  {
    id: 9, title: 'IIT Bombay Research Internship', organizer: 'IIT-B',
    type: 'Research', platform: 'IIT Portal',
    deadline: 'Apr 20, 2025', daysLeft: 35, duration: '2 months',
    stipend: '₹15,000/mo', min_cgpa: 8.0,
    required_skills: ['Python', 'Machine Learning', 'Research'],
    description: 'Summer research program at IIT Bombay labs. Work with professors on NLP, CV, or robotics. Strong recommendation letters provided on completion.',
    match_score: 76, status: 'Closing Soon',
    tags: ['PYTHON', 'RESEARCH'],
  },
  {
    id: 10, title: 'Adobe India Research', organizer: 'Adobe',
    type: 'Internship', platform: 'LinkedIn',
    deadline: 'Jun 15, 2025', daysLeft: 91, duration: '6 months',
    stipend: '₹75,000/mo', min_cgpa: 8.0,
    required_skills: ['Machine Learning', 'Python', 'React'],
    description: 'Adobe Internship in the AI/Creativity division. Work on generative AI tools used by millions of creatives. PPO offered to top performers.',
    match_score: 71, status: 'Open',
    tags: ['ML', 'COMPUTER VISION'],
  },
  {
    id: 11, title: 'Walmart CodeHive', organizer: 'Walmart',
    type: 'Hackathon', platform: 'Unstop',
    deadline: 'Apr 20, 2025', daysLeft: 35, duration: '48 hrs',
    stipend: null, min_cgpa: 7.0,
    required_skills: ['Data Structures', 'SQL', 'Python'],
    description: 'Walmart Labs annual coding challenge. Focus on retail tech, supply chain optimization, and data engineering. Winners fast-tracked to Walmart internships.',
    match_score: 74, status: 'Closing Soon',
    tags: ['DSA', 'SQL'],
  },
  {
    id: 12, title: 'NASSCOM AI Conclave', organizer: 'NASSCOM',
    type: 'Fellowship', platform: 'Official',
    deadline: 'May 5, 2025', daysLeft: 50, duration: '1 month',
    stipend: null, min_cgpa: 7.0,
    required_skills: ['Machine Learning', 'Python', 'Data Science'],
    description: 'Present AI research at India\'s top tech industry forum. Selected students get mentorship from NASSCOM member companies and featured profiles.',
    match_score: 80, status: 'Open',
    tags: ['AI', 'ML'],
  },
  {
    id: 13, title: 'Goldman Sachs Internship', organizer: 'Goldman Sachs',
    type: 'Internship', platform: 'LinkedIn',
    deadline: 'Jul 1, 2025', daysLeft: 107, duration: '10 weeks',
    stipend: '₹1,20,000/mo', min_cgpa: 8.5,
    required_skills: ['Python', 'SQL', 'Data Structures'],
    description: 'Quantitative engineering internship at Goldman Sachs India. Work on trading systems, risk models, and financial data pipelines. Highly competitive.',
    match_score: 66, status: 'Open',
    tags: ['PYTHON', 'SQL', 'FINANCE'],
  },
  {
    id: 14, title: 'ISRO Space Tech Challenge', organizer: 'ISRO',
    type: 'Research', platform: 'Official',
    deadline: 'May 20, 2025', daysLeft: 65, duration: '3 months',
    stipend: '₹10,000/mo', min_cgpa: 7.5,
    required_skills: ['Python', 'Data Structures', 'Research'],
    description: 'Contribute to satellite data analysis and space technology research projects at ISRO. One of the most prestigious research programs for Indian students.',
    match_score: 62, status: 'Open',
    tags: ['PYTHON', 'EMBEDDED'],
  },
  {
    id: 15, title: 'Devfolio ETHIndia', organizer: 'Devfolio',
    type: 'Hackathon', platform: 'Devpost',
    deadline: 'Jun 10, 2025', daysLeft: 86, duration: '36 hrs',
    stipend: null, min_cgpa: 6.0,
    required_skills: ['React', 'Python'],
    description: 'India\'s largest Web3 hackathon. Build on Ethereum and other L2 chains. $500k+ in prizes and grants. Great for students exploring blockchain.',
    match_score: 55, status: 'Open',
    tags: ['BLOCKCHAIN', 'REACT'],
  },
];

const INITIAL_ROADMAP_TASKS = [
  { id:1, col:'now', text:'Complete 50 LeetCode mediums', done:false, priority:'HIGH', tag:'DSA' },
  { id:2, col:'now', text:'Build a full-stack portfolio project', done:true, priority:'HIGH', tag:'WEB DEV' },
  { id:3, col:'now', text:'Join SIH 2025 team', done:false, priority:'MEDIUM', tag:'TEAMWORK' },
  { id:4, col:'next', text:'Start AWS Cloud Practitioner cert', done:false, priority:'HIGH', tag:'CLOUD' },
  { id:5, col:'next', text:'Contribute to 2 open source repos', done:false, priority:'MEDIUM', tag:'OPEN SOURCE' },
  { id:6, col:'next', text:'Apply to GitHub Externship', done:false, priority:'HIGH', tag:'CAREER' },
  { id:7, col:'future', text:'Target Microsoft/Adobe internship', done:false, priority:'HIGH', tag:'CAREER' },
  { id:8, col:'future', text:'Publish research paper with IIT-B', done:false, priority:'MEDIUM', tag:'RESEARCH' },
  { id:9, col:'future', text:'Reach LeetCode score 80+', done:false, priority:'HIGH', tag:'DSA' },
];

const INITIAL_NOTIFICATIONS = [
  { id:1, type:'match', icon:'🎯', text:'New 94% match found — Kaggle AI Challenge closes in 20 days', time:'2 hours ago', read:false },
  { id:2, type:'deadline', icon:'⏰', text:'Flipkart Grid 6.0 closes in 60 days — you haven\'t applied yet', time:'5 hours ago', read:false },
  { id:3, type:'skill', icon:'📈', text:'System Design gap (40 pts) is your #1 blocker for Microsoft internship', time:'Yesterday', read:false },
  { id:4, type:'match', icon:'✨', text:'3 new opportunities added matching your ML + Python profile', time:'2 days ago', read:true },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [isInstitutionView, setIsInstitutionView] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [loginNameInput, setLoginNameInput] = useState('');
  
  const [student, setStudent] = useState({
    name: '',
    branch: 'CSE', year: 3, cgpa: 8.7,
    skills: ['Python', 'React', 'Machine Learning', 'SQL', 'Data Structures'],
    github_score: 72, leetcode_score: 58,
    interests: ['AI/ML', 'Web Dev', 'Research'],
  });

  const [applications, setApplications] = useState([
    { id: 1, title: 'Smart India Hackathon 2025', organizer: 'AICTE', date: 'Jan 15, 2025', status: 'Shortlisted' },
    { id: 2, title: 'Flipkart Grid 6.0', organizer: 'Flipkart', date: 'Feb 3, 2025', status: 'Under Review' },
  ]);
  const [savedOpps, setSavedOpps] = useState([]);
  const [roadmapTasks, setRoadmapTasks] = useState(INITIAL_ROADMAP_TASKS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [toasts, setToasts] = useState([]);
  
  const [resumeChecklist, setResumeChecklist] = useState({
    metrics: false, links: false, skills: false, summary: false, coursework: false, projects: false
  });
  const [opportunityFilters, setOpportunityFilters] = useState({
    search: '', type: 'All', platform: 'All', sort: 'match'
  });

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleApply = (opp) => {
    if (applications.some(a => a.title === opp.title)) return;
    setApplications([...applications, {
      id: Date.now(), title: opp.title, organizer: opp.organizer, date: new Date().toLocaleDateString(), status: 'Applied'
    }]);
    addToast('Application tracked! View in My Applications →', 'success');
  };

  const toggleSaveOpp = (oppId) => {
    setSavedOpps(prev => prev.includes(oppId) ? prev.filter(id => id !== oppId) : [...prev, oppId]);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginNameInput.trim()) {
      addToast('Please enter your name', 'error');
      return;
    }
    setStudentName(loginNameInput);
    setStudent(s => ({...s, name: loginNameInput}));
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  // --- SUB-COMPONENTS ---

  const LoginScreen = () => (
    <div className="min-h-screen flex bg-primary text-primary">
      {/* Left Branding */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center px-16 bg-[#080d1a] border-r border-[#1f2d45]">
        <Compass size={64} className="text-accent-amber mb-6" />
        <h1 className="text-5xl font-bold text-accent-amber tracking-tight mb-2">ASTRA</h1>
        <p className="text-xl text-subtle mb-12">Navigate your potential</p>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-accent-amber/10 rounded-lg text-accent-amber"><Target size={24}/></div>
            <p className="text-lg text-primary">Proactive opportunity scouting — 24/7</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-accent-amber/10 rounded-lg text-accent-amber"><BarChart2 size={24}/></div>
            <p className="text-lg text-primary">Skill gap analysis with visual heatmaps</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-accent-amber/10 rounded-lg text-accent-amber"><Map size={24}/></div>
            <p className="text-lg text-primary">Personalized AI-driven career roadmaps</p>
          </div>
        </div>
      </div>
      
      {/* Right Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 bg-card">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-2">Welcome to Astra</h2>
          <p className="text-subtle mb-8">Enter your details to access your dashboard</p>
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1">Full Name *</label>
              <input type="text" value={loginNameInput} onChange={e => setLoginNameInput(e.target.value)} 
                placeholder="e.g. Tanisha Mathur" required
                className="w-full bg-[#1e293b] border border-[#1f2d45] rounded-lg px-4 py-2.5 text-primary focus:outline-none focus:border-accent-amber transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1">University Email</label>
              <input type="email" placeholder="yourname@pes.edu" 
                className="w-full bg-[#1e293b] border border-[#1f2d45] rounded-lg px-4 py-2.5 text-primary focus:outline-none focus:border-accent-amber transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1">Student ID</label>
              <input type="text" placeholder="PES1UG22CS123" 
                className="w-full bg-[#1e293b] border border-[#1f2d45] rounded-lg px-4 py-2.5 text-primary focus:outline-none focus:border-accent-amber transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1">Department</label>
              <select className="w-full bg-[#1e293b] border border-[#1f2d45] rounded-lg px-4 py-2.5 text-primary focus:outline-none focus:border-accent-amber transition-colors">
                <option>CSE</option><option>ECE</option><option>ME</option><option>Civil</option><option>EEE</option>
              </select>
            </div>
            
            <button type="submit" className="w-full bg-accent-amber hover:bg-amber-400 text-slate-900 font-bold py-3 rounded-lg transition-colors mt-4">
              Enter Dashboard →
            </button>
          </form>
          
          <p className="text-center text-sm text-subtle mt-6 cursor-pointer hover:text-primary transition-colors"
            onClick={() => {
              setIsInstitutionView(true);
              setStudentName("Admin");
              setIsLoggedIn(true);
              setCurrentPage('campus_pulse');
            }}>
            Institution Admin? <span className="text-accent-amber underline">Sign in here</span>
          </p>
        </div>
      </div>
    </div>
  );

  // --- PAGE COMPONENTS ---
  const Dashboard = () => {
    const matchedCount = OPPORTUNITIES.filter(o => o.match_score > 70).length;
    const closingCount = OPPORTUNITIES.filter(o => o.status === 'Closing Soon').length;
    const skillReadiness = Math.round(SKILLS.reduce((acc, s) => acc + Math.min(100, (s.current / s.required * 100)), 0) / SKILLS.length);

    const topMatches = [...OPPORTUNITIES].sort((a,b) => b.match_score - a.match_score).slice(0, 3);
    const upcomingDeadlines = [...OPPORTUNITIES].sort((a,b) => a.daysLeft - b.daysLeft).slice(0, 4);

    return (
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-bold mb-1">Good morning, {studentName} 👋</h2>
          <p className="text-subtle text-lg">Here is your opportunity intelligence brief for today.</p>
        </div>

        {/* 4 STAT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <div onClick={() => setActiveModal('matched')} className="bg-card border border-[#1f2d45] border-l-4 border-l-accent-amber rounded-xl p-5 hover:bg-card-hover cursor-pointer transition-colors">
            <h3 className="text-text-muted font-medium mb-2">Matched Opportunities</h3>
            <div className="text-4xl font-bold mb-1">{matchedCount}</div>
            <div className="text-sm text-success flex items-center gap-1"><TrendingUp size={14}/> 2 new today</div>
          </div>
          
          <div onClick={() => setActiveModal('closing')} className="bg-card border border-[#1f2d45] border-l-4 border-l-[#14B8A6] rounded-xl p-5 hover:bg-card-hover cursor-pointer transition-colors">
            <h3 className="text-text-muted font-medium mb-2">Closing This Week</h3>
            <div className="text-4xl font-bold mb-1">{closingCount}</div>
            <div className="text-sm text-success flex items-center gap-1"><TrendingUp size={14}/> 1 since yesterday</div>
          </div>

          <div onClick={() => setActiveModal('skill')} className="bg-card border border-[#1f2d45] border-l-4 border-l-[#3B82F6] rounded-xl p-5 hover:bg-card-hover cursor-pointer transition-colors">
            <h3 className="text-text-muted font-medium mb-2">Skill Readiness</h3>
            <div className="text-4xl font-bold mb-1">{skillReadiness}%</div>
            <div className="text-sm text-success flex items-center gap-1"><TrendingUp size={14}/> 5% this month</div>
          </div>

          <div onClick={() => setActiveModal('applications')} className="bg-card border border-[#1f2d45] border-l-4 border-l-[#8B5CF6] rounded-xl p-5 hover:bg-card-hover cursor-pointer transition-colors">
            <h3 className="text-text-muted font-medium mb-2">Applications Submitted</h3>
            <div className="text-4xl font-bold mb-1">{applications.length}</div>
            <div className="text-sm text-success flex items-center gap-1"><TrendingUp size={14}/> 1 this week</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* TOP 3 MATCHES */}
          <div className="col-span-2 space-y-4">
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-xl font-bold">Top Matches</h3>
              <button onClick={() => setCurrentPage('opportunities')} className="text-sm text-accent-amber hover:underline font-medium">VIEW ALL</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topMatches.map(opp => (
                <div key={opp.id} className="bg-card border border-[#1f2d45] rounded-xl p-5 flex flex-col h-full hover:border-[#2a3a54] transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-[#2a3a54] text-primary">{opp.type}</span>
                    <span className="h-10 w-10 flex items-center justify-center rounded-full border-4 border-[#080d1a] font-bold text-sm bg-accent-amber/10 text-accent-amber ring-2 ring-accent-amber/50">{opp.match_score}</span>
                  </div>
                  <h4 className="font-bold mb-1 flex-1">{opp.title}</h4>
                  <p className="text-xs text-subtle mb-4">{opp.organizer} • {opp.platform}</p>
                  <button onClick={() => setActiveDrawer(opp)} className="text-xs font-bold text-accent-amber border border-accent-amber/30 hover:bg-accent-amber hover:text-slate-900 rounded py-2 transition-colors w-full">
                    DETAILS &gt;
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* UPCOMING DEADLINES */}
          <div className="space-y-4">
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-xl font-bold">Upcoming Deadlines</h3>
              <button onClick={() => setActiveModal('calendar')} className="text-sm text-accent-amber hover:underline font-medium flex items-center gap-1"><Calendar size={14}/> View Calendar</button>
            </div>
            <div className="bg-card border border-[#1f2d45] rounded-xl p-2 space-y-1">
              {upcomingDeadlines.map(opp => (
                <div key={opp.id} className="p-3 rounded-lg hover:bg-card-hover transition-colors flex items-center gap-4 cursor-pointer" onClick={() => setActiveDrawer(opp)}>
                  <div className="h-10 w-10 shrink-0 bg-[#080d1a] border border-[#1f2d45] rounded-lg flex flex-col items-center justify-center">
                    <span className="text-xs text-subtle uppercase">{opp.deadline.split(' ')[0]}</span>
                    <span className="text-sm font-bold text-accent-amber">{opp.deadline.split(' ')[1].replace(',', '')}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold truncate">{opp.title}</h4>
                    <p className="text-xs text-subtle truncate flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${opp.status === 'Closing Soon' ? 'bg-danger animate-pulse' : 'bg-success'}`}></span>
                      {opp.platform}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };
  const Opportunities = () => {
    const platformsMenu = ['All', ...new Set(OPPORTUNITIES.map(o => o.platform))];

    const filteredOpps = useMemo(() => {
      let result = OPPORTUNITIES;
      if (opportunityFilters.search) {
        const q = opportunityFilters.search.toLowerCase();
        result = result.filter(o => o.title.toLowerCase().includes(q) || o.organizer.toLowerCase().includes(q));
      }
      if (opportunityFilters.type !== 'All') result = result.filter(o => o.type === opportunityFilters.type);
      if (opportunityFilters.platform !== 'All') result = result.filter(o => o.platform === opportunityFilters.platform);
      if (opportunityFilters.showSaved) result = result.filter(o => savedOpps.includes(o.id));

      result = [...result].sort((a,b) => {
        if (opportunityFilters.sort === 'match') return b.match_score - a.match_score;
        if (opportunityFilters.sort === 'deadline') return a.daysLeft - b.daysLeft;
        if (opportunityFilters.sort === 'cgpa') return a.min_cgpa - b.min_cgpa;
        return 0;
      });
      return result;
    }, [opportunityFilters, savedOpps]);

    const setFilter = (key, value) => setOpportunityFilters(prev => ({ ...prev, [key]: value }));

    const getTypeColor = (type) => {
      switch(type) {
        case 'Hackathon': return 'border-l-accent-amber text-accent-amber bg-accent-amber/10';
        case 'Internship': return 'border-l-accent-teal text-accent-teal bg-accent-teal/10';
        case 'Research': return 'border-l-[#3B82F6] text-[#3B82F6] bg-[#3B82F6]/10';
        case 'Fellowship': return 'border-l-[#8B5CF6] text-[#8B5CF6] bg-[#8B5CF6]/10';
        default: return 'border-l-[#64748b] text-[#64748b] bg-[#64748b]/10';
      }
    };

    return (
      <div className="p-8 max-w-7xl mx-auto space-y-6">
        <div>
          <h2 className="text-3xl font-bold mb-1">Opportunity Dossier</h2>
          <p className="text-subtle text-lg">Curated highly-matched opportunities based on your profile.</p>
        </div>

        {/* Filters */}
        <div className="bg-card border border-[#1f2d45] rounded-xl p-4 flex flex-wrap gap-4 items-center justify-between shadow-sm sticky top-0 z-10">
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
              <input type="text" placeholder="Search by title or organizer..." 
                value={opportunityFilters.search} onChange={e => setFilter('search', e.target.value)}
                className="w-full bg-[#080d1a] border border-[#1f2d45] rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-accent-amber text-primary" />
            </div>
            
            <div className="flex bg-[#080d1a] border border-[#1f2d45] rounded-lg p-1">
              {['All', 'Hackathon', 'Internship', 'Research', 'Fellowship'].map(t => (
                <button key={t} onClick={() => setFilter('type', t)}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${opportunityFilters.type === t ? 'bg-[#1f2d45] text-white font-medium' : 'text-subtle hover:text-primary'}`}>
                  {t}
                </button>
              ))}
            </div>

            <select value={opportunityFilters.platform} onChange={e => setFilter('platform', e.target.value)}
              className="bg-[#080d1a] border border-[#1f2d45] rounded-lg px-3 py-2 text-sm focus:outline-none text-primary cursor-pointer">
              {platformsMenu.map(p => <option key={p} value={p}>{p === 'All' ? 'All Platforms' : p}</option>)}
            </select>

            <button onClick={() => setFilter('showSaved', !opportunityFilters.showSaved)}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border transition-colors
                ${opportunityFilters.showSaved ? 'border-accent-amber text-accent-amber bg-accent-amber/10' : 'border-[#1f2d45] text-subtle hover:text-primary bg-[#080d1a]'}`}>
              <Bookmark size={14} className={opportunityFilters.showSaved ? 'fill-accent-amber' : ''} />
              Saved
            </button>
          </div>

          <div className="flex items-center gap-4 text-sm text-subtle">
            <span>Showing {filteredOpps.length} of {OPPORTUNITIES.length}</span>
            <div className="flex items-center gap-2 bg-[#080d1a] border border-[#1f2d45] rounded-lg px-3 py-2">
              <ArrowUpDown size={14}/>
              <select value={opportunityFilters.sort} onChange={e => setFilter('sort', e.target.value)}
                className="bg-transparent focus:outline-none text-primary font-medium cursor-pointer appearance-none">
                <option value="match">Match Score</option>
                <option value="deadline">Deadline</option>
                <option value="cgpa">CGPA Req</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        {filteredOpps.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-16 bg-card border border-[#1f2d45] rounded-xl text-center">
            <div className="p-4 bg-[#1f2d45] rounded-full text-subtle mb-4"><Search size={32} /></div>
            <h3 className="text-xl font-bold mb-2">No opportunities match your filters.</h3>
            <p className="text-subtle max-w-sm">Try adjusting your search criteria or clearing filters to see more results.</p>
            <button onClick={() => setOpportunityFilters({search:'', type:'All', platform:'All', sort:'match'})} className="mt-6 text-sm font-bold bg-[#1f2d45] hover:bg-[#2a3a54] px-4 py-2 rounded-lg transition-colors">
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredOpps.map(opp => (
              <div key={opp.id} className={`bg-card rounded-xl p-5 border border-l-4 ${getTypeColor(opp.type).split(' ')[0]} flex flex-col h-full hover:border-[#2a3a54] hover:-translate-y-1 transition-all`}>
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-[10px] uppercase font-bold px-2.5 py-1.5 rounded bg-[#080d1a] border border-[#1f2d45] ${getTypeColor(opp.type).split(' ')[1]}`}>
                    {opp.type}
                  </span>
                  <span className="text-xs bg-[#1f2d45] text-primary px-2 py-1.5 rounded font-medium border border-[#2a3a54]">
                    {opp.platform}
                  </span>
                </div>
                
                <h3 className="font-bold text-lg mb-1">{opp.title}</h3>
                <p className="text-sm text-subtle mb-4">{opp.organizer}</p>
                
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {opp.required_skills.map(skill => (
                    <span key={skill} className="text-[10px] uppercase font-bold bg-[#080d1a] border border-[#1f2d45] px-2 py-1 rounded text-text-muted">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1.5 text-subtle">
                      <Clock size={14} className={opp.daysLeft < 15 ? 'text-danger' : ''}/>
                      <span className={opp.daysLeft < 15 ? 'text-danger font-medium' : ''}>{opp.daysLeft} days left</span>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded font-bold flex items-center gap-1.5 ${
                      opp.status === 'Open' ? 'text-success bg-success/10' : 
                      opp.status === 'Closing Soon' ? 'text-danger bg-danger/10' : 'text-subtle bg-[#1f2d45]'
                    }`}>
                      {opp.status === 'Closing Soon' && (
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                      )}
                      {opp.status}
                    </span>
                  </div>

                  <div className="space-y-1.5 cursor-pointer hover:bg-card-hover p-2 -mx-2 rounded-lg transition-colors" onClick={() => setActiveDrawer(opp)}>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-subtle">Match Score</span>
                      <span className={opp.match_score >= 80 ? 'text-success' : opp.match_score >= 60 ? 'text-accent-amber' : 'text-danger'}>{opp.match_score}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#080d1a] rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${opp.match_score >= 80 ? 'bg-success' : opp.match_score >= 60 ? 'bg-accent-amber' : 'bg-danger'}`} style={{ width: `${opp.match_score}%` }} />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-[#1f2d45]">
                    {applications.some(a => a.title === opp.title) ? (
                      <button disabled className="flex-1 border border-success text-success bg-success/10 font-bold py-2 rounded-lg text-sm transition-colors flex items-center justify-center gap-2">
                        <CheckCircle size={16}/> Applied
                      </button>
                    ) : (
                      <button onClick={() => handleApply(opp)} className="flex-1 bg-accent-amber hover:bg-amber-400 text-slate-900 font-bold py-2 rounded-lg text-sm transition-colors">
                        Apply Now
                      </button>
                    )}
                    <button onClick={() => toggleSaveOpp(opp.id)} className={`p-2 border rounded-lg transition-colors ${savedOpps.includes(opp.id) ? 'border-accent-amber bg-accent-amber/10' : 'border-[#1f2d45] hover:border-[#2a3a54] hover:bg-[#1f2d45]'}`}>
                      <Bookmark size={18} className={savedOpps.includes(opp.id) ? 'fill-accent-amber text-accent-amber' : 'text-subtle'} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };
  const SkillHeatmap = () => {
    const radarData = SKILLS.map(s => ({
      skill: s.skill,
      Current: s.current,
      Required: s.required,
      fullMark: 100
    }));

    const prioritySkills = [...SKILLS]
      .map(s => ({ ...s, gap: s.required - s.current }))
      .filter(s => s.gap > 0)
      .sort((a,b) => b.gap - a.gap)
      .slice(0, 3);

    const [expandedSkill, setExpandedSkill] = useState(null);

    // Simple SVG Gauge helper
    const Gauge = ({ score, color, title }) => {
      const radius = 60;
      const circumference = Math.PI * radius;
      const offset = circumference - (score / 100) * circumference;
      return (
        <div className="relative flex flex-col items-center">
          <svg className="w-40 h-24" viewBox="0 0 160 80">
            <path d="M 20 80 A 60 60 0 0 1 140 80" fill="none" stroke="#1f2d45" strokeWidth="16" strokeLinecap="round" />
            <path d="M 20 80 A 60 60 0 0 1 140 80" fill="none" stroke={color} strokeWidth="16" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
          </svg>
          <div className="absolute top-10 flex flex-col items-center">
            <span className="text-3xl font-bold" style={{ color }}>{score}</span>
            <span className="text-xs text-text-muted">/100</span>
          </div>
        </div>
      );
    };

    return (
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-bold mb-1">Your Skill Intelligence Report</h2>
          <p className="text-subtle text-lg">AI-driven analysis of your skills versus market demands.</p>
        </div>

        {/* ROW 1: Gauges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-[#1f2d45] rounded-xl p-8 flex flex-col items-center text-center">
            <Gauge score={student.github_score} color="#14B8A6" />
            <h3 className="text-lg font-bold mb-1 mt-2">GitHub Open Source Score</h3>
            <p className="text-success text-sm font-medium mb-3">Above average — top 35% of CSE students</p>
            <p className="text-sm text-subtle mb-4 px-4">Based on repository count, commit frequency, and open source contributions.</p>
            <div className="text-xs font-medium text-primary bg-[#1f2d45] px-3 py-1.5 rounded-lg flex items-center gap-2">
              <Lightbulb size={14} className="text-accent-amber"/> Tip: Contribute to 2 more repos to reach score 80+
            </div>
          </div>

          <div className="bg-card border border-[#1f2d45] rounded-xl p-8 flex flex-col items-center text-center">
            <Gauge score={student.leetcode_score} color="#F59E0B" />
            <h3 className="text-lg font-bold mb-1 mt-2">LeetCode Problem Solving</h3>
            <p className="text-danger text-sm font-medium mb-3">Needs improvement</p>
            <p className="text-sm text-subtle mb-4 px-4">Based on problems solved across Easy/Medium/Hard tiers.</p>
            <div className="text-xs font-medium text-primary bg-[#1f2d45] px-3 py-1.5 rounded-lg flex items-center gap-2">
              <Lightbulb size={14} className="text-accent-amber"/> Tip: Solve 2 mediums/day for 30 days → projected score: 78
            </div>
          </div>
        </div>

        {/* ROW 2: Radar & Priority Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-[#1f2d45] rounded-xl p-6 flex flex-col">
            <h3 className="text-xl font-bold mb-4">Skill Gap Radar</h3>
            <div className="flex-1 min-h-[300px] -ml-6 -mr-6">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#1f2d45" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748B' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#1f2d45', color: '#fff' }} />
                  <Legend />
                  <Radar name="Current" dataKey="Current" stroke="#14B8A6" fill="#14B8A6" fillOpacity={0.4} />
                  <Radar name="Required" dataKey="Required" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.4} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 bg-[#080d1a] border border-[#1f2d45] rounded-lg p-4 space-y-2 text-sm">
              <p className="text-success font-medium">✓ Strengths: React/Frontend, SQL (on track)</p>
              <p className="text-danger font-medium">⚠ Critical gaps: System Design (−40), Cloud (−40), DSA (−22)</p>
              <p className="text-subtle pt-2 border-t border-[#1f2d45]">Closing these 3 gaps unlocks 8 more opportunities</p>
            </div>
          </div>

          <div className="bg-card border border-[#1f2d45] rounded-xl p-6 flex flex-col">
            <h3 className="text-xl font-bold mb-6">Priority Skills to Upskill</h3>
            <div className="flex-1 space-y-4">
              {prioritySkills.map((skill, idx) => (
                <div key={idx} className="bg-[#080d1a] border border-[#1f2d45] rounded-xl overflow-hidden transition-all duration-300">
                  <div 
                    className="p-4 flex items-center justify-between cursor-pointer hover:bg-[#111827]"
                    onClick={() => setExpandedSkill(expandedSkill === idx ? null : idx)}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-bold text-primary">{skill.skill}</span>
                        <span className="text-[10px] bg-danger/20 text-danger border border-danger/30 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                          Gap: {skill.gap} pts
                        </span>
                      </div>
                      <div className="h-2 w-full bg-[#111827] rounded-full overflow-hidden flex">
                        <div className="h-full bg-[#14B8A6]" style={{ width: `${(skill.current / 100) * 100}%` }} />
                        <div className="h-full bg-danger/60" style={{ width: `${(skill.gap / 100) * 100}%` }} />
                      </div>
                    </div>
                    <ChevronDown size={20} className={`text-text-muted ml-4 transition-transform ${expandedSkill === idx ? 'rotate-180' : ''}`} />
                  </div>
                  
                  {expandedSkill === idx && (
                    <div className="p-4 border-t border-[#1f2d45] bg-[#111827] space-y-3 animate-in slide-in-from-top-2">
                      <div className="flex text-sm">
                        <span className="w-1/2 text-subtle">Current: <span className="text-white font-medium">{skill.current}</span></span>
                        <span className="w-1/2 text-subtle">Required: <span className="text-white font-medium">{skill.required}</span></span>
                      </div>
                      <div className="flex items-start gap-2 pt-2">
                        <Clock size={16} className="text-subtle mt-0.5 shrink-0"/>
                        <p className="text-sm text-subtle">Est. completion: <span className="font-medium text-primary">{skill.time}</span></p>
                      </div>
                      <div className="pt-2 flex gap-3">
                        <button className="flex-1 text-xs font-bold text-accent-amber border border-accent-amber hover:bg-accent-amber hover:text-slate-900 py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5">
                          → {skill.resource.substring(0,25)}...
                        </button>
                        <button onClick={() => {
                          setRoadmapTasks(prev => [...prev, { id: Date.now(), col: 'now', text: `Upskill: ${skill.skill}`, done: false, priority: 'HIGH', tag: 'UPSKILL' }]);
                          addToast('Added to Roadmap!', 'success');
                        }} className="px-3 text-xs font-bold text-primary bg-[#1f2d45] hover:bg-[#2a3a54] py-2 rounded-lg transition-colors whitespace-nowrap">
                          Add to Roadmap
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ROW 3: Bar Chart Bridge */}
        <div className="bg-card border border-[#1f2d45] rounded-xl p-6">
          <div className="mb-6">
            <h3 className="text-xl font-bold">Skill Gap Bridge — Current vs Target</h3>
            <p className="text-subtle text-sm">Total gap: {SKILLS.reduce((acc, s) => acc + (s.required > s.current ? s.required - s.current : 0), 0)} points across 7 skills</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={radarData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2d45" vertical={false} />
                <XAxis dataKey="skill" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={{ stroke: '#1f2d45' }} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#1f2d45', opacity: 0.4 }} 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#1f2d45', borderRadius: '8px', color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="Current" fill="#14B8A6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Required" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    );
  };
  const Roadmap = () => {
    const columns = [
      { id: 'now', title: 'NOW (Month 1-3)' },
      { id: 'next', title: 'NEXT (Month 4-6)' },
      { id: 'future', title: 'FUTURE (Month 7-12)' }
    ];

    const completedCount = roadmapTasks.filter(t => t.done).length;
    const progressPercent = Math.round((completedCount / roadmapTasks.length) * 100) || 0;
    
    const checklistItemsCount = Object.values(resumeChecklist).length;
    const checklistDoneCount = Object.values(resumeChecklist).filter(Boolean).length;
    const resumeScore = 72 + Math.floor((checklistDoneCount / checklistItemsCount) * 17);

    const [expandedTips, setExpandedTips] = useState({});

    const toggleTask = (id) => setRoadmapTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

    return (
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
          <div>
            <h2 className="text-3xl font-bold mb-1">Your Personalized Career Roadmap</h2>
            <p className="text-subtle text-lg">Recommended milestones to hit your target placement goals.</p>
          </div>
          <div className="bg-card border border-[#1f2d45] rounded-xl px-4 py-3 shrink-0">
            <div className="flex justify-between text-sm font-bold mb-2">
              <span className="text-subtle">Roadmap Completion</span>
              <span className="text-accent-amber">{completedCount}/{roadmapTasks.length}</span>
            </div>
            <div className="h-2 w-48 bg-[#080d1a] rounded-full overflow-hidden">
              <div className="h-full bg-accent-amber transition-all duration-500" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {columns.map(col => {
            const colTasks = roadmapTasks.filter(t => t.col === col.id);
            const allDone = colTasks.length > 0 && colTasks.every(t => t.done);
            return (
              <div key={col.id} className="bg-[#080d1a]/50 rounded-xl flex flex-col h-full border border-[#1f2d45]">
                <div className="p-4 border-b border-[#1f2d45] flex justify-between items-center bg-[#111827] rounded-t-xl">
                  <h3 className="font-bold">{col.title}</h3>
                  {allDone && <span className="text-[10px] bg-success/20 text-success px-2 py-0.5 rounded font-bold uppercase tracking-wider">✓ Complete</span>}
                </div>
                <div className="p-4 space-y-3 flex-1 overflow-y-auto">
                  {colTasks.map(task => (
                    <div key={task.id} className="bg-card border border-[#1f2d45] rounded-lg p-3 hover:border-[#2a3a54] transition-colors relative">
                      {task.id > 10 && !task.done && <span className="absolute -top-2 -right-2 text-[8px] bg-accent-amber text-slate-900 px-1.5 py-0.5 rounded font-bold uppercase animate-pulse">New</span>}
                      <div className="flex gap-3">
                        <button onClick={() => toggleTask(task.id)} className={`mt-0.5 h-5 w-5 rounded-full shrink-0 border-2 flex items-center justify-center transition-colors ${task.done ? 'bg-accent-amber border-accent-amber text-slate-900' : 'border-[#1f2d45] hover:border-accent-amber'}`}>
                          {task.done && <CheckCircle size={12} />}
                        </button>
                        <div className="flex-1">
                          <p className={`text-sm mb-2 font-medium ${task.done ? 'text-subtle line-through' : 'text-primary'}`}>{task.text}</p>
                          <div className="flex gap-2">
                            <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${task.priority === 'HIGH' ? 'bg-danger/10 text-danger border border-danger/20' : task.priority === 'MEDIUM' ? 'bg-accent-amber/10 text-accent-amber border border-accent-amber/20' : 'bg-subtle/10 text-subtle border border-subtle/20'}`}>{task.priority}</span>
                            <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-[#1f2d45] text-text-muted border border-[#2a3a54]">{task.tag}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {colTasks.length === 0 && <p className="text-center text-subtle text-sm py-4">No tasks in this phase</p>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Shadow Critique Dashboard */}
        <div className="mt-12 pt-8 border-t border-[#1f2d45]">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-1">Shadow Critique Dashboard</h2>
            <p className="text-subtle text-lg">AI simulated application review for top-tier roles.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-card border border-[#1f2d45] rounded-xl p-6">
              <h3 className="text-xl font-bold mb-6">Profile Evaluation Scores</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-primary">Resume Strength</span>
                    <span className={resumeScore >= 80 ? 'text-success' : 'text-accent-amber'}>{resumeScore}%</span>
                  </div>
                  <div className="h-2.5 w-full bg-[#080d1a] rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-1000 ${resumeScore >= 80 ? 'bg-success' : 'bg-accent-amber'}`} style={{ width: `${resumeScore}%` }} />
                  </div>
                </div>
                {[
                  { label: 'Skill Match', val: 83, color: 'bg-success' },
                  { label: 'Project Portfolio', val: 61, color: 'bg-danger' },
                  { label: 'Communication (Inferred)', val: 78, color: 'bg-[#3B82F6]' },
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span className="text-primary">{stat.label}</span>
                      <span className="text-white">{stat.val}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-[#080d1a] rounded-full overflow-hidden">
                      <div className={`h-full ${stat.color}`} style={{ width: `${stat.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              
              <button onClick={() => setActiveModal('resume')} className="mt-8 w-full bg-[#1f2d45] hover:bg-[#2a3a54] text-white font-bold py-3 text-sm rounded-lg transition-colors flex items-center justify-center gap-2">
                <FileText size={16}/> Update & Optimize Resume
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold mb-2">Feedback & Actionable Tips</h3>
              {[
                { id: 1, title: 'Portfolio requires quantified impact', body: "'Built a chat app' is weak. Change to 'Built a chat app handling 500+ concurrent connections using WebSockets and Redis, reducing latency by 40%.'" },
                { id: 2, title: 'Add Proof-of-Work links', body: `Employers verify skills. Add your GitHub profile URL and LeetCode handle to your resume header. Your GitHub score (${student.github_score}) is good — make it visible.` },
                { id: 3, title: 'Reorder your skills section', body: "ML and Python are your strongest skills and most in-demand. Move them to the top of your skills list. Remove 'MS Office' — it signals junior candidate." },
              ].map(tip => (
                <div key={tip.id} className="bg-card border border-[#1f2d45] border-l-4 border-l-accent-amber rounded-xl overflow-hidden cursor-pointer hover:bg-card-hover transition-colors" onClick={() => setExpandedTips(prev => ({...prev, [tip.id]: !prev[tip.id]}))}>
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AlertTriangle size={18} className="text-accent-amber shrink-0" />
                      <h4 className="font-bold text-sm tracking-wide">{tip.title}</h4>
                    </div>
                    <ChevronDown size={18} className={`text-text-muted transition-transform ${expandedTips[tip.id] ? 'rotate-180' : ''}`} />
                  </div>
                  {expandedTips[tip.id] && (
                    <div className="p-4 pt-0 border-t border-[#1f2d45] bg-[#111827] animate-in slide-in-from-top-2">
                      <p className="text-subtle text-sm leading-relaxed mt-3">{tip.body}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const Profile = () => {
    const [localStudent, setLocalStudent] = useState(student);
    const [newSkill, setNewSkill] = useState('');

    const handleSave = () => {
      setStudent(localStudent);
      addToast('Profile updated! Opportunity matches visually recalculated.', 'success');
    };

    const removeSkill = (sk) => setLocalStudent(prev => ({...prev, skills: prev.skills.filter(s => s !== sk)}));
    const addSkill = (e) => {
      e.preventDefault();
      if (!newSkill.trim() || localStudent.skills.includes(newSkill.trim())) return;
      setLocalStudent(prev => ({...prev, skills: [...prev.skills, newSkill.trim()]}));
      setNewSkill('');
    };

    return (
      <div className="p-8 max-w-4xl mx-auto space-y-6">
        <div>
          <h2 className="text-3xl font-bold mb-1">Your Profile</h2>
          <p className="text-subtle text-lg">Manage your data and proof of work.</p>
        </div>

        <div className="bg-card border border-[#1f2d45] rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><User size={18} className="text-accent-amber"/> Personal Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-subtle mb-1">Full Name</label>
              <input type="text" value={localStudent.name} onChange={e => setLocalStudent({...localStudent, name: e.target.value})} className="w-full bg-[#080d1a] border border-[#1f2d45] rounded-lg px-4 py-2 text-primary focus:outline-none focus:border-accent-amber" />
            </div>
            <div>
              <label className="block text-sm font-medium text-subtle mb-1">Branch</label>
              <input type="text" value={localStudent.branch} onChange={e => setLocalStudent({...localStudent, branch: e.target.value})} className="w-full bg-[#080d1a] border border-[#1f2d45] rounded-lg px-4 py-2 text-primary focus:outline-none focus:border-accent-amber" />
            </div>
            <div>
              <label className="block text-sm font-medium text-subtle mb-1">Year</label>
              <input type="number" value={localStudent.year} onChange={e => setLocalStudent({...localStudent, year: parseInt(e.target.value)||1})} className="w-full bg-[#080d1a] border border-[#1f2d45] rounded-lg px-4 py-2 text-primary focus:outline-none focus:border-accent-amber" />
            </div>
            <div>
              <label className="block text-sm font-medium text-subtle mb-1">CGPA</label>
              <input type="number" step="0.1" value={localStudent.cgpa} onChange={e => setLocalStudent({...localStudent, cgpa: parseFloat(e.target.value)||0})} className="w-full bg-[#080d1a] border border-[#1f2d45] rounded-lg px-4 py-2 text-primary focus:outline-none focus:border-accent-amber" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-[#1f2d45] rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Activity size={18} className="text-[#14B8A6]"/> Proof of Work</h3>
          <div className="space-y-6">
            <div>
              <label className="flex justify-between text-sm font-medium text-subtle mb-2">
                <span>GitHub Open Source Score</span>
                <span className="text-white font-bold">{localStudent.github_score}/100</span>
              </label>
              <input type="range" min="0" max="100" value={localStudent.github_score} onChange={e => setLocalStudent({...localStudent, github_score: parseInt(e.target.value)})} className="w-full accent-[#14B8A6] h-2 bg-[#080d1a] rounded-lg appearance-none cursor-pointer" />
            </div>
            <div>
              <label className="flex justify-between text-sm font-medium text-subtle mb-2">
                <span>LeetCode Problem Solving Score</span>
                <span className="text-white font-bold">{localStudent.leetcode_score}/100</span>
              </label>
              <input type="range" min="0" max="100" value={localStudent.leetcode_score} onChange={e => setLocalStudent({...localStudent, leetcode_score: parseInt(e.target.value)})} className="w-full accent-accent-amber h-2 bg-[#080d1a] rounded-lg appearance-none cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-[#1f2d45] rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Target size={18} className="text-[#3B82F6]"/> Skills & Capabilities</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {localStudent.skills.map(sk => (
              <span key={sk} className="bg-[#080d1a] border border-[#1f2d45] text-sm text-primary px-3 py-1.5 rounded-lg flex items-center gap-2">
                {sk} <X size={14} className="cursor-pointer text-text-muted hover:text-danger" onClick={() => removeSkill(sk)}/>
              </span>
            ))}
          </div>
          <form onSubmit={addSkill} className="flex gap-2">
            <input type="text" value={newSkill} onChange={e => setNewSkill(e.target.value)} placeholder="Add a new skill (e.g. Docker)" className="flex-1 bg-[#080d1a] border border-[#1f2d45] rounded-lg px-4 py-2 text-primary focus:outline-none focus:border-accent-amber" />
            <button type="submit" className="bg-[#1f2d45] hover:bg-[#2a3a54] text-white font-bold px-4 py-2 rounded-lg transition-colors">+</button>
          </form>
        </div>

        <div className="flex justify-end pt-4">
          <button onClick={handleSave} className="bg-accent-amber hover:bg-amber-400 text-slate-900 font-bold px-6 py-3 rounded-lg transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    );
  };
  // --- INSTITUTION COMPONENTS ---
  const CampusPulse = () => {
    const pieData = [
      { name: 'Web Dev & App', value: 450, color: '#3B82F6' },
      { name: 'AI & Data Sci', value: 300, color: '#14B8A6' },
      { name: 'Cloud & DevOps', value: 200, color: '#8B5CF6' },
      { name: 'Core Engg', value: 150, color: '#F59E0B' },
    ];
    const trendData = [
      { month: 'Jan', placed: 20, opportunities: 45 },
      { month: 'Feb', placed: 45, opportunities: 60 },
      { month: 'Mar', placed: 90, opportunities: 110 },
      { month: 'Apr', placed: 120, opportunities: 85 }
    ];

    return (
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-bold mb-1">Campus Pulse</h2>
          <p className="text-subtle text-lg">High-level institutional talent overview.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[
            { label: 'Active Students', val: '1,248', desc: '+12% vs last month', color: 'border-l-[#3B82F6]' },
            { label: 'Total Placed (2025)', val: '432', desc: '34% of cohort', color: 'border-l-success' },
            { label: 'Avg Base Salary', val: '₹12.4L', desc: '+8% vs last year', color: 'border-l-accent-amber' },
            { label: 'Active Opportunities', val: '156', desc: '24 new this week', color: 'border-l-[#8B5CF6]' }
          ].map(stat => (
            <div key={stat.label} className={`bg-card border border-[#1f2d45] border-l-4 ${stat.color} rounded-xl p-5`}>
              <h3 className="text-text-muted font-medium mb-2">{stat.label}</h3>
              <div className="text-4xl font-bold mb-1">{stat.val}</div>
              <div className="text-sm text-success">{stat.desc}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-[#1f2d45] rounded-xl p-6">
            <h3 className="text-xl font-bold mb-6">Placement vs Opportunity Trend</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2d45" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#94A3B8' }} axisLine={{ stroke: '#1f2d45' }} tickLine={false} />
                  <YAxis tick={{ fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#1f2d45', color: '#fff' }} cursor={{ fill: '#1f2d45', opacity: 0.4 }} />
                  <Legend />
                  <Bar dataKey="opportunities" name="New Opps" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="placed" name="Students Placed" fill="#14B8A6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card border border-[#1f2d45] rounded-xl p-6">
            <h3 className="text-xl font-bold mb-6">Student Skill Distribution</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={80} outerRadius={120} paddingAngle={5} dataKey="value" stroke="none">
                    {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#1f2d45', color: '#fff' }} itemStyle={{ color: '#fff' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const TalentDensity = () => {
    const tableData = [
      { skill: 'React / Frontend', students: 450, avgScore: 78, demand: 'High', status: 'Healthy' },
      { skill: 'Machine Learning', students: 310, avgScore: 65, demand: 'Very High', status: 'Deficit' },
      { skill: 'Data Structures', students: 850, avgScore: 72, demand: 'Critical', status: 'Healthy' },
      { skill: 'System Design', students: 120, avgScore: 45, demand: 'High', status: 'Critical Deficit' },
      { skill: 'Cloud (AWS/GCP)', students: 190, avgScore: 52, demand: 'High', status: 'Deficit' },
    ];

    return (
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-bold mb-1">Talent Density Map</h2>
          <p className="text-subtle text-lg">Identify skill deficits across the cohort to plan workshops.</p>
        </div>

        <div className="bg-[#1f2d45]/30 border border-danger/30 rounded-xl p-4 flex items-start gap-4">
          <AlertOctagon size={24} className="text-danger shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-danger mb-1">Critical Skill Deficit Detected: System Design</h4>
            <p className="text-sm text-subtle">Only 120 students are actively learning System Design, with an average score of 45/100. This is a critical requirement for top-tier SDE roles (e.g. Flipkart, Microsoft). Recommend scheduling an intensive workshop immediately.</p>
          </div>
        </div>

        <div className="bg-card border border-[#1f2d45] rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#111827] border-b border-[#1f2d45]">
                <th className="p-4 font-bold text-sm text-text-muted uppercase">Skill Area</th>
                <th className="p-4 font-bold text-sm text-text-muted uppercase">Active Students</th>
                <th className="p-4 font-bold text-sm text-text-muted uppercase">Avg Cohort Score</th>
                <th className="p-4 font-bold text-sm text-text-muted uppercase">Market Demand</th>
                <th className="p-4 font-bold text-sm text-text-muted uppercase">Health Status</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, idx) => (
                <tr key={idx} className="border-b border-[#1f2d45] hover:bg-[#111827] transition-colors">
                  <td className="p-4 font-bold text-primary">{row.skill}</td>
                  <td className="p-4 text-primary">{row.students}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 text-right font-medium">{row.avgScore}</span>
                      <div className="h-2 w-24 bg-[#080d1a] rounded-full overflow-hidden">
                        <div className={`h-full ${row.avgScore < 60 ? 'bg-danger' : 'bg-success'}`} style={{ width: `${row.avgScore}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-subtle">{row.demand}</td>
                  <td className="p-4">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full border ${
                      row.status.includes('Deficit') ? 'bg-danger/10 text-danger border-danger/20' : 'bg-success/10 text-success border-success/20'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const OpportunityAnalytics = () => {
    return (
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-bold mb-1">Opportunity Analytics</h2>
          <p className="text-subtle text-lg">Performance of external opportunities and student conversions.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card border border-[#1f2d45] rounded-xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-[#1f2d45] flex justify-between items-center bg-[#111827]">
              <h3 className="xl font-bold">Top Performing Opportunities</h3>
              <button className="text-sm font-bold text-accent-amber border border-accent-amber/30 px-3 py-1.5 rounded hover:bg-accent-amber hover:text-slate-900 transition-colors">Export CSV</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#111827] border-b border-[#1f2d45]">
                    <th className="p-3 pl-6 font-bold text-xs text-text-muted uppercase">Opportunity</th>
                    <th className="p-3 font-bold text-xs text-text-muted uppercase">Type</th>
                    <th className="p-3 font-bold text-xs text-text-muted uppercase">Views</th>
                    <th className="p-3 font-bold text-xs text-text-muted uppercase">Applications</th>
                    <th className="p-3 pr-6 font-bold text-xs text-text-muted uppercase">Shortlisted</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { opp: 'Kaggle AI Challenge', type: 'Hackathon', v: 432, a: 120, s: 15 },
                    { opp: 'GitHub Externship', type: 'Fellowship', v: 654, a: 210, s: 8 },
                    { opp: 'TCS Innovation', type: 'Hackathon', v: 310, a: 85, s: 22 },
                    { opp: 'Microsoft Research', type: 'Internship', v: 890, a: 340, s: 5 },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-[#1f2d45] last:border-0 hover:bg-[#111827]">
                      <td className="p-3 pl-6 font-medium text-primary">{row.opp}</td>
                      <td className="p-3 text-subtle text-sm">{row.type}</td>
                      <td className="p-3 text-primary">{row.v}</td>
                      <td className="p-3 text-primary">{row.a}</td>
                      <td className="p-3 pr-6 text-success font-bold">{row.s}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-card border border-[#1f2d45] rounded-xl p-6">
            <h3 className="font-bold mb-4">Recommended Interventions</h3>
            <div className="space-y-4">
              <div className="bg-[#080d1a] border border-[#1f2d45] rounded-xl p-4">
                <span className="text-[10px] bg-accent-amber/20 text-accent-amber border border-accent-amber/30 px-2 py-0.5 rounded font-bold uppercase tracking-wider mb-2 inline-block">High Priority</span>
                <h4 className="font-bold mb-2 text-sm">Resume Building Workshop</h4>
                <p className="text-xs text-subtle mb-3">45% of students view Microsoft Research but drop off at application. Resumes lack research format.</p>
                <button className="w-full bg-[#1f2d45] hover:bg-[#2a3a54] text-xs font-bold text-white py-2 rounded transition-colors">Schedule Event</button>
              </div>
              <div className="bg-[#080d1a] border border-[#1f2d45] rounded-xl p-4">
                <span className="text-[10px] bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/30 px-2 py-0.5 rounded font-bold uppercase tracking-wider mb-2 inline-block">Medium Priority</span>
                <h4 className="font-bold mb-2 text-sm">Open Source PR Drive</h4>
                <p className="text-xs text-subtle mb-3">GitHub Externship applications are low due to missing Open Source contributions.</p>
                <button className="w-full bg-[#1f2d45] hover:bg-[#2a3a54] text-xs font-bold text-white py-2 rounded transition-colors">Schedule Event</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCurrentPage = () => {
    switch(currentPage) {
      case 'home': return <Dashboard />;
      case 'opportunities': return <Opportunities />;
      case 'skill_heatmap': return <SkillHeatmap />;
      case 'roadmap': return <Roadmap />;
      case 'profile': return <Profile />;
      case 'campus_pulse': return <CampusPulse />;
      case 'talent_density': return <TalentDensity />;
      case 'opportunity_analytics': return <OpportunityAnalytics />;
      default: return <Dashboard />;
    }
  };

  // REPLACEME_MAIN_APP
  if (!isLoggedIn) return <LoginScreen />;

  const navItemsStudent = [
    { id: 'home', label: 'Home', icon: LayoutDashboard },
    { id: 'opportunities', label: 'Opportunities', icon: Briefcase, badge: 4 },
    { id: 'skill_heatmap', label: 'Skill Heatmap', icon: BarChart2 },
    { id: 'roadmap', label: 'Roadmap', icon: Map },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const navItemsInstitution = [
    { id: 'campus_pulse', label: 'Campus Pulse', icon: Activity },
    { id: 'talent_density', label: 'Talent Density', icon: Users },
    { id: 'opportunity_analytics', label: 'Opportunity Analytics', icon: PieChart },
  ];

  const currentNav = isInstitutionView ? navItemsInstitution : navItemsStudent;

  return (
    <div className="flex h-screen bg-primary text-primary font-sans overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-[220px] bg-[#080d1a] border-r border-[#1f2d45] flex flex-col h-full z-20">
        <div className="p-6">
          <div className="flex items-center gap-2 text-accent-amber mb-2">
            <Compass size={28} />
            <span className="text-2xl font-bold tracking-tight">ASTRA</span>
          </div>
          <div className="text-xs text-subtle uppercase tracking-widest font-semibold p-1 bg-[#111827] rounded text-center">
            {isInstitutionView ? 'Admin Portal' : 'Student Portal'}
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {currentNav.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
                  ${isActive 
                    ? 'bg-accent-amber/10 text-accent-amber border-l-4 border-accent-amber' 
                    : 'text-text-subtle hover:bg-[#111827] hover:text-primary border-l-4 border-transparent'
                  }`}
              >
                <Icon size={18} />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="bg-accent-amber text-slate-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-[#1f2d45]">
          <p className="text-xs text-text-muted text-center font-medium">PES UNIVERSITY × CIE</p>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col relative w-full h-full">
        
        {/* TOPBAR */}
        <header className="h-16 border-b border-[#1f2d45] bg-[#080d1a]/80 backdrop-blur flex items-center justify-end px-6 gap-4 z-20">
          <button 
            onClick={() => {
              setIsInstitutionView(!isInstitutionView);
              setCurrentPage(!isInstitutionView ? 'campus_pulse' : 'home');
              setStudentName(!isInstitutionView ? 'Admin' : student.name || 'Tanisha');
            }}
            className="flex items-center gap-2 text-sm text-subtle hover:text-primary transition-colors py-1.5 px-3 rounded-lg border border-[#1f2d45] hover:border-[#2a3a54]"
          >
            <Building2 size={16} />
            Switch to {isInstitutionView ? 'Student' : 'Institution'} View
          </button>

          <div className="h-6 w-px bg-[#1f2d45] mx-1"></div>

          <div className="relative">
            <button 
              onClick={() => setShowNotifPanel(!showNotifPanel)}
              className="p-2 relative text-subtle hover:text-primary transition-colors"
            >
              <Bell size={20} />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 bg-danger rounded-full border-2 border-[#080d1a]"></span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifPanel && (
              <div className="absolute top-full right-0 mt-2 w-80 bg-card border border-[#1f2d45] rounded-xl shadow-2xl z-50 overflow-hidden">
                <div className="p-3 border-b border-[#1f2d45] flex justify-between items-center bg-[#0d1321]">
                  <h3 className="font-bold text-sm">Notifications</h3>
                  <button 
                    onClick={() => setNotifications(prev => prev.map(n => ({...n, read: true})))}
                    className="text-xs text-accent-amber hover:text-amber-400"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map(n => (
                    <div 
                      key={n.id} 
                      onClick={() => setNotifications(prev => prev.map(notif => notif.id === n.id ? {...notif, read: true} : notif))}
                      className={`p-3 border-b border-[#1f2d45] last:border-0 flex gap-3 cursor-pointer transition-colors hover:bg-card-hover ${n.read ? 'opacity-60' : 'bg-[#151e32]'}`}
                    >
                      <div className="text-xl">{n.icon}</div>
                      <div>
                        <p className="text-sm leading-snug mb-1">{n.text}</p>
                        <p className="text-xs text-text-muted">{n.time}</p>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div className="p-6 text-center text-text-muted text-sm">No notifications</div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 ml-2 pl-2 cursor-pointer group">
            <div className="h-8 w-8 rounded-full bg-accent-amber text-slate-900 flex items-center justify-center font-bold text-sm shadow-sm">
              {studentName ? studentName.substring(0,2).toUpperCase() : 'ST'}
            </div>
            <ChevronDown size={14} className="text-subtle group-hover:text-primary transition-colors" />
          </div>
        </header>

        {/* CURRENT PAGE RENDERING */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto relative animate-in fade-in duration-100">
          {renderCurrentPage()}
        </main>

        {/* MODALS */}
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 py-12 pointer-events-none">
            <div className="bg-[#0b101e] border border-[#1f2d45] rounded-xl shadow-2xl w-full max-w-2xl max-h-full flex flex-col pointer-events-auto animate-in zoom-in-95 duration-200 overflow-hidden">
              <div className="p-4 border-b border-[#1f2d45] flex justify-between items-center bg-[#111827]">
                <h3 className="font-bold text-lg">
                  {activeModal === 'calendar' ? 'Upcoming Deadlines Calendar' :
                   activeModal === 'applications' ? 'My Applications' :
                   activeModal === 'matched' ? 'Matched Opportunities' :
                   activeModal === 'closing' ? 'Closing This Week' :
                   activeModal === 'skill' ? 'Skill Readiness Overview' :
                   activeModal === 'resume' ? 'Resume Checklist' : 'Details'}
                </h3>
                <button onClick={() => setActiveModal(null)} className="text-text-muted hover:text-white p-1"><X size={20}/></button>
              </div>
              <div className="p-6 overflow-y-auto flex-1">
                {activeModal === 'resume' && (
                  <div className="space-y-4">
                    <p className="text-subtle mb-4">Complete these items to improve your base Resume Score to 89%.</p>
                    {Object.keys(resumeChecklist).map((key) => (
                      <label key={key} className="flex items-center gap-3 p-3 bg-card border border-[#1f2d45] rounded-lg cursor-pointer hover:bg-card-hover transition-colors">
                        <input type="checkbox" checked={resumeChecklist[key]} onChange={() => setResumeChecklist(prev => ({...prev, [key]: !prev[key]}))} className="w-5 h-5 accent-accent-amber bg-[#080d1a] border-[#1f2d45]" />
                        <span className="text-sm font-medium capitalize text-primary">{key === 'metrics' ? 'Added quantified metrics (e.g. improved speed by 20%)' : key === 'links' ? 'Included active GitHub/LinkedIn links' : `Updated ${key} section`}</span>
                      </label>
                    ))}
                  </div>
                )}
                
                {activeModal === 'applications' && (
                  <div className="space-y-4">
                    {applications.length === 0 ? <p className="text-subtle text-center py-8">No applications tracked yet.</p> :
                      applications.map(app => (
                        <div key={app.id} className="p-4 bg-card border border-[#1f2d45] rounded-lg flex justify-between items-center">
                          <div>
                            <h4 className="font-bold mb-1">{app.title}</h4>
                            <p className="text-xs text-subtle">{app.organizer} • Applied: {app.date}</p>
                          </div>
                          <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#1f2d45] text-primary">{app.status}</span>
                        </div>
                      ))
                    }
                  </div>
                )}

                {['matched', 'closing', 'calendar'].includes(activeModal) && (
                  <div className="space-y-4">
                    {OPPORTUNITIES
                      .filter(o => activeModal === 'matched' ? o.match_score >= 70 : activeModal === 'closing' ? o.status === 'Closing Soon' : o.daysLeft <= 30)
                      .map(o => (
                        <div key={o.id} className="p-4 bg-card border border-[#1f2d45] rounded-lg flex justify-between items-center hover:border-accent-amber transition-colors cursor-pointer" onClick={() => { setActiveModal(null); setActiveDrawer(o); }}>
                          <div>
                            <h4 className="font-bold text-sm mb-1">{o.title}</h4>
                            <p className="text-xs text-subtle">{o.type} • {o.platform}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-bold text-accent-amber mb-1">{o.match_score}% Match</div>
                            <div className="text-[10px] text-subtle">{o.daysLeft} days left</div>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                )}

                {activeModal === 'skill' && (
                  <div className="text-center py-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-[#1f2d45] border-t-accent-amber border-r-accent-amber mb-6">
                      <span className="text-3xl font-bold">{Math.round(SKILLS.reduce((acc, s) => acc + Math.min(100, (s.current / s.required * 100)), 0) / SKILLS.length)}%</span>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Overall Preparedness</h3>
                    <p className="text-subtle max-w-sm mx-auto">Your skills are well aligned with Frontend/React roles. To unlock AI/ML roles, prioritize System Design and Cloud fundamentals.</p>
                    <button onClick={() => { setActiveModal(null); setCurrentPage('skill_heatmap'); }} className="mt-8 bg-accent-amber text-slate-900 font-bold px-6 py-2 rounded-lg">View Full Heatmap</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* OPPORTUNITY DRAWER */}
        {activeDrawer && (
          <div className="fixed inset-y-0 right-0 w-full max-w-[440px] bg-[#0b101e] border-l border-[#1f2d45] shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-[#1f2d45] bg-[#111827] sticky top-0 z-10">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] uppercase font-bold px-2.5 py-1.5 rounded bg-[#080d1a] border border-[#1f2d45] text-primary">{activeDrawer.type}</span>
                <button onClick={() => setActiveDrawer(null)} className="p-1 text-text-muted hover:text-white bg-[#080d1a] rounded border border-[#1f2d45]"><X size={18}/></button>
              </div>
              <h2 className="text-2xl font-bold mb-2 leading-tight pr-8">{activeDrawer.title}</h2>
              <p className="text-subtle flex items-center gap-2">{activeDrawer.organizer} • {activeDrawer.platform}</p>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <div className="p-6 border-b border-[#1f2d45]">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-sm text-text-muted uppercase tracking-wider">Astra Match Score</h3>
                  <span className={`text-xl font-bold ${activeDrawer.match_score >= 80 ? 'text-success' : activeDrawer.match_score >= 60 ? 'text-accent-amber' : 'text-danger'}`}>{activeDrawer.match_score}%</span>
                </div>
                <div className="h-2 w-full bg-[#080d1a] rounded-full overflow-hidden mb-4">
                  <div className={`h-full ${activeDrawer.match_score >= 80 ? 'bg-success' : activeDrawer.match_score >= 60 ? 'bg-accent-amber' : 'bg-danger'}`} style={{ width: `${activeDrawer.match_score}%` }} />
                </div>
                <p className="text-sm border-l-2 border-[#1f2d45] pl-3 text-subtle italic">"{activeDrawer.match_score > 80 ? 'Highly recommended based on your recent React projects and CGPA.' : activeDrawer.match_score > 60 ? 'Good match. Consider brushing up on secondary skills.' : 'Stretch opportunity. Significant upskilling required.'}"</p>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h3 className="font-bold text-sm text-text-muted uppercase tracking-wider mb-3">Key Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#080d1a] border border-[#1f2d45] p-3 rounded-lg">
                      <p className="text-xs text-subtle mb-1 flex items-center gap-1.5"><Clock size={12}/> Deadline</p>
                      <p className={`font-bold text-sm ${activeDrawer.daysLeft < 15 ? 'text-danger' : 'text-primary'}`}>{activeDrawer.deadline}</p>
                    </div>
                    <div className="bg-[#080d1a] border border-[#1f2d45] p-3 rounded-lg">
                      <p className="text-xs text-subtle mb-1 flex items-center gap-1.5"><Target size={12}/> Min CGPA</p>
                      <p className={`font-bold text-sm ${student.cgpa >= activeDrawer.min_cgpa ? 'text-success' : 'text-danger'}`}>{activeDrawer.min_cgpa}</p>
                    </div>
                    <div className="bg-[#080d1a] border border-[#1f2d45] p-3 rounded-lg">
                      <p className="text-xs text-subtle mb-1">Duration</p>
                      <p className="font-bold text-sm text-primary">{activeDrawer.duration}</p>
                    </div>
                    <div className="bg-[#080d1a] border border-[#1f2d45] p-3 rounded-lg">
                      <p className="text-xs text-subtle mb-1">Stipend/Prize</p>
                      <p className="font-bold text-sm text-primary">{activeDrawer.stipend || 'Unpaid / Prizes'}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-text-muted uppercase tracking-wider mb-3">Description</h3>
                  <p className="text-sm leading-relaxed text-subtle">{activeDrawer.description}</p>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-text-muted uppercase tracking-wider mb-3">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {activeDrawer.required_skills.map(sk => {
                      const hasSkill = student.skills.some(s => s.toLowerCase() === sk.toLowerCase());
                      return (
                        <span key={sk} className={`text-xs font-bold px-2.5 py-1.5 rounded border ${hasSkill ? 'bg-success/10 border-success text-success' : 'bg-[#080d1a] border-[#1f2d45] text-subtle'}`}>
                          {hasSkill ? '✓ ' : ''}{sk}
                        </span>
                      );
                    })}
                  </div>
                  {activeDrawer.required_skills.some(sk => !student.skills.some(s => s.toLowerCase() === sk.toLowerCase())) && (
                    <div className="mt-4 p-3 bg-danger/10 border border-danger/20 rounded-lg flex gap-3 items-start pr-4">
                      <AlertTriangle size={16} className="text-danger shrink-0 mt-0.5"/>
                      <div>
                        <p className="text-xs font-bold text-danger mb-1">Skill Gap Detected</p>
                        <p className="text-[10px] text-danger/80">You are missing required skills. Add prep tasks to your roadmap to close the gap before the deadline.</p>
                        <button onClick={() => {
                          setRoadmapTasks(prev => [...prev, { id: Date.now(), col: 'now', text: `Prep for ${activeDrawer.title}`, done: false, priority: 'HIGH', tag: 'PREP' }]);
                          addToast('Added prep task to Roadmap', 'success');
                        }} className="mt-2 text-[10px] font-bold text-danger border border-danger hover:bg-danger hover:text-white px-2 py-1 rounded transition-colors">
                          Add to Roadmap
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-[#1f2d45] bg-[#0b101e] space-y-3 shrink-0">
              <button onClick={() => { handleApply(activeDrawer); setActiveDrawer(null); }} disabled={applications.some(a => a.title === activeDrawer.title)}
                className={`w-full py-3.5 rounded-lg font-bold text-sm transition-colors flex items-center justify-center gap-2 ${applications.some(a => a.title === activeDrawer.title) ? 'bg-[#1f2d45] text-subtle border border-[#2a3a54] cursor-not-allowed' : 'bg-accent-amber hover:bg-amber-400 text-slate-900 border border-transparent shadow-lg shadow-accent-amber/10'}`}>
                {applications.some(a => a.title === activeDrawer.title) ? <><CheckCircle size={18}/> Already Applied</> : <><ExternalLink size={18}/> Apply on {activeDrawer.platform}</>}
              </button>
              
              <button onClick={() => toggleSaveOpp(activeDrawer.id)} className="w-full bg-[#080d1a] hover:bg-[#111827] border border-[#1f2d45] text-primary font-bold py-3 rounded-lg text-sm transition-colors flex items-center justify-center gap-2">
                <Bookmark size={16} className={savedOpps.includes(activeDrawer.id) ? 'fill-accent-amber text-accent-amber' : ''} />
                {savedOpps.includes(activeDrawer.id) ? 'Saved' : 'Save for Later'}
              </button>
            </div>
          </div>
        )}

        {/* OVERLAY for Drawer and Modals */}
        {(activeDrawer || activeModal) && (
          <div className="fixed inset-0 bg-[#080d1a]/80 backdrop-blur-sm z-40 transition-opacity cursor-pointer flex items-center justify-center" 
               onClick={() => { setActiveDrawer(null); setActiveModal(null); }}>
               {!activeDrawer && !activeModal && <div className="hidden"></div>}
          </div>
        )}

        {/* TOASTS PORTAL */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
          {toasts.map(t => (
            <div key={t.id} className={`bg-card text-white px-4 py-3 rounded-lg shadow-xl border-l-4 min-w-[300px] flex items-center justify-between pointer-events-auto animate-in slide-in-from-right-8 fade-in
              ${t.type === 'success' ? 'border-success' : t.type === 'error' ? 'border-danger' : 'border-accent-amber'}
            `}>
              <span className="text-sm font-medium">{t.message}</span>
              <button onClick={() => setToasts(prev => prev.filter(toast => toast.id !== t.id))} className="text-text-muted hover:text-white"><X size={16}/></button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
