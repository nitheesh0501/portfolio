/* ===== EDIT HERE: add or change entries and the page rebuilds itself. =====
   Optional fields: img:"images/shot.webp" (screenshot), url:"https://…" (certificate link). */
const DATA = {
experience: [
  { role:"Full Stack Developer Intern", org:"DGI WORX", type:"On-site internship", when:"Since Nov 25, 2026", current:true,
    text:"Gaining practical experience in full-stack development while working in an on-site development environment." },
  { role:"AI for Sustainability Virtual Internship", org:"1M1B × IBM SkillsBuild, supported by AICTE", type:"Virtual internship", when:"May – Jun 2026",
    text:"Worked with Agentic AI and RAG (Retrieval-Augmented Generation) concepts through guided, UN SDG-aligned problem-solving exercises." }
],
projects: [
  { featured:true, title:"BankShield AI", status:"live", award:"5th Overall · 1800+ submissions",
    text:"A contextual safety layer for digital banking: a dual-custody UPI concept protecting senior citizens from digital-arrest and coercion scams, with dynamic safe-spend caps, guardian co-signing, vernacular voice guidance and a sub-50ms duress circuit breaker before funds leave the account. Pitched at RECURSION 2.0 and Innovation Unbound (VIT Chennai).",
    tech:["Supabase","Realtime","Fintech","UX for Seniors"], demo:"https://bankshield-ai-three.vercel.app/", img:"" },
  { featured:true, title:"LearnSphere AI", status:"live",
    text:"An AI-powered learning platform that classifies Internal Assessment scores, flags weak topics and generates a personalised study plan, with a separate dashboard for faculty to track at-risk students. Built with a team for ISTE Hackathon 2026, with semester-wise IA analysis, downloadable reports and an academic readiness score.",
    tech:["React","Vite","Tailwind CSS","Flask","REST API","Vercel"], demo:"https://learnsphere-ai-ten.vercel.app/", repo:"https://github.com/nitheesh0501/learnsphere-ai", img:"" },
  { title:"Energy Consumption Dashboard", status:"live",
    text:"A dashboard visualising energy consumption across 5 categories with bar, line and pie charts, plus automated summary reporting to cut down manual analysis. Presented at IMPULSE 2026 (Smart Energy Challenge).",
    tech:["JavaScript","Chart.js","HTML5","CSS3"], demo:"https://nitheesh0501.github.io/energy-dashboard/", repo:"https://github.com/nitheesh0501/energy-dashboard", img:"" },
  { title:"Smart Timetable Generator", status:"desktop",
    text:"An academic timetable scheduling tool using a backtracking algorithm to resolve conflicts automatically. Built both a Java Swing UI version and a database-backed version using JDBC and SQLite for persistent storage of timetable and faculty data.",
    tech:["Java","JDBC","SQLite","Backtracking"], note:"Desktop app, no live link", img:"" },
  { title:"UniNotes", status:"shipped",
    text:"A centralised academic resource platform solving campus-wide resource fragmentation, with structured, department-wise categorisation giving 100+ students instant access to study material. Built at DEV ARENA’26 – 1.0.",
    tech:["HTML5","CSS3","JavaScript"], note:"Repository link coming soon", img:"" }
],
achievements: [
  { title:"Innovation Unbound: 5th Overall", sub:"BankShield AI", text:"Selected among the Top 300 teams from 1800+ submissions, then placed 5th overall after a 24-hour build round.", img:"" },
  { title:"ISTE Hackathon 2026", sub:"Easwari Engineering College · LearnSphere AI", text:"Designed and developed LearnSphere AI, an AI-powered academic performance platform, within the hackathon.", img:"" },
  { title:"DEV ARENA’26 – 1.0", sub:"8-hour hackathon · Easwari Engineering College", text:"Built and presented UniNotes, a department-wise academic note-sharing platform.", img:"" },
  { title:"IMPULSE 2026: Smart Energy Challenge", sub:"Chennai Institute of Technology", text:"Presented a smart energy monitoring dashboard and received a Certificate of Participation.", img:"" },
  { title:"Convolve 4.0", sub:"Pan-IIT AI/ML hackathon", text:"Participated in the preliminary round.", img:"" },
  { title:"30 Days of LeetCode", sub:"Problem solving in C and Java", text:"Completed a 30-day daily problem-solving challenge.", img:"" }
],
skills: {
  "Programming":["Java","C","Python","JavaScript"],
  "Frontend":["HTML","CSS","React","Vite","Tailwind CSS","Chart.js"],
  "Backend":["Python","Flask","REST APIs","Supabase"],
  "Database":["SQL","SQLite","Firebase"],
  "Core CS":["Data Structures & Algorithms","Object-Oriented Programming","Database Fundamentals"],
  "Tools":["Git","GitHub","VS Code","Vercel","GitHub Pages"],
  "Interests":["Artificial Intelligence","Machine Learning","Full Stack Development"]
}};

/* Edit here to update certificates on BOTH pages.
   Fields: group, title, org; optional: url (verify link), img (e.g. "images/nptel-mis.webp"). */
const CERTS = [
  { group:"NPTEL Elite", title:"Management Information System", org:"IIT Kharagpur · 80%" },
  { group:"NPTEL Elite", title:"The Joy of Computing Using Python", org:"IIT Madras · 75%" },
  { group:"NPTEL Elite", title:"Enhancing Soft Skills and Personality", org:"IIT Kanpur · 73%" },
  { group:"AI & Cloud", title:"Oracle Fusion AI Agent Studio Certified Foundations Associate (Rel 1)", org:"Oracle University" },
  { group:"AI & Cloud", title:"Vector Search Fundamentals", org:"MongoDB" },
  { group:"AI & Cloud", title:"RAG with MongoDB", org:"MongoDB" },
  { group:"AI & Cloud", title:"AI Agents with MongoDB", org:"MongoDB" },
  { group:"AI & Cloud", title:"AI Skills Passport", org:"EY and Microsoft" },
  { group:"AI & Cloud", title:"Turn Ideas into Reality with Vibe Coding", org:"IBM SkillsBuild" },
  { group:"AI & Cloud", title:"AI for Sustainability Virtual Internship", org:"1M1B × IBM SkillsBuild, supported by AICTE" },
  { group:"Cisco Networking Academy", title:"Security and Connectivity Support", org:"Cisco Networking Academy" },
  { group:"Cisco Networking Academy", title:"Introduction to Modern AI", org:"Cisco Networking Academy" },
  { group:"Cisco Networking Academy", title:"HTML Essentials", org:"Cisco Networking Academy" },
  { group:"Forage Job Simulations", title:"Deloitte Australia Cyber Job Simulation", org:"Forage" },
  { group:"Forage Job Simulations", title:"Tata Data Visualisation Job Simulation", org:"Forage" },
  { group:"Forage Job Simulations", title:"BCG X GenAI Job Simulation", org:"Forage" },
  { group:"Other", title:"Basic Commands in Linux", org:"Course completion" }
];
