const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("temmy-theme");
if (savedTheme === "light" || savedTheme === "dark")
  body.dataset.theme = savedTheme;

themeToggle?.addEventListener("click", () => {
  const next = body.dataset.theme === "dark" ? "light" : "dark";
  body.dataset.theme = next;
  localStorage.setItem("temmy-theme", next);
});

const navBurger = document.getElementById("navBurger");
const navLinks = document.getElementById("navLinks");
navBurger?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navBurger.setAttribute("aria-expanded", String(open));
  navBurger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navBurger?.setAttribute("aria-expanded", "false");
    navBurger?.setAttribute("aria-label", "Open menu");
  });
});

const sections = Array.from(document.querySelectorAll("main .section[id]"));
const railFill = document.getElementById("railFill");
const railNodes = document.getElementById("railNodes");
const navAnchors = document.querySelectorAll(".nav-links a");

sections.forEach((section, index) => {
  const node = document.createElement("div");
  node.className = "rail-node";
  node.style.top = `${sections.length > 1 ? (index / (sections.length - 1)) * 100 : 0}%`;
  node.dataset.target = section.id;
  railNodes?.appendChild(node);
});
const nodeEls = railNodes ? railNodes.querySelectorAll(".rail-node") : [];

function onScroll() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  if (railFill)
    railFill.style.height = `${Math.min(100, Math.max(0, progress))}%`;

  let currentId = sections[0]?.id || "";
  const triggerLine = window.innerHeight * 0.34;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= triggerLine)
      currentId = section.id;
  });
  navAnchors.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`),
  );
  nodeEls.forEach((node) =>
    node.classList.toggle("active", node.dataset.target === currentId),
  );
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const revealEls = document.querySelectorAll(".section .container > *");
revealEls.forEach((el) => {
  if (!el.classList.contains("hero-inner") && !el.classList.contains("stats"))
    el.classList.add("reveal");
});
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);
document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

const counters = document.querySelectorAll(".stat-num");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count || 0);
      const duration = prefersReducedMotion ? 0 : 900;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        el.textContent = Math.floor(p * target);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.6 },
);
counters.forEach((counter) => counterObserver.observe(counter));

const projects = [
  {
    title: "OGITECH Past Questions Bank",
    tag: "Live Academic Platform",
    status: "Live",
    category: "Education",
    preview: "question-bank",
    screenshot: "assets/images/projects/ogitech-past-questions-bank.jpg",
    tech: ["PHP", "MySQL", "JavaScript", "PWA", "SEO"],
    summary: "A searchable academic resource platform that helps OGITECH students access past questions by department and course.",
    problem: "Students need a central and accessible place to find relevant past questions for their courses.",
    solution: "Built a responsive question bank with department and course organisation, PDF viewing, academic calendar features and an administrative content workflow.",
    challenges: "Structuring a large academic resource library and keeping the public experience simple across devices.",
    lessons: "Production deployment, content organisation, search visibility, PDF handling and progressive web application features.",
    github: "https://github.com/Temitopetsmart/ogitech-past-questions-bank",
    live: "https://ogitechsugquestionbank.com/",
  },
  {
    title: "OGA Awards",
    tag: "Live Web Application",
    status: "Live",
    category: "Events",
    preview: "oga-awards",
    screenshot: "assets/images/projects/oga-awards.jpg",
    tech: ["PHP", "MySQL", "JavaScript", "Flutterwave", "PHPMailer"],
    summary: "A live awards platform supporting nominations, public participation, voting and event administration.",
    problem: "The awards event needed a digital platform for managing nominees, public voting and administrative operations.",
    solution: "Developed and deployed a database-backed platform with event workflows, administrative roles, online payment integration and public-facing pages.",
    challenges: "Coordinating public-facing activity with secure administrative workflows and production hosting requirements.",
    lessons: "Production application maintenance, payment integration, role-based permissions and operational reliability.",
    github: "https://github.com/Temitopetsmart/oga-awards-v2",
    live: "https://ogaaward.xyz/",
  },
  {
    title: "Herbora E-commerce",
    tag: "Frontend Demo",
    status: "Demo available",
    category: "E-commerce",
    preview: "herbora",
    screenshot: "assets/images/projects/herbora.jpg",
    tech: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    summary: "A customer-facing e-commerce demo for a herbal products brand, designed around product discovery and a guided shopping journey.",
    problem: "The business needed a clear online shopping experience that could later connect to a production backend.",
    solution: "Created a responsive storefront concept covering product browsing, product details, cart, wishlist, checkout flow and customer-facing account screens.",
    challenges: "Making the shopping journey understandable and consistent while preparing the frontend for future backend integration.",
    lessons: "E-commerce user journeys, responsive product presentation and frontend readiness for backend services.",
    github: "https://github.com/Temitopetsmart/Herbora",
    live: "https://temitopetsmart.github.io/Herbora/",
  },
  {
    title: "Event Registration & Digital Ticketing",
    tag: "Web Application",
    status: "Project repository",
    category: "Events",
    preview: "ticketing",
    screenshot: "assets/images/projects/event-ticketing.jpg",
    tech: ["PHP", "MySQL", "JavaScript", "QR Code"],
    summary: "A web application for event registration and digital ticket administration.",
    problem: "Event organisers need a structured way to register attendees and manage event access information.",
    solution: "Built registration and ticket-management workflows with an administrative area for managing event information and attendee records.",
    challenges: "Keeping attendee records and ticket-related workflows consistent between public registration and administration.",
    lessons: "Database-backed registration, administrative workflows and practical event-system development.",
    github: "https://github.com/Temitopetsmart/event_reg_digital_ticketing",
    live: null,
  },
  {
    title: "School Management System",
    tag: "Management System",
    status: "Project repository",
    category: "Education",
    preview: "school",
    screenshot: "assets/images/projects/school-management.jpg",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    summary: "A school management application for organising school information and administrative activities.",
    problem: "School operations involve connected records and processes that are difficult to manage across disconnected tools.",
    solution: "Developed a database-driven school management system with dedicated application areas and supporting documentation.",
    challenges: "Organising school data and application workflows into a maintainable system.",
    lessons: "Application structure, database design and building software around institutional workflows.",
    github: "https://github.com/Temitopetsmart/sch_mgt_sys",
    live: null,
  },
  {
    title: "Campus Recycling Management System",
    tag: "Academic Project",
    status: "Project repository",
    category: "Education",
    preview: "recycling",
    screenshot: "assets/images/projects/campus-recycling.jpg",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    summary: "A campus-focused platform supporting recycling awareness and management activities.",
    problem: "Campus recycling initiatives benefit from better organisation of awareness, campaigns and related records.",
    solution: "Developed a web-based system with student-facing and administrative functionality for campus recycling activities.",
    challenges: "Translating an awareness and management concept into clear user-facing workflows.",
    lessons: "Building a complete academic web project around a practical campus problem.",
    github: "https://github.com/Temitopetsmart/campus-recycling_awareness_system",
    live: null,
  },
  {
    title: "Multi-Tenant School Management System",
    tag: "SaaS / Web Application",
    status: "In development",
    category: "Education",
    preview: "multi-tenant",
    screenshot: "assets/images/projects/multi-tenant-school.jpg",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "PDO"],
    summary: "A multi-school management platform designed to let separate schools operate within one application.",
    problem: "Independent schools need their own administrative records without data being mixed with other schools.",
    solution: "Developing a multi-tenant architecture with school-specific data separation, authentication, permissions and school administration modules.",
    challenges: "Designing tenant-aware database access and permissions across shared application services.",
    lessons: "Multi-tenant architecture, access-control design and data isolation.",
    github: null,
    live: null,
  },
  {
    title: "Gmail Bulk Email Management System",
    tag: "API Integration",
    status: "Built",
    category: "Automation",
    preview: "email",
    screenshot: "assets/images/projects/gmail-bulk-email.jpg",
    tech: ["PHP", "MySQL", "Gmail API", "Google OAuth"],
    summary: "A web-based tool for managing email recipients and bulk campaigns through authorised Gmail accounts.",
    problem: "Managing recipient lists and campaign activity across email accounts can become difficult without a central workflow.",
    solution: "Built recipient and campaign management, queue processing, sending-status tracking and Gmail API integration using Google OAuth.",
    challenges: "Handling API authorisation, provider limits and delivery status in a dependable workflow.",
    lessons: "OAuth, third-party API integration, queue processing and asynchronous task management.",
    github: null,
    live: null,
  },
  {
    title: "OGITECH Estate Management Digital Platform",
    tag: "Departmental Platform",
    status: "In development",
    category: "Institutional",
    preview: "estate",
    screenshot: "assets/images/projects/estate-management.jpg",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    summary: "A departmental digital platform being developed for the OGITECH Estate Management Department.",
    problem: "Departmental information and processes can be difficult to coordinate through separate manual channels.",
    solution: "Developing a central digital platform around the department's information and workflow needs.",
    challenges: "Translating departmental requirements into useful, maintainable digital workflows.",
    lessons: "Requirements gathering and designing software around real institutional processes.",
    github: null,
    live: null,
  },
];

const projectsGrid = document.getElementById("projectsGrid");
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");

function renderLinks(project) {
  const links = [];
  if (project.github) links.push(`<a href="${project.github}" class="btn btn-ghost" target="_blank" rel="noopener">GitHub repository ↗</a>`);
  if (project.live) links.push(`<a href="${project.live}" class="btn btn-primary" target="_blank" rel="noopener">View live project ↗</a>`);
  return links.length ? `<div class="modal-links">${links.join("")}</div>` : '<p class="project-unavailable">No public demo or repository link is currently available.</p>';
}

let lastFocusedElement = null;
function openModal(index) {
  lastFocusedElement = document.activeElement;
  const project = projects[index];
  modalBody.innerHTML = `
    <span class="eyebrow mono">${project.tag}</span>
    <h3 id="modalTitle">${project.title}</h3>
    ${project.screenshot ? `<img class="modal-project-screenshot" src="${project.screenshot}" alt="Full project screenshot: ${project.title}" />` : ""}
    <div class="proj-tags">${project.tech.map((tech) => `<span>${tech}</span>`).join("")}</div>
    <div class="modal-kv"><h4>Problem</h4><p>${project.problem}</p></div>
    <div class="modal-kv"><h4>Solution</h4><p>${project.solution}</p></div>
    <div class="modal-kv"><h4>Challenges</h4><p>${project.challenges}</p></div>
    <div class="modal-kv"><h4>Lessons learned</h4><p>${project.lessons}</p></div>
    ${renderLinks(project)}
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose?.focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocusedElement?.focus?.();
}

