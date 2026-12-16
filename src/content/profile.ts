export const profile = {
  name: "Vineet Trivedi",
  headline: "Data & Analytics Professional",
  role: "Analyst II – Consulting",
  employer: "Numerator (Kantar)",
  introduction:
    "I work with consulting teams in the US and Canada at Numerator (Kantar), where I use consumer and shopper data to answer business questions. Outside consulting, I work on quantitative research and applied data science, with interests in machine learning and analytical automation.",
  linkedin: "https://www.linkedin.com/in/vineettrivedi",
  github: "https://github.com/vin9381-triv",
  email: "vintriv2004@gmail.com",
  metrics: [
    { value: 2, suffix: "+", label: "Years of professional experience" },
    { value: 200, suffix: "+", label: "Analytical projects delivered" },
    { value: 50, suffix: "+", label: "FMCG brands supported" },
  ],
};

export const experience = [
  {
    organization: profile.employer,
    role: profile.role,
    previousRole: "Analyst – Consulting",
    period: "November 2024 – Present",
    summary:
      "Deliver market research and business analytics engagements from scoping through recommendations for US and Canadian markets.",
    responsibilities: [
      "Work with consultants to translate business questions into analytical plans across consumer, shopper, brand, retailer and category performance.",
      "Use segmentation, funnel and cohort analysis to study purchase behaviour and conversion. Analyse penetration, buy rate, repeat rate, purchase frequency, share of wallet, switching and leakage.",
      "Turn findings into dashboards, scorecards, executive presentations and recommendations. Automate recurring reporting with Excel, Power Query, Python and BI tools.",
      "Review analytical quality, mentor analysts and improve internal processes. Use AI to assist with project scoping, insight development and presentations.",
    ],
  },
  {
    organization: "Infinilux Corporation",
    role: "Data Analyst Intern",
    period: "2024",
    summary:
      "Analysed sales, customer and operational data to identify performance gaps and growth opportunities.",
    responsibilities: [
      "Cleaned and validated data and performed exploratory analysis.",
      "Built interactive Power BI dashboards for KPI reporting and automated reports with Excel and Power Query.",
    ],
  },
];

export const commercialImpact = [
  {
    category: "Opportunity identified",
    figure: "$3M+",
    detail:
      "Identified incremental revenue opportunities through customer, product and retail analysis.",
  },
  {
    category: "Estimated opportunity",
    figure: "70–90% estimated shopper leakage",
    detail:
      "Conversion and share-of-wallet analyses identified opportunities associated with an estimated $1.3M in incremental sales and 2.5% potential category growth.",
  },
  {
    category: "Estimated opportunity",
    figure: "20%+ potential increase in customer value",
    detail:
      "Evaluated buy rate, repeat rate and purchase frequency to identify acquisition opportunities associated with an estimated $7.5M in new-customer revenue.",
  },
  {
    category: "Segment comparison",
    figure: "30–45% higher spend and engagement",
    detail:
      "Identified high-value customer segments that outperformed category benchmarks on spend and engagement.",
  },
  {
    category: "Revenue potential",
    figure: "2–3× potential growth",
    detail:
      "Supported recommendations on assortment, pricing and distribution that indicated this level of revenue potential.",
  },
];

export const workflowImprovements = [
  "GPT-assisted scoping saved at least 10 minutes per project.",
  "AI-assisted presentation development saved at least 15 minutes per slide.",
  "Excel and Power Query automated recurring reports and dashboards.",
];

export const competencies = [
  {
    title: "Business and consumer analytics",
    skills:
      "Customer segmentation, funnel and cohort analysis, shopper behaviour, product performance, KPI reporting and opportunity sizing",
  },
  {
    title: "Statistics and research",
    skills:
      "Exploratory data analysis, hypothesis testing, correlation, time-series analysis and research methodology",
  },
  {
    title: "Applied machine learning",
    skills:
      "Natural language processing, sentiment analysis, information retrieval, recommendation systems and neural networks",
  },
  {
    title: "Business intelligence",
    skills:
      "Power BI, Tableau, advanced Excel, Power Query and dashboard development",
  },
  {
    title: "Programming and data management",
    skills:
      "Python, SQL, MongoDB, data preprocessing, ETL, reporting automation, Git and Docker",
  },
];

export const education = {
  degree: "Bachelor of Science in Data Science",
  university: "Navrachana University, Vadodara",
  period: "2021–2024",
  cgpa: "8.84/10",
  foundations:
    "Academic foundations in statistics, mathematics, machine learning, data analytics and research methodology.",
};

export const leadership = {
  organization: "National Cadet Corps",
  role: "Senior Under Officer",
  regiment: "1 Gujarat Composite Technical Regiment",
  credential: "NCC C Certificate, A Grade",
  camp: "National Trekking Camp, Amarkantak, June 2023",
  responsibilities:
    "Cadet leadership, training coordination and team development.",
};

export const languages = {
  english: {
    credential: "IELTS Academic",
    score: "Overall 8.0",
    level: "CEFR C1",
    subscores: [
      { label: "Listening", value: "9.0" },
      { label: "Reading", value: "8.5" },
      { label: "Writing", value: "7.0" },
      { label: "Speaking", value: "8.0" },
    ],
  },
  german: {
    credential: "Goethe-Zertifikat A1",
    score: "91/100",
    level: "Sehr Gut",
  },
};
