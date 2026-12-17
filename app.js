"use strict";

const PROJECTS = [
  {
    id: "cricpulse-engine",
    badge: "Flagship · Live GenAI / MCP",
    flagship: true,
    title: "CricPulse Engine",
    shortDesc:
      "Production FastAPI-to-FastMCP + DuckDB/Parquet OLAP engine over 1,243 IPL matches (295,732 deliveries), actively used by 7–10 users inside Claude for natural-language queries.",
    problem:
      "Raw Cricsheet telemetry suffers from schema noise, broken cricket math (decimal overs, cap exclusions), and high memory usage on 512 MB tiers.",
    features: [
      "Bronze/Silver DuckDB + Apache Parquet pipeline executing analytical aggregations in <30ms",
      "FastMCP 4.2.9 Streamable HTTP server (/mcp) exposing 10 live LLM tools + ipl-mcp-client Stdio proxy used by 7–10 active Claude users",
      "Tiered sliding-window rate limiter, reverse-proxy XFF IP parsing, OWASP headers, 132 pytest tests, 0 Mypy/Flake8 issues"
    ],
    tags: ["Python", "FastAPI", "FastMCP", "MCP", "LLM Tool Calling", "Claude", "DuckDB", "Apache Parquet", "Docker", "pytest"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/ShaikhHamza104/CricPulse-Engine" },
      { label: "Live API Docs", url: "https://cricpulse-engine.onrender.com/docs" },
      { label: "MCP Endpoint", url: "https://cricpulse-engine.onrender.com/mcp" }
    ]
  },
  {
    id: "cricpulse-portal",
    badge: "MCP Control Plane",
    flagship: true,
    title: "CricPulse Portal",
    shortDesc:
      "Django 5.2 + PostgreSQL 18 developer control plane managing API key lifecycle, real-time Engine verification, and an interactive IPL analytics showcase.",
    problem:
      "Analytical APIs need self-service developer onboarding, cryptographic key revocation, and isolated web rendering without DuckDB memory contention.",
    features: [
      "SHA-256 hashed cric_live_ API keys with one-time reveal, masking, and instant revocation",
      "Constant-time HMAC internal verification (/api/internal/verify-key/) and SSRF route allowlist on /analytics/proxy/",
      "Built via structured XML + Markdown prompt engineering, personally security-audited & verified with 61 pytest tests"
    ],
    tags: ["Django 5.2", "PostgreSQL 18", "Python", "XML + Markdown Prompting", "MCP Control Plane", "pytest", "Render"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/ShaikhHamza104/CricPulse-Portal" },
      { label: "Live Portal", url: "https://cricpulse-portal.onrender.com" }
    ]
  },
  {
    id: "olist-analytics",
    badge: "Data Engineering",
    flagship: false,
    title: "Brazilian E-Commerce Analytics",
    shortDesc:
      "~100K real Olist e-commerce orders modeled in MySQL 8.0 (3NF) and exported to a 7-table Star Schema in Parquet with Power BI reporting.",
    problem:
      "Raw transactional tables make multi-dimensional cohort, seller performance, and delivery SLA analysis slow and inconsistent.",
    features: [
      "Normalized 3NF MySQL schema transformed into a 7-table Star Schema exported with PyArrow",
      "Window-function SQL views, 25 automated pytest checks, and GitHub Actions CI",
      "4-page interactive Power BI (.pbix) executive report"
    ],
    tags: ["MySQL 8.0", "Python", "PyArrow", "Apache Parquet", "Power BI", "pytest"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/ShaikhHamza104/brazilian-ecommerce-analytics" },
      {
        label: "4-Page .pbix",
        url: "https://drive.google.com/drive/folders/1iOYZ7cEFiwEuk6G9I05ev7sRdD0DBiFi?usp=sharing"
      }
    ]
  },
  {
    id: "agribusiness-ml",
    badge: "ML Pipeline",
    flagship: false,
    title: "Agribusiness ML Pipeline",
    shortDesc:
      "End-to-end 4-week crop yield machine learning pipeline over FAO and World Bank datasets with modular cleaning, EDA, and report generation.",
    problem:
      "Agricultural datasets across multi-year FAO/World Bank feeds contain missing series and require reproducible preprocessing before modeling.",
    features: [
      "Modular data ingestion, cleaning, EDA, and Scikit-learn regression pipeline",
      "Automated report generation and reproducible dependency locking with uv",
      "Verified with pytest, mypy static type checks, and flake8 linting"
    ],
    tags: ["Python", "Scikit-learn", "pytest", "mypy", "flake8", "uv"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/ShaikhHamza104/agribusiness-ml-internship" }
    ]
  },
  {
    id: "smartpulse",
    badge: "ML Service",
    flagship: false,
    title: "SmartPulse",
    shortDesc:
      "Smartprix web scraper (500+ devices), KNN-imputed preprocessing pipeline, and trained ML price predictor served via Flask and Docker.",
    problem:
      "Smartphone spec listings vary widely in completeness, making consistent price estimation difficult without structured imputation.",
    features: [
      "Automated Selenium scraper extracting specifications across 500+ mobile devices",
      "KNN imputation preprocessing and Scikit-learn price prediction model",
      "Containerized Flask inference service with Docker"
    ],
    tags: ["Python", "Selenium", "Flask", "Scikit-learn", "Docker"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/ShaikhHamza104/SmartPulse" }
    ]
  },
  {
    id: "zippy",
    badge: "Full-Stack Systems",
    flagship: false,
    title: "Zippy",
    shortDesc:
      "Full-stack quick-commerce grocery platform on React 18, Node.js 24, MySQL 8.4 (Prisma), and MongoDB 8.0 (Mongoose) with atomic inventory locking.",
    problem:
      "Concurrent grocery checkouts risk overselling stock without transactional inventory reservation and end-to-end verification.",
    features: [
      "Hybrid relational (MySQL + Prisma) and document (MongoDB + Mongoose) data layer",
      "Atomic inventory reservation to prevent race conditions during checkout",
      "233 automated tests, Playwright E2E coverage, and Docker CI/CD"
    ],
    tags: ["React 18", "Node.js", "MySQL", "MongoDB", "Playwright", "Docker"],
    links: [
      { label: "GitHub Repo", url: "https://github.com/ShaikhHamza104/Zippy" },
      { label: "Live Site", url: "https://www.zippyecom.me" }
    ]
  }
];

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderProjects() {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  PROJECTS.forEach((project) => {
    const card = createEl("article", project.flagship ? "card card-flagship" : "card");

    const top = createEl("div");
    top.appendChild(createEl("span", "card-badge", project.badge));
    top.appendChild(createEl("h3", "", project.title));
    top.appendChild(createEl("p", "card-desc", project.shortDesc));

    const problem = createEl("p", "card-problem");
    const problemLabel = createEl("strong", "", "Problem: ");
    problem.appendChild(problemLabel);
    problem.appendChild(document.createTextNode(project.problem));
    top.appendChild(problem);

    const featList = createEl("ul", "card-features");
    project.features.slice(0, 2).forEach((item) => {
      featList.appendChild(createEl("li", "", item));
    });
    top.appendChild(featList);

    const tags = createEl("div", "tags");
    project.tags.forEach((t) => tags.appendChild(createEl("span", "tag", t)));

    const footer = createEl("div", "card-footer");
    const linksWrap = createEl("div", "card-links");
    project.links.forEach((lnk) => {
      const a = createEl("a", "", lnk.label);
      a.href = lnk.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      linksWrap.appendChild(a);
    });

    const detailsBtn = createEl("button", "btn btn-sm", "View Details");
    detailsBtn.type = "button";
    detailsBtn.addEventListener("click", () => openProjectModal(project));

    footer.appendChild(linksWrap);
    footer.appendChild(detailsBtn);

    card.appendChild(top);
    card.appendChild(tags);
    card.appendChild(footer);
    container.appendChild(card);
  });
}