function projectInterfacePreview(project) {
  const variant = project.preview;
  const label = project.live ? "Live website capture" : "Interface preview";
  return `
    <div class="project-visual project-visual-${variant}">
      <div class="project-visual-topbar">
        <span class="visual-dots"><i></i><i></i><i></i></span>
        <span class="visual-address">${project.live ? new URL(project.live).hostname : "project-interface.local"}</span>
        <span class="visual-lock" aria-hidden="true">⌑</span>
      </div>
      <div class="project-visual-screen">
        <aside class="visual-sidebar" aria-hidden="true">
          <b>${variant === "oga-awards" ? "OGA" : variant === "herbora" ? "H" : variant === "email" ? "MAIL" : "APP"}</b>
          <i></i><i></i><i></i><i></i>
        </aside>
        <div class="visual-main" aria-hidden="true">
          <div class="visual-heading"><span></span><i></i></div>
          <div class="visual-metrics"><i></i><i></i><i></i></div>
          <div class="visual-content">
            <div class="visual-panel visual-panel-large"><b></b><i></i><i></i><i></i><i></i></div>
            <div class="visual-panel visual-panel-small"><b></b><i></i><i></i></div>
          </div>
        </div>
      </div>
      <span class="visual-caption mono">${label}</span>
    </div>`;
}

