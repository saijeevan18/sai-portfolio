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
  bio: `I am an Electronics & Communication Engineering student transitioning my analytical and problem-solving skills into Data Analytics. I specialize in turning complex, raw datasets into clear, actionable business stories through interactive dashboards (Power BI, Tableau, Excel) and relational database querying (SQL/MySQL). With a strong foundation in Python for data manipulation and machine learning, I am eager to leverage my technical expertise and business-centric analytics mindset to drive data-driven decision-making.`,
  interests: ['Data Analytics', 'AI & Deep Learning', 'Python & Automation'],
  // social / contact links
  socials: {
    github: 'https://github.com/saijeevan18',
    linkedin: 'https://www.linkedin.com/in/sai-jeevanand/',
    email: 'saijeevan8822@gmail.com',
    phone: 'tel:+916374625148'
  },
}

// Skills displayed in the grid. { emoji, name, logo }
export const skills = [
  { emoji: '🐍', name: 'Python' },
  { emoji: '🗄️', name: 'SQL' },
  { emoji: '📊', name: 'Power BI' },
  { emoji: '📈', name: 'Excel' },
  { logo: 'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/mysql.svg', name: 'MySQL' },
  { logo: 'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/tableau.svg', name: 'Tableau' },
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
    title: 'Supply Chain Performance Dashboard | Power BI',
    description:
      'Built an interactive Power BI dashboard to monitor supply chain performance, analyze supplier delays, shipment distribution, lead times, delivery efficiency, fill rates, and defect rates. The project uses Power Query for data transformation and DAX for KPI calculations, with interactive slicers enabling users to explore performance across suppliers, countries, warehouses, product categories, and shipping modes.',
    tags: ['Power BI', 'DAX', 'Power Query', 'Data Analysis'],
    image: '/Projects/supply_chain_dashboard.PNG',
  },
  {
    title: 'Swiggy Restaurant Intelligence Analysis',
    description:
      'Built an end-to-end data analytics solution using Python (Pandas), MySQL, and Power BI. Cleaned and transformed 100K+ restaurant records, solved 30 real-world business questions using SQL, and developed an interactive dashboard to analyze pricing, ratings, cuisines, offers, and location-wise trends.',
    tags: ['Python', 'Pandas', 'MySQL', 'Power BI', 'SQL'],
    image: '/Projects/swiggy_dashboard.PNG',
  },
  {
    title: 'Zepto Inventory Analysis Dashboard | MySQL & Power BI',
    description:
      'Developed an interactive Power BI dashboard and SQL analysis for Zepto inventory data to visualize pricing, discounts, stock availability, and category insights.',
    tags: ['Power BI', 'DAX', 'SQL'],
    image: '/Projects/zepto-dashboard.png',
  },
  {
    title: 'Interactive Sales Dashboard (Microsoft Excel)',
    description:
      'Designed a dynamic sales dashboard in Excel using Pivot Tables, Pivot Charts, Slicers, and KPI cards to visualize sales performance, customer insights, product categories, payment methods, and city-wise analysis for data-driven decision-making.',
    tags: ['Excel', 'Pivot Tables', 'Data Visualization'],
    image: '/Projects/interactive_sales_dashboard_excel.PNG',
  },
  {
    title: 'Hair and Scalp Disease Detection',
    description:
      'Built a deep learning image classifier (CNN) for multi-class hair and scalp disease detection. Applied image preprocessing, model training, and evaluation for accurate disease classification',
    tags: ['Python', 'Machine Learning', 'CNN'],
    image: '/Projects/hair-disease.png',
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
    title: 'Tata Data Visualisation: Empowering Business with Effective Insights Job Simulation',
    issuer: 'Forage',
    year: '2026',
    image: '/Certification Images/Tata Data Visualiztion Certificate_page-0001.jpg',
  },
  {
    title: 'Deloitte Australia Data Analytics Job Simulation',
    issuer: 'Forage',
    year: '2026',
    image: '/Certification Images/Deloitee Data Analytics Job Simulation.jpg',
  },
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
