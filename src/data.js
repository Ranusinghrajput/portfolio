export const skillGroups = [
  {
    category: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'jQuery', 'AJAX', 'Bootstrap'],
  },
  {
    category: 'Java',
    skills: ['Core Java', 'Advanced Java', 'OOP', 'Collections', 'Exception Handling'],
  },
  {
    category: 'Java Technologies',
    skills: ['JDBC', 'JSP', 'Servlets', 'Spring MVC', 'REST API'],
  },
  {
    category: 'Database',
    skills: ['MySQL', 'SQL', 'Joins', 'Stored Procedures'],
  },
  {
    category: 'Frameworks',
    skills: ['Spring Boot', 'Hibernate', 'React', 'Bootstrap'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'Eclipse', 'VS Code', 'Postman'],
  },
]

export const experience = [
  {
    role: 'Frontend Development Intern',
    company: 'Pinnacle Infotech',
    location: 'Kharghar, Navi Mumbai',
    period: 'Nov 2025 – Apr 2026',
    points: [
      'Built responsive, cross-browser-compatible web pages and reusable UI components using HTML, CSS, JavaScript, React.js, and Bootstrap for live client projects',
      'Partnered with the development team to enhance existing web applications, translating design requirements into working frontend features',
      'Identified, tested, and fixed UI bugs across browsers and devices, improving interface consistency and overall user experience',
      'Used Git for version control in a collaborative workflow, and picked up practical debugging habits from senior developers',
    ],
  },
]

export const projects = [
  {
    name: 'Institute Management System',
    tag: 'Full-stack project',
    description:
      'A platform for an IT training institute: admissions, fees, attendance and job placements, with separate portals for admins, teachers and students.',
    points: [
      'Placements go only to the students the admin selects, with tracked responses from Sent to Selected',
      'Fee status (Paid, Partial, Pending, Overdue) is calculated from installments and due dates',
      'JWT login, BCrypt passwords and DTOs, so each role only sees the data it may see',
      'Responsive on phone and desktop, with dark mode',
    ],
    stack: ['Java 21', 'Spring Boot', 'Spring Security + JWT', 'MySQL', 'React', 'Tailwind CSS'],
    github: null, // paste your repository URL here when it is on GitHub
    preview: '/showcase/institute.html',
    address: 'institute portal · sample data',
  },
  {
    name: 'ShopEase',
    tag: 'E-commerce frontend',
    description:
      'A responsive e-commerce frontend with product filtering, price sorting, live search suggestions, product detail views and cart management.',
    points: [
      'Responsive across desktop, tablet and mobile breakpoints',
      'Reusable React components with animated transitions and efficient state management',
      'Filtering, sorting, live search and a full cart flow',
    ],
    stack: ['React.js', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/Ranusinghrajput/ShopEaseWebsite',
    preview: '/showcase/shopease.html',
    address: 'shopease · sample data',
  },
]

export const education = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'Mumbai University',
    period: '2021 – 2024',
    score: 'CGPI: 7.89',
  },
  {
    degree: 'HSC',
    school: "ICLE'S M.J. College, Vashi",
    period: '2019 – 2021',
    score: '70.50%',
  },
  {
    degree: 'SSC',
    school: 'IES Navi Mumbai High School',
    period: '2019',
    score: '64.20%',
  },
]