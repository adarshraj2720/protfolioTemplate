/* ============================================================
   Adarsh Raj — Portfolio   ·  shared JS
   Injects header/footer, renders data-driven sections,
   and powers scroll reveal / progress / counters / nav.
   ============================================================ */

/* ---------- DATA (from résumé) ---------- */
const NAV = [
  { label: "Home",       href: "index.html" },
  { label: "About",      href: "about.html" },
  { label: "Experience", href: "experience.html" },
  { label: "Projects",   href: "projects.html" },
  { label: "Contact",    href: "contact.html" },
];

const SKILLS = [
  { icon: "💻", title: "Languages",        tags: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
  { icon: "⚛️", title: "Frontend",         tags: ["React.js", "Redux Toolkit", "Context API", "Next.js", "React Router", "React Hooks"] },
  { icon: "🎨", title: "UI Frameworks",    tags: ["Tailwind CSS", "Material-UI (MUI)", "Bootstrap", "Styled Components"] },
  { icon: "🔌", title: "Backend & APIs",   tags: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Axios", "Fetch API"] },
  { icon: "⚡", title: "Performance",      tags: ["Code Splitting", "Lazy Loading", "useMemo / useCallback", "Core Web Vitals"] },
  { icon: "🧪", title: "Testing & QA",     tags: ["Jest", "React Testing Library", "Postman", "Cross-Browser Testing"] },
  { icon: "🚀", title: "DevOps & Tools",   tags: ["Git", "GitHub", "GitHub Actions", "Netlify", "Vercel", "VS Code"] },
  { icon: "♿", title: "Accessibility",    tags: ["WCAG 2.1", "Semantic HTML", "ARIA Attributes"] },
  { icon: "🔄", title: "Methodologies",    tags: ["Agile / Scrum", "Sprint Planning", "Component-Driven Dev", "Code Review"] },
];

const EXPERIENCE = [
  {
    period: "Jul 2024 – Present",
    role: "Senior Executive Developer",
    company: "SG Green Logistics Pvt. Ltd.",
    companyUrl: "https://sggreen.in",
    location: "India",
    links: [
      { label: "tms.sggreen.in", url: "https://tms.sggreen.in" },
      { label: "hrms.sggreen.in", url: "https://hrms.sggreen.in" },
    ],
    points: [
      "Architected the frontend for a large-scale logistics ERP using <strong>React.js & Redux Toolkit</strong>, delivering full UI across multiple core modules.",
      "Built the <strong>HRMS module from scratch</strong> — employee management, attendance, leave management & payroll — cutting HR admin effort significantly.",
      "Optimised performance with component-level code splitting & lazy loading, cutting initial load time by <strong>40%</strong> and improving Core Web Vitals.",
      "Engineered a reusable, modular React component library ensuring <strong>100% cross-device compatibility</strong>.",
      "Integrated REST APIs for real-time data flow, collaborating closely with backend engineers for seamless end-to-end functionality.",
    ],
  },
  {
    period: "Sep 2023 – Jun 2024",
    role: "React.js Developer",
    company: "Mayank Software Solutions",
    companyUrl: "https://mayanksoftwares.com/",
    location: "India",
    links: [{ label: "Kuexa — kuexa.com", url: "https://kuexa.com/" }],
    points: [
      "Developed & launched a scalable <strong><a href='https://kuexa.com/' target='_blank' rel='noopener' class='underline decoration-dotted hover:text-white' style='color:var(--accent-2)'>salon products e-commerce platform (Kuexa)</a></strong> with advanced categorization, dynamic filtering & booking workflows.",
      "Reduced page load time by <strong>35%</strong> and improved Core Web Vitals via targeted optimization and lazy loading.",
      "Led frontend for a dynamic product catalogue, driving measurable growth in sales conversion.",
      "Integrated RESTful APIs and managed state with Redux Toolkit, collaborating with backend teams for smooth data flow.",
      "Implemented mobile-first responsive design across mobile, tablet & desktop.",
    ],
  },
  {
    period: "Feb 2023 – Mar 2024",
    role: "React.js Developer",
    company: "Connection Media",
    companyUrl: "https://connectionmedia.com",
    location: "India",
    links: [
      { label: "horecahire.com", url: "https://horecahire.com" },
      { label: "connectionmedia.com", url: "https://connectionmedia.com" },
    ],
    points: [
      "Designed & launched <strong><a href='https://horecahire.com' target='_blank' rel='noopener' class='underline decoration-dotted hover:text-white' style='color:var(--accent-2)'>'Horeca Hire'</a></strong> — a dual-interface media job platform (React recruiter portal + Next.js seeker portal) for <strong>1,000+ active users</strong>.",
      "Architected a recruiter dashboard for posting jobs, managing applications & shortlisting candidates with real-time status updates.",
      "Built a Next.js seeker portal with <strong>SSR</strong> for fast, SEO-optimized job discovery.",
      "Increased subscription conversion by <strong>22%</strong> integrating Razorpay, Stripe & PayPal for premium plans.",
      "Reduced UI bug reports by <strong>40%</strong> with a shared component library + WCAG 2.1 accessibility across both portals.",
    ],
  },
];

const PROJECTS = [
  {
    emoji: "🚚", name: "NECC TMS CRM", sub: "SG Green Logistics",
    url: "https://tms.sggreen.in", linkLabel: "tms.sggreen.in",
    desc: "A CRM module inside a Transport Management System to streamline consignment tracking & client communication — boosting team productivity by 30% and cutting initial load time by 40%.",
    tags: ["React.js", "Redux", "REST APIs", "Code Splitting"], featured: true,
  },
  {
    emoji: "🧑‍💼", name: "SG Green HRMS", sub: "Human Resource Management",
    url: "https://hrms.sggreen.in", linkLabel: "hrms.sggreen.in",
    desc: "End-to-end HRMS covering attendance, punch-in/out, payroll, pay-slip generation & onboarding. Real-time HR dashboards reduced admin processing time by 35%.",
    tags: ["React.js", "REST APIs", "Dashboards", "Automation"], featured: true,
  },
  {
    emoji: "🧶", name: "Aadhyavi.tech", sub: "Full-Stack E-Commerce",
    url: "https://aadhyavi.tech", linkLabel: "aadhyavi.tech",
    desc: "Frontend for a handmade-crochet e-commerce platform on Next.js 14 App Router — sub-2s loads, high Lighthouse SEO, dynamic filtering, full-text search & Cloudinary CDN (−20% bounce).",
    tags: ["Next.js 14", "SEO", "Cloudinary", "Search"], featured: true,
  },
  {
    emoji: "⚡", name: "EVVolt", sub: "EV Marketplace Platform",
    url: "https://evvolt.in", linkLabel: "evvolt.in",
    desc: "React.js frontend for an electric-vehicle marketplace with responsive design, dynamic listings & advanced category filtering, backed by real-time REST APIs.",
    tags: ["React.js", "REST APIs", "Responsive", "Filtering"], featured: true,
  },
  {
    emoji: "🧑‍🍳", name: "Horeca Hire", sub: "Connection Media · Job Platform",
    url: "https://horecahire.com", linkLabel: "horecahire.com",
    desc: "Dual-interface media-industry job platform — a React.js recruiter portal + Next.js (SSR) seeker portal for 1,000+ active users. Integrated Razorpay, Stripe & PayPal, lifting subscription conversion by 22%.",
    tags: ["React.js", "Next.js", "SSR", "Payments"], featured: false,
  },
  {
    emoji: "💇", name: "Kuexa", sub: "Mayank Software Solutions · E-Commerce",
    url: "https://kuexa.com/", linkLabel: "kuexa.com",
    desc: "Scalable salon-products e-commerce platform with advanced categorization, dynamic filtering and seamless booking workflows. Targeted optimization & lazy loading cut page load time by 35%.",
    tags: ["React.js", "Redux Toolkit", "REST APIs", "Responsive"], featured: false,
  },
  {
    emoji: "❓", name: "Quiz App", sub: "Interactive SPA",
    url: "https://github.com/adarshraj2720/", linkLabel: "GitHub",
    desc: "Interactive quiz SPA with real-time score tracking, customizable question sets, timer logic and clean Context API state management.",
    tags: ["React.js", "Context API", "Timer"], featured: false,
  },
  {
    emoji: "🎬", name: "Movie Finder", sub: "Discovery App",
    url: "https://github.com/adarshraj2720/", linkLabel: "GitHub",
    desc: "Movie discovery app consuming public REST APIs with debounced search & response caching — reducing redundant network requests by 60%.",
    tags: ["React.js", "REST APIs", "Caching"], featured: false,
  },
];

const STATS = [
  { target: 3.5,  suffix: "+", label: "Years Experience" },
  { target: 1000, suffix: "+", label: "Active Users Served" },
  { target: 22,   suffix: "%", label: "Conversion Lift" },
  { target: 40,   suffix: "%", label: "Faster Load Times" },
];

const CONTACT = {
  email: "adarshraj2720@gmail.com",
  phone: "+91-8674837292",
  linkedin: "https://www.linkedin.com/in/adarshraj2720",
  github: "https://github.com/adarshraj2720/",
};

/* ---------- HEADER / FOOTER ---------- */
function currentPage() {
  const p = location.pathname.split("/").pop();
  return p === "" ? "index.html" : p;
}

function buildHeader() {
  const here = currentPage();
  const links = NAV.map(
    (n) => `<a href="${n.href}" class="nav-link ${n.href === here ? "text-white" : "text-slate-400"} hover:text-white transition text-sm font-medium">${n.label}</a>`
  ).join("");
  const drawer = NAV.map(
    (n) => `<a href="${n.href}" class="text-2xl font-display font-semibold ${n.href === here ? "grad-text" : "text-slate-300"}">${n.label}</a>`
  ).join("");

  return `
  <div class="scroll-progress" id="scrollProgress"></div>
  <header id="navbar" class="fixed top-0 inset-x-0 z-50 transition-all duration-300">
    <div class="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
      <a href="index.html" class="flex items-center gap-2.5 font-display font-bold">
        <span class="grid place-items-center w-9 h-9 grad-bg rounded-xl text-white text-sm shadow-lg shadow-violet-500/40">AR</span>
        <span class="text-lg">Adarsh<span style="color:var(--accent-2)">.</span></span>
      </a>
      <nav class="hidden md:flex items-center gap-8">
        ${links}
        <a href="contact.html" class="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm hover:border-violet-500 transition">Let's Talk</a>
      </nav>
      <button id="navToggle" aria-label="Menu" class="md:hidden flex flex-col gap-1.5 z-50">
        <span class="w-6 h-0.5 bg-white rounded transition-all"></span>
        <span class="w-6 h-0.5 bg-white rounded transition-all"></span>
        <span class="w-6 h-0.5 bg-white rounded transition-all"></span>
      </button>
    </div>
    <div id="navDrawer" class="nav-drawer md:hidden fixed inset-y-0 right-0 w-[78vw] max-w-xs flex flex-col items-center justify-center gap-7 bg-[#0a0b12]/95 backdrop-blur-xl border-l border-white/10">
      ${drawer}
      <a href="contact.html" class="mt-2 px-6 py-3 rounded-full grad-bg text-white font-semibold">Let's Talk</a>
    </div>
  </header>`;
}

function buildFooter() {
  return `
  <footer class="max-w-6xl mx-auto px-5 sm:px-8 py-9 mt-10 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
    <p>© <span id="year"></span> Adarsh Raj — Designed &amp; built with ❤️ &amp; React passion.</p>
    <div class="flex items-center gap-5">
      <a href="${CONTACT.github}" target="_blank" rel="noopener" class="hover:text-white transition">GitHub</a>
      <a href="${CONTACT.linkedin}" target="_blank" rel="noopener" class="hover:text-white transition">LinkedIn</a>
      <a href="#top" class="hover:text-violet-400 transition">Back to top ↑</a>
    </div>
  </footer>`;
}

/* ---------- RENDERERS ---------- */
function renderSkills() {
  const el = document.getElementById("skillsGrid");
  if (!el) return;
  el.innerHTML = SKILLS.map(
    (s) => `
    <div class="reveal relative overflow-hidden rounded-2xl border border-white/10 bg-white/[.03] p-6 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-violet-500/10 transition-all">
      <div class="text-2xl mb-3">${s.icon}</div>
      <h3 class="font-display text-base mb-3.5">${s.title}</h3>
      <div class="flex flex-wrap gap-2">
        ${s.tags.map((t) => `<span class="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400">${t}</span>`).join("")}
      </div>
    </div>`
  ).join("");
}

function renderExperience() {
  const el = document.getElementById("timeline");
  if (!el) return;
  el.innerHTML = EXPERIENCE.map(
    (e) => {
      const companyHtml = e.companyUrl
        ? `<a href="${e.companyUrl}" target="_blank" rel="noopener" class="text-white hover:text-accent2 underline decoration-dotted underline-offset-2 transition">${e.company} ↗</a>`
        : `<span class="text-white">${e.company}</span>`;
      const linksHtml = (e.links && e.links.length)
        ? `<div class="flex flex-wrap gap-2 mt-4">
            ${e.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="text-xs px-2.5 py-1 rounded-full border border-white/10 hover:bg-teal-400/10 transition" style="color:var(--accent-2)">🔗 ${l.label}</a>`).join("")}
          </div>`
        : "";
      return `
    <div class="tl-node relative pl-9 pb-12 last:pb-0 reveal">
      <p class="font-mono text-xs mb-1.5" style="color:var(--accent-2)">${e.period}</p>
      <h3 class="font-display text-xl font-bold">${e.role}</h3>
      <p class="text-slate-400 text-sm mb-4">${companyHtml} · ${e.location}</p>
      <ul class="grid gap-2.5">
        ${e.points.map((p) => `<li class="text-slate-400 text-sm pl-5 relative"><span class="absolute left-0" style="color:var(--accent-2)">▹</span>${p}</li>`).join("")}
      </ul>
      ${linksHtml}
    </div>`;
    }
  ).join("");
}

function renderProjects(onlyFeatured) {
  const el = document.getElementById("projectsGrid");
  if (!el) return;
  const list = onlyFeatured ? PROJECTS.filter((p) => p.featured) : PROJECTS;
  el.innerHTML = list.map(
    (p) => `
    <div class="card-line relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[.03] p-7 hover:-translate-y-2 hover:border-white/20 transition-all reveal">
      <div class="flex items-start justify-between mb-4">
        <span class="text-3xl">${p.emoji}</span>
        <a href="${p.url}" target="_blank" rel="noopener" class="text-xs px-2.5 py-1 rounded-full border border-white/10 hover:bg-teal-400/10 transition" style="color:var(--accent-2)">${p.linkLabel} ↗</a>
      </div>
      <h3 class="font-display text-lg mb-1">${p.name}</h3>
      <p class="text-xs text-slate-500 mb-3.5">${p.sub}</p>
      <p class="text-sm text-slate-400 flex-1 mb-4.5">${p.desc}</p>
      <div class="flex flex-wrap gap-1.5 mt-4">
        ${p.tags.map((t) => `<span class="font-mono text-[11px] px-2 py-1 rounded bg-violet-500/10 border border-violet-500/20 text-violet-300">${t}</span>`).join("")}
      </div>
    </div>`
  ).join("");
}

function renderStats() {
  const el = document.getElementById("statsRow");
  if (!el) return;
  el.innerHTML = STATS.map(
    (s) => `
    <div class="flex flex-col">
      <span class="stat-num font-display font-extrabold text-3xl sm:text-4xl grad-text" data-target="${s.target}" data-suffix="${s.suffix}">0</span>
      <span class="text-slate-500 text-xs mt-1">${s.label}</span>
    </div>`
  ).join("");
}

/* ---------- INTERACTIONS ---------- */
function initInteractions() {
  // year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // navbar blur + progress
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scrollProgress");
  const onScroll = () => {
    if (navbar) navbar.classList.toggle("nav-blur", window.scrollY > 24);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // mobile drawer
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("navDrawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      drawer.classList.toggle("open");
      toggle.classList.toggle("is-open");
      const open = drawer.classList.contains("open");
      const [a, b, c] = toggle.children;
      a.style.transform = open ? "translateY(8px) rotate(45deg)" : "";
      b.style.opacity = open ? "0" : "1";
      c.style.transform = open ? "translateY(-8px) rotate(-45deg)" : "";
    });
    drawer.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => drawer.classList.remove("open"))
    );
  }

  // reveal observer
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // counters
  const counters = document.querySelectorAll(".stat-num");
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || "";
      const isFloat = target % 1 !== 0;
      let cur = 0;
      const steps = 60;
      const inc = target / steps;
      const tick = () => {
        cur += inc;
        if (cur >= target) { el.textContent = (isFloat ? target.toFixed(1) : target) + suffix; }
        else { el.textContent = (isFloat ? cur.toFixed(1) : Math.floor(cur)) + suffix; requestAnimationFrame(tick); }
      };
      tick();
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => cio.observe(c));
}

/* ---------- BOOT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  if (h) h.innerHTML = buildHeader();
  if (f) f.innerHTML = buildFooter();

  renderStats();
  renderSkills();
  renderExperience();

  // projects: featured-only on home, full list on projects page
  renderProjects(currentPage() === "index.html");

  initInteractions();
});