function openProjectModal(project) {
  const dialog = document.getElementById("project-modal");
  if (!dialog) return;

  document.getElementById("modal-badge").textContent = project.badge;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-desc").textContent = project.shortDesc;
  document.getElementById("modal-problem").textContent = project.problem;

  const list = document.getElementById("modal-features");
  list.innerHTML = "";
  project.features.forEach((f) => list.appendChild(createEl("li", "", f)));

  const tags = document.getElementById("modal-tags");
  tags.innerHTML = "";
  project.tags.forEach((t) => tags.appendChild(createEl("span", "tag", t)));

  const links = document.getElementById("modal-links");
  links.innerHTML = "";
  project.links.forEach((lnk) => {
    const a = createEl("a", "btn btn-sm", lnk.label);
    a.href = lnk.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    links.appendChild(a);
  });

  dialog.showModal();
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  if (!btn) return;

  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  const syncLabel = () => {
    const isLight = root.getAttribute("data-theme") === "light";
    btn.setAttribute("aria-pressed", String(isLight));
    btn.textContent = isLight ? "Dark" : "Light";
  };

  syncLabel();
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    syncLabel();
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initModalAndPrint() {
  const dialog = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  if (dialog && closeBtn) {
    closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  const resumeBtn = document.getElementById("resume-btn");
  if (resumeBtn) {
    resumeBtn.addEventListener("click", () => window.print());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initThemeToggle();
  initMobileMenu();
  initModalAndPrint();
});
