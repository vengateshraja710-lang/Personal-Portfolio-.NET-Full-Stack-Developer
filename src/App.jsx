import "./App.css";

const skills = [
  {
    number: "01",
    title: "Backend Engineering",
    description: "Building reliable application logic and scalable services.",
    items: ["C#", ".NET Core", ".NET 8", "ASP.NET Web API", "ASP.NET MVC", "WPF", "XAML"],
  },
  {
    number: "02",
    title: "Frontend Development",
    description: "Creating responsive, intuitive user experiences.",
    items: ["React.js", "JavaScript", "HTML5", "CSS3"],
  },
  {
    number: "03",
    title: "Data & Persistence",
    description: "Working with relational data, queries and optimization.",
    items: ["PostgreSQL", "SQL Server", "Query Profiling", "Database Design"],
  },
  {
    number: "04",
    title: "Tools & Delivery",
    description: "Supporting development quality and delivery workflows.",
    items: ["Git", "Docker", "Postman", "Visual Studio", "VS Code", "CI/CD"],
  },
];

const projects = [
  {
    number: "01",
    category: "FULL STACK DEVELOPMENT",
    title: "Employee Management System",
    description:
      "A full-stack employee management application focused on organizing employee information and streamlining administrative workflows.",
    stack: ["React.js", "ASP.NET Core", "PostgreSQL"],
    link: "https://github.com/vengateshraja710-lang/dotnet-react-employee-management",
    linkLabel: "Explore on GitHub",
  },
  {
    number: "02",
    category: "HEALTHCARE PLATFORM",
    title: "Hospital Appointment Platform",
    description:
      "A web-first healthcare appointment platform concept designed around appointment booking and multiple user roles.",
    stack: ["React.js", "ASP.NET Core Web API", "PostgreSQL"],
    link: "",
    linkLabel: "Project overview",
  },
  {
    number: "03",
    category: "BLOCKCHAIN & HEALTHCARE",
    title: "Effective Ledger and Decentralization in Healthcare Using Blockchain",
    description:
      "An academic project exploring blockchain architecture, decentralized ledger concepts, security and healthcare data management.",
    stack: ["Java", "Blockchain", "Decentralized Systems"],
    link: "",
    linkLabel: "Academic project",
  },
];

const experience = [
  {
    period: "JAN 2023 — PRESENT",
    role: "Software Developer",
    company: "Sardonyx Technologies Private Limited",
    location: "Thanjavur, India",
    project: "Snappy VMS (Video Management Server)",
    points: [
      "Contributed to a SIRA-approved Video Management Server platform for enterprise deployments across Dubai.",
      "Developed WPF/XAML user-interface components and optimized server-side execution handlers in the .NET 8 ecosystem.",
      "Worked with PostgreSQL schema configuration, metadata structures and query profiling to improve data access.",
      "Supported sprint planning, code reviews, integration quality checks and technical issue resolution.",
      "Designed contextual assistant workflows using the ChatGPT API to support product automation.",
    ],
  },
  {
    period: "JAN 2022 — JUN 2022",
    role: "Java Developer Trainee – Intern",
    company: "Shiash Info Solution Pvt. Ltd",
    location: "Chennai, India",
    project: "Effective Ledger and Decentralization in Healthcare Using Blockchain",
    points: [
      "Worked on a blockchain-based healthcare ledger system using the Java platform.",
      "Gained practical exposure to blockchain architecture, security and decentralized systems.",
    ],
  },
  {
    period: "DEC 2020 — DEC 2021",
    role: "Maintenance Data Analyst",
    company: "White House Private Limited",
    location: "Andhra Pradesh, India",
    project: "Maintenance data analysis",
    points: [
      "Collected and analyzed mechanical data from sensors and operational logs.",
