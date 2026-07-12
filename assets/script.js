// ============ THEME TOGGLE ============
const themeToggle = document.getElementById("themeToggle");
const body = document.body;
themeToggle.addEventListener("click", () => {
  const next = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
  body.setAttribute("data-theme", next);
});

// ============ MOBILE NAV ============
const navBurger = document.getElementById("navBurger");
const navLinks = document.getElementById("navLinks");
navBurger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open")),
  );

// ============ SECTIONS FOR RAIL + ACTIVE NAV ============
const sections = Array.from(document.querySelectorAll("main .section[id]"));
const railFill = document.getElementById("railFill");
const railNodes = document.getElementById("railNodes");
const navAnchors = document.querySelectorAll(".nav-links a");

sections.forEach((sec, i) => {
  const node = document.createElement("div");
  node.className = "rail-node";
  node.style.top = `${(i / (sections.length - 1)) * 100}%`;
  node.dataset.target = sec.id;
  railNodes.appendChild(node);
});
const nodeEls = railNodes.querySelectorAll(".rail-node");

function onScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
  railFill.style.height = progress + "%";

  let currentId = sections[0].id;
  const triggerLine = window.innerHeight * 0.35;
  sections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= triggerLine) currentId = sec.id;
  });
  navAnchors.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + currentId),
  );
  nodeEls.forEach((n) =>
    n.classList.toggle("active", n.dataset.target === currentId),
  );
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ============ REVEAL ON SCROLL ============
document
  .querySelectorAll(".section .container > *")
  .forEach((el) => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in");
    });
  },
  { threshold: 0.12 },
);
document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

// ============ STAT COUNTERS ============
const counters = document.querySelectorAll(".stat-num");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1200;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        el.textContent = Math.floor(p * target);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.6 },
);
counters.forEach((c) => counterObserver.observe(c));

// ============ PROJECTS DATA ============
const projects = [
  {
    title: "OGA Awards",
    tag: "Web Application",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    problem:
      "The OGA Awards needed an online platform for nominations, voting and showcasing winners, with no existing digital presence.",
    solution:
      "Designed and built a full web platform covering nomination submission, category browsing, and results presentation.",
    challenges:
      "[Placeholder — a real constraint you worked around: time pressure, data structure, traffic, etc.]",
    lessons:
      "[Placeholder — what you'd do differently or what you learned about planning a real-world platform.]",
    github: "#",
    live: "#",
  },
  {
    title: "[Project Two]",
    tag: "Web App",
    tech: ["JavaScript", "Bootstrap"],
    problem: "[Placeholder — what problem this project solved.]",
    solution: "[Placeholder — how you approached the build.]",
    challenges: "[Placeholder]",
    lessons: "[Placeholder]",
    github: "#",
    live: "#",
  },
  {
    title: "[Project Three]",
    tag: "Personal Project",
    tech: ["PHP", "MySQL"],
    problem: "[Placeholder — what problem this project solved.]",
    solution: "[Placeholder — how you approached the build.]",
    challenges: "[Placeholder]",
    lessons: "[Placeholder]",
    github: "#",
    live: "#",
  },
];

const projectsGrid = document.getElementById("projectsGrid");
projects.forEach((p, i) => {
  const card = document.createElement("div");
  card.className = "proj-card";
  card.innerHTML = `
    <div class="proj-thumb">SCREENSHOT — ${p.title.toUpperCase()}</div>
    <div class="proj-body">
      <h3>${p.title}</h3>
      <p>${p.problem}</p>
      <div class="proj-tags">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
    </div>`;
  card.addEventListener("click", () => openModal(i));
  projectsGrid.appendChild(card);
});

// ============ PROJECT MODAL ============
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");

function openModal(i) {
  const p = projects[i];
  modalBody.innerHTML = `
    <span class="eyebrow mono">${p.tag}</span>
    <h3>${p.title}</h3>
    <div class="proj-tags">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
    <div class="modal-kv"><h4>Problem</h4><p>${p.problem}</p></div>
    <div class="modal-kv"><h4>Solution</h4><p>${p.solution}</p></div>
    <div class="modal-kv"><h4>Challenges</h4><p>${p.challenges}</p></div>
    <div class="modal-kv"><h4>Lessons Learned</h4><p>${p.lessons}</p></div>
    <div class="modal-links">
      <a href="${p.github}" class="btn btn-ghost" target="_blank" rel="noopener">GitHub</a>
      <a href="${p.live}" class="btn btn-primary" target="_blank" rel="noopener">Live Site</a>
    </div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
modalBackdrop.addEventListener("click", closeModal);
modalClose.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ============ CERTIFICATES + GALLERY PLACEHOLDER GRIDS ============
const certGrid = document.getElementById("certGrid");
for (let i = 1; i <= 8; i++) {
  const tile = document.createElement("div");
  tile.className = "grid-tile";
  tile.textContent = `Certificate ${i.toString().padStart(2, "0")}`;
  certGrid.appendChild(tile);
}

const galleryGrid = document.getElementById("galleryGrid");
const galleryLabels = [
  "OGA Awards",
  "Presentations",
  "School",
  "Projects",
  "Events",
  "Awards",
  "Certificates",
  "Team",
];
galleryLabels.forEach((label) => {
  const tile = document.createElement("div");
  tile.className = "grid-tile";
  tile.textContent = label;
  galleryGrid.appendChild(tile);
});

// ============ CONTACT FORM (static placeholder) ============
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert(
    "This form is a placeholder for now. Connect it to a backend or a service like Formspree to receive messages.",
  );
  this.reset();
});

// ============ FOOTER YEAR ============
document.getElementById("year").textContent = new Date().getFullYear();
