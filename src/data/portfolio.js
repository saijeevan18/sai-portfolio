// =============================================================
//  Portfolio data — edit this file to update site content.
//  Keep everything in one place for easy updates.
// =============================================================

export const profile = {
  name: 'Sai Jeevanand K S',
  monogram: 'SJ',
  role: 'Data Analyst | Python Developer | SQL | Power BI | AI Enthusiast',
  tagline: 'Transforming Data into Insights',
  status: 'Available for opportunities',
  // bio for the About section
  bio: `I'm an Electronics & Communication Engineering student with a deep
  fascination for data, code, and the circuits that connect them. From
  building deep-learning models to crafting dashboards that turn raw
  numbers into stories, I love sitting at the intersection of hardware
  thinking and software craft.`,
  interests: ['Data Analytics', 'AI & Deep Learning', 'Python & Automation'],
  // social / contact links
  socials: {
    github: 'https://github.com/saijeevan18',
    linkedin: 'https://www.linkedin.com/in/sai-jeevanand/',
    email: 'saijeevan8822@gmail.com',
    phone: 'tel:+916374625148'
  },
}

// Skills displayed in the grid. { emoji, name }
export const skills = [
  { emoji: '🐍', name: 'Python' },
  { emoji: '🗄️', name: 'SQL' },
  { emoji: '📊', name: 'Power BI' },
  { emoji: '📈', name: 'Excel' },
  { emoji: '🐬', name: 'MySQL' },
  { emoji: '🔀', name: 'Git' },
  { emoji: '🐙', name: 'GitHub' },
  { emoji: '⚙️', name: 'n8n' },
  { emoji: '🧠', name: 'Deep Learning' },
  { emoji: '📉', name: 'Data Visualization' },
  { emoji: '🔍', name: 'Data Analytics' },
  { emoji: '🤖', name: 'AI' },
]

// Projects — { title, description, tags[], image?, link? }
// `image` is a path under /public and is shown as a thumbnail.
// Clicking the thumbnail opens the full image in a lightbox.
export const projects = [
  {
    title: 'Hair and Scalp Disease Detection',
    description:
      'Developed a hair and scalp disease classification system using deep learning models and explainable image diagnostics',
    tags: ['Python', 'Machine Learning', 'CNN'],
    image: '/Projects/hair-disease.png',
  },
  {
    title: 'Zepto Inventory Analysis Dashboard | MySQL & Power BI',
    description:
      'Developed an interactive Power BI dashboard and SQL analysis for Zepto inventory data to visualize pricing, discounts, stock availability, and category insights.',
    tags: ['Power BI', 'DAX', 'SQL'],
    image: '/Projects/zepto-dashboard.png',
  },
  {
    title: 'Log Analyser Using Python',
    description:
      'Built a Log Analyzer using Python to parse system logs, count error patterns, and assist in debugging and performance monitoring',
    tags: ['Python'],
    image: '/Projects/log-analyser.png',
  },
]

// Certificates — { title, issuer, year, image, link? }
// `image` is a path under /public and is shown as a thumbnail.
// Clicking the thumbnail opens the full image in a new tab.
export const certificates = [
  {
    title: 'AI Dashboard Workshop',
    issuer: 'Skill Nation · Mr. Hardik Raja (Microsoft Certified Expert)',
    year: '2026',
    image: '/Certification Images/Ai Dashboard Workshop.jfif',
  },
  {
    title: 'AI Tools Workshop',
    issuer: 'be10X · Aditya Goenka & Aditya Kachave',
    year: '2026',
    image: '/Certification Images/Ai Tools Workshop.jfif',
  },
  {
    title: 'Freedom with AI Masterclass',
    issuer: 'Freedom with AI · Avinash Mada',
    year: '2026',
    image: '/Certification Images/Freedom With Ai Masterclass.jfif',
  },
]

// Education — { date, institution, degree, metric (CGPA / %)}
export const education = [
  {
    date: '2022 — 2026',
    institution: 'Vel Tech Multi Tech Engineering College',
    degree: 'B.E. Electronics & Communication Engineering',
    metric: 'CGPA — 7.35',
  },
  {
    date: '2021 — 2022',
    institution: 'DON BOSCO MATRICULATION HR SEC SCHOOL',
    metric: 'Percentage — 66%',
  },
]
