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
      const duration = 900;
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
    title: "Multi-Tenant School Management System",
    tag: "SaaS / Web Application",
    status: "In development",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "PDO"],
    summary:
      "A school management platform designed to let multiple schools operate independently within one application.",
    problem:
      "Private schools need a structured system for managing administration, student records and financial operations without mixing data between schools.",
    solution:
      "Developed a multi-tenant architecture with school-specific data isolation, authentication and role-based access, alongside modules for school administration, students, classes, sessions, terms, fees, payments and dashboards.",
    challenges:
      "Designing the database and access model so each school can work independently while sharing one application structure.",
    lessons:
      "Learned more about multi-tenant application architecture, permission design and keeping business data separated by tenant.",
    github: null,
    live: null,
  },
  {
    title: "OGA Awards",
    tag: "Live Web Application",
    status: "Live",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Flutterwave"],
    summary:
      "A live online platform for managing award events, nominations and public voting.",
    problem:
      "The event needed a digital platform for nominations, voting, event administration and online participation.",
    solution:
      "Designed and deployed a web platform covering event and nominee management, administrative workflows, public voting and online payment functionality.",
    challenges:
      "Turning a real event workflow into a reliable public-facing system while keeping administration and voting flows organized.",
    lessons:
      "Gained practical experience with live deployment, payment integration, database-backed workflows and maintaining a production application.",
    github: null,
    live: "https://ogaaward.xyz/",
  },
  {
    title: "Gmail Bulk Email Management System",
    tag: "API Integration",
    status: "Built",
    tech: ["PHP", "MySQL", "Gmail API", "Google OAuth"],
    summary:
      "A web-based system for managing bulk email campaigns across multiple authorized Gmail accounts.",
    problem:
      "Managing large recipient lists and email campaigns can become difficult when sending through separate Gmail accounts.",
    solution:
      "Built recipient and campaign management, email queue processing, sending-status tracking, activity logging, campaign progress monitoring and Gmail API integration using Google OAuth.",
    challenges:
      "Working with OAuth, Gmail API limits and server-side email delivery issues while keeping campaign status clear to the user.",
    lessons:
      "Strengthened my understanding of third-party APIs, OAuth authentication, queued processing and debugging production API failures.",
    github: null,
    live: null,
  },
  {
    title: "Event Registration & Digital Ticketing System",
    tag: "Web Application",
    status: "Built",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    summary:
      "A web-based event registration and digital ticket management system.",
    problem:
      "Event organizers need a simple way to collect attendee information and manage digital tickets.",
    solution:
      "Built database-driven registration workflows, digital ticket generation and management, and an administrative interface for event organizers.",
    challenges:
      "Designing a clean registration flow while keeping attendee and ticket records easy to manage.",
    lessons:
      "Improved my understanding of relational database workflows, form handling and admin-focused web applications.",
    github: null,
    live: null,
  },
  {
    title: "Estate Management Digital Platform",
    tag: "Departmental Platform",
    status: "In development",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    summary:
      "A departmental digital platform being developed for the Estate Management Department at OGITECH.",
    problem:
      "Departmental information and processes can be difficult to organize when handled across separate manual channels.",
    solution:
      "Developing a digital platform focused on centralizing departmental processes and information management.",
    challenges:
      "Translating departmental needs into a useful digital workflow while the project requirements are still evolving.",
    lessons:
      "Learning how to build software around a real organization's processes and requirements rather than around a tutorial project.",
    github: null,
    live: null,
  },
  {
    title: "Campus Recycling Management System",
    tag: "Final-Year Project",
    status: "Academic project",
    tech: ["Web Development", "Database", "Management System"],
    summary:
      "A web-based Campus Recycling Management System developed as an HND final-year project.",
    problem:
      "Campus recycling activities need a structured way to manage records and support better coordination.",
    solution:
      "Developed a web-based management system as part of my final-year academic work.",
    challenges:
      "Balancing academic project requirements with practical system design and implementation.",
    lessons:
      "Strengthened my ability to plan, build and document a complete software project around a defined problem.",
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
  if (project.github)
    links.push(
      `<a href="${project.github}" class="btn btn-ghost" target="_blank" rel="noopener">GitHub ↗</a>`,
    );
  if (project.live)
    links.push(
      `<a href="${project.live}" class="btn btn-primary" target="_blank" rel="noopener">Live site ↗</a>`,
    );
  return links.length ? `<div class="modal-links">${links.join("")}</div>` : "";
}

function openModal(index) {
  const project = projects[index];
  modalBody.innerHTML = `
    <span class="eyebrow mono">${project.tag}</span>
    <h3 id="modalTitle">${project.title}</h3>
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
}

projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "proj-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.innerHTML = `
    <div class="proj-thumb">
      <span class="proj-status">${project.status}</span>
      <span class="proj-number">PROJECT ${String(index + 1).padStart(2, "0")}</span>
    </div>
    <div class="proj-body">
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="proj-tags">${project.tech
        .slice(0, 4)
        .map((tech) => `<span>${tech}</span>`)
        .join("")}</div>
      <div class="proj-link-hint">Open case study →</div>
    </div>
  `;
  card.addEventListener("click", () => openModal(index));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(index);
    }
  });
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
  window.location.href = `https://mail.google.com/mail/?view=cm&fs=1&to=babayemi.tm@gmail.com&su=${subject}&body=${bodyText}`;
});

document.getElementById("year").textContent = new Date().getFullYear();


// Hide the portrait image gracefully until the real photograph is added.
const profilePortrait = document.querySelector(".hero-portrait");
profilePortrait?.addEventListener("error", () => {
  profilePortrait.hidden = true;
});
