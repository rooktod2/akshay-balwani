// Single source of truth for the site's content.
// Every claim here comes from Akshay's resume or the previous site — keep it that way.

export const profile = {
  name: "Akshay Balwani",
  title: "Senior Full Stack Engineer",
  email: "balwani.akshay@gmail.com",
  location: "Ahmedabad, India",
  timezone: "IST (UTC+5:30)",
  availability:
    "Open to senior remote roles in backend, API and DevOps engineering.",
  headline: "I build and run the backend behind real-money products.",
  intro:
    "Senior full stack engineer with 6+ years in production. As founding engineer at SuperFi, a UK fintech, I took the platform from zero to 7,500+ users — owning the payments, data and AWS infrastructure behind it.",
  links: {
    github: "https://github.com/rooktod2",
    linkedin: "https://www.linkedin.com/in/balwaniakshay95/",
    x: "https://x.com/balluiam",
  },
};

// The ledger on the home page. Figures are right-aligned like a statement.
export const trackRecord = [
  { item: "Users on the SuperFi platform, built from zero", figure: "7,500+" },
  { item: "Monthly active users on SuperFi", figure: "500+" },
  { item: "Engineers led at Acquaint Softtech", figure: "6–7" },
  { item: "Years shipping production systems", figure: "6+" },
];

export const caseStudy = {
  name: "SuperFi",
  role: "Founding Engineer",
  context: "UK-based fintech, remote team",
  period: "Oct 2024 – Present",
  summary:
    "I architected and built the full SuperFi product — frontend, backend and AWS infrastructure — and took it from zero to 7,500+ users and 500+ monthly actives.",
  sections: [
    {
      heading: "Payments and money movement",
      points: [
        "Open Banking integration and real-money payment flows with TrueLayer.",
        "Fraud prevention and validation layers to cut risk and raise transaction success.",
        "Core backend systems for payments, financial data and user workflows.",
      ],
    },
    {
      heading: "Rewards",
      points: [
        "Cashback and voucher system on Tillo, including purchase flows and reward logic.",
      ],
    },
    {
      heading: "Infrastructure and delivery",
      points: [
        "Owned production on AWS: EC2, RDS, ALB and WAF, for availability and security.",
        "CI/CD on GitLab with deployments managed through PM2.",
      ],
    },
    {
      heading: "Product",
      points: [
        "Worked with product on system design, feature scope and roadmap decisions.",
      ],
    },
  ],
  stack: [
    "Node.js",
    "PostgreSQL",
    "React",
    "React Native",
    "TrueLayer",
    "Tillo",
    "Firebase",
    "AWS",
    "GitLab CI/CD",
  ],
};

export const experience = [
  {
    period: "Oct 2024 – Present",
    role: "Founding Engineer",
    company: "SuperFi",
    place: "UK, remote",
    points: [
      "Built and scaled the platform from 0 to 7,500+ users and 500+ MAU.",
      "Architected the full stack across frontend, backend and AWS.",
      "Shipped Open Banking payments, cashback and vouchers, and fraud checks.",
    ],
  },
  {
    period: "Jul 2021 – Sep 2024",
    role: "Full Stack Developer, then team lead",
    company: "Acquaint Softtech",
    place: "Ahmedabad",
    points: [
      "Built APIs and interfaces with Node.js, React, PostgreSQL, MongoDB and AWS.",
      "Grew into leading a team of 6–7 engineers.",
      "Owned system design, technical decisions and end-to-end delivery.",
    ],
  },
  {
    period: "2020 – 2021",
    role: "Node.js Developer",
    company: "XongoLab Technologies",
  },
  { period: "2020", role: "Node.js Developer", company: "DOT Infotech" },
  { period: "2019", role: "Junior Engineer", company: "Kevin Technologies" },
  {
    period: "2015 – 2016",
    role: "Engineering Intern",
    company: "Forbes Marshall",
  },
];

export const skillGroups = [
  {
    name: "Backend and data",
    items: [
      "Node.js",
      "Express",
      "TypeScript",
      "REST API design",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Supabase",
    ],
  },
  {
    name: "Payments and integrations",
    items: [
      "Open Banking (TrueLayer)",
      "GoCardless",
      "Tillo",
      "Firebase",
      "JWT and OAuth2",
      "Push notifications",
    ],
  },
  {
    name: "Cloud and DevOps",
    items: [
      "AWS EC2, RDS, ALB, WAF, S3",
      "GitLab CI/CD",
      "PM2",
      "Docker",
      "Nginx",
      "Linux",
    ],
  },
  {
    name: "Frontend and mobile",
    items: ["React", "React Native", "Next.js", "Redux", "Tailwind CSS"],
  },
];

export const otherWork = [
  {
    title: "Production infrastructure",
    text: "EC2 and RDS behind a load balancer and WAF, shipped through GitLab pipelines and run with PM2.",
  },
  {
    title: "Notifications and data features",
    text: "Real-time notifications and data-driven features with Firebase, plus AI-assisted capabilities.",
  },
  {
    title: "Team delivery at Acquaint",
    text: "Client applications across backend, frontend and database, delivered with a team of 6–7 engineers.",
  },
];

export const education = [
  {
    degree: "MS, Electrical Engineering",
    school: "Cleveland State University",
    period: "2016 – 2018",
  },
  {
    degree: "B.Tech, Electronics and Communications Engineering",
    school: "Symbiosis Institute of Technology",
    period: "2012 – 2016",
  },
];
