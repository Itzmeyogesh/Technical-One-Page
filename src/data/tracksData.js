import {
  BarChart3,
  BrainCircuit,
  Code2,
  Globe2,
  ShieldCheck,
} from "lucide-react";

export const tracksData = [
  {
    id: "qa-automation",
    title: "QA Automation Engineering",
    icon: ShieldCheck,
    description:
      "Build reliable automated test suites and integrate quality checks into modern delivery pipelines.",
    stack: ["Playwright", "Selenium WebDriver", "Rest Assured", "Jenkins CI/CD", "Cucumber BDD"],
    role: "QA Automation Engineering Intern",
    cohort: "Next Batch: Jan 2027 • Open",
    capstone: "A cross-browser end-to-end test suite with API coverage and a CI quality gate.",
    modules: [
      ["Week 1 · Testing foundations", "Test strategy, test cases, defect lifecycle, JavaScript/Java refresh, and browser tooling."],
      ["Week 2 · Browser automation", "Build robust Playwright and Selenium WebDriver tests with fixtures, locators, and reporting."],
      ["Week 3 · API & BDD", "Validate REST APIs with Rest Assured and express acceptance criteria using Cucumber BDD."],
      ["Week 4 · CI & capstone", "Run suites in Jenkins, reduce flaky tests, and present an end-to-end quality engineering project."],
    ],
  },
  {
    id: "ai-machine-learning",
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    description:
      "Go from practical Python data workflows to evaluating and deploying useful AI solutions.",
    stack: ["Python", "LLMs", "Prompt Engineering", "Model Deployment", "Data Pipelines"],
    role: "AI & Machine Learning Intern",
    cohort: "Next Batch: Jan 2027 • Open",
    capstone: "A documented AI application with a reproducible data pipeline and model evaluation.",
    modules: [
      ["Week 1 · Python & data", "Python foundations, data cleaning, exploratory analysis, and reproducible notebooks."],
      ["Week 2 · Machine learning", "Feature engineering, supervised learning, evaluation metrics, and model selection."],
      ["Week 3 · LLM applications", "LLM fundamentals, prompt engineering, responsible evaluation, and application patterns."],
      ["Week 4 · Deployment & capstone", "Package a model, build an inference workflow, and present a tested AI solution."],
    ],
  },
  {
    id: "java-full-stack",
    title: "Java Full-Stack Development",
    icon: Code2,
    description:
      "Create maintainable Java services and connect them to relational data through production-minded APIs.",
    stack: ["Core Java", "Spring Boot", "RESTful Microservices", "MySQL", "Git"],
    role: "Java Full-Stack Development Intern",
    cohort: "Next Batch: Jan 2027 • Open",
    capstone: "A Spring Boot and MySQL application with documented REST endpoints and version-controlled delivery.",
    modules: [
      ["Week 1 · Core Java", "Object-oriented programming, collections, exceptions, testing basics, and Git workflows."],
      ["Week 2 · Spring Boot", "Build REST endpoints, validation, service layers, and consistent error responses."],
      ["Week 3 · Data & services", "Model relational data in MySQL and explore service boundaries and API integration."],
      ["Week 4 · Capstone delivery", "Complete, test, document, and demonstrate a Java application with a clean Git history."],
    ],
  },
  {
    id: "modern-web",
    title: "Modern Web Development",
    icon: Globe2,
    description:
      "Design and ship responsive web experiences with accessible interfaces and modern React patterns.",
    stack: ["React", "Tailwind CSS", "JavaScript ES6+", "Responsive UI", "Deployment"],
    role: "Modern Web Development Intern",
    cohort: "Next Batch: Jan 2027 • Open",
    capstone: "A responsive, accessible React application with a polished interface and deployment checklist.",
    modules: [
      ["Week 1 · Web foundations", "Semantic HTML, CSS layout, JavaScript ES6+, and responsive design principles."],
      ["Week 2 · React", "Components, state, forms, routing, and reusable interface patterns."],
      ["Week 3 · UI quality", "Tailwind CSS, accessibility, responsive testing, and performance fundamentals."],
      ["Week 4 · Ship & present", "Deploy a complete project, document decisions, and present the finished experience."],
    ],
  },
  {
    id: "power-bi-analytics",
    title: "Power BI & Data Analytics",
    icon: BarChart3,
    description:
      "Turn raw business data into clear, interactive reporting with sound models and decision-ready insights.",
    stack: ["DAX", "Power Query", "SQL Data Modeling", "Interactive Dashboards"],
    role: "Power BI & Data Analytics Intern",
    cohort: "Next Batch: Jan 2027 • Open",
    capstone: "An interactive executive dashboard with a documented data model and business insight summary.",
    modules: [
      ["Week 1 · Data preparation", "Explore datasets, clean and transform sources with Power Query, and define data quality checks."],
      ["Week 2 · SQL & modeling", "Shape relational data with SQL and build a clear, performant analytical model."],
      ["Week 3 · DAX & reporting", "Create measures, time intelligence, and interactive visual stories in Power BI."],
      ["Week 4 · Capstone dashboard", "Publish an executive-ready dashboard and explain its metrics and recommendations."],
    ],
  },
];