function projectScreenshot(project) {
  return project.screenshot
    ? `<img class="proj-screenshot" src="${project.screenshot}" alt="Actual screenshot of ${project.title}" loading="lazy" decoding="async" />`
    : "";
}

projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "proj-card";
  const livePreview = projectScreenshot(project);
  card.innerHTML = `
    <button class="proj-open" type="button" aria-label="View details for ${project.title}">
      <div class="proj-thumb proj-thumb-${project.preview}">
        <span class="proj-status">${project.status}</span>
        <span class="proj-number mono">PROJECT ${String(index + 1).padStart(2, "0")}</span>
        <div class="proj-preview-stage">
          ${projectInterfacePreview(project)}
          ${livePreview}
        </div>
      </div>
      <div class="proj-body">
        <span class="proj-category mono">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
        <div class="proj-tags">${project.tech.slice(0, 4).map((tech) => `<span>${tech}</span>`).join("")}</div>
        <span class="proj-link-hint">View project details <span aria-hidden="true">↗</span></span>
      </div>
    </button>
    <div class="proj-card-actions">
      ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer">Live preview ↗</a>` : ""}
      ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ""}
      ${!project.live && !project.github ? `<span class="proj-private-note">Details available on request</span>` : ""}
    </div>
  `;
  const screenshot = card.querySelector(".proj-screenshot");
  screenshot?.addEventListener("error", () => {
    screenshot.remove();
    card.querySelector(".project-visual")?.classList.add("visual-fallback");
  }, { once: true });
  card.querySelector(".proj-open")?.addEventListener("click", () => openModal(index));
  projectsGrid?.appendChild(card);
});

modalBackdrop?.addEventListener("click", closeModal);
modalClose?.addEventListener("click", closeModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

const contactForm = document.getElementById("contactForm");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const bodyText = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`,
  );
  window.location.href = `mailto:babayemi.tm@gmail.com?subject=${subject}&body=${bodyText}`;
});

const yearNode = document.getElementById("year");
if (yearNode) yearNode.textContent = new Date().getFullYear();


// Hide the portrait image gracefully until the real photograph is added.
const profilePortrait = document.querySelector(".hero-portrait");
profilePortrait?.addEventListener("error", () => {
  profilePortrait.hidden = true;
});
