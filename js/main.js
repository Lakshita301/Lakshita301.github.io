// ---------- Render helpers ----------
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
};

const chips = (arr) => arr.map((t) => `<span class="chip">${t}</span>`).join("");

// Skills
const skillsBox = document.getElementById("skills");
Object.entries(DATA.skills).forEach(([group, items]) => {
  skillsBox.appendChild(
    el("div", "skill-group", `<h4>${group}</h4><div class="chips">${chips(items)}</div>`)
  );
});

// Experience
const expBox = document.getElementById("experienceList");
DATA.experience.forEach((j) => {
  expBox.appendChild(
    el("div", "job reveal", `
      <div class="job-head">
        <div><h3>${j.role}</h3><div class="org">${j.org}</div></div>
        <span class="date">${j.date}</span>
      </div>
      <ul>${j.points.map((p) => `<li>${p}</li>`).join("")}</ul>
    `)
  );
});

// Projects
const grid = document.getElementById("projectGrid");
DATA.projects.forEach((p) => {
  const repoLink = p.repo
    ? `<a class="repo-link stretched" href="${p.repo}" target="_blank" rel="noopener" aria-label="${p.title} on GitHub">View on GitHub ↗</a>`
    : "";
  const demoLink = p.demo
    ? `<a class="demo-link" href="${p.demo}" target="_blank" rel="noopener">Live demo ↗</a>`
    : "";

  grid.appendChild(
    el("article", "card reveal" + (p.repo ? " clickable" : ""), `
      <h3>${p.title}</h3>
      <div class="subtitle">${p.subtitle}</div>
      <p>${p.desc}</p>
      <div class="chips">${chips(p.tech)}</div>
      <div class="card-links">${repoLink}${demoLink}</div>
    `)
  );
});
// Achievements
const awards = document.getElementById("achievementList");
DATA.achievements.forEach((a) => {
  awards.appendChild(
    el("div", "award reveal", `
      <div class="place">${a.place}</div>
      <h3>${a.title}</h3>
      <p>${a.desc}</p>
    `)
  );
});

// ---------- Theme toggle (remembers choice) ----------
const root = document.documentElement;
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
if (saved) root.setAttribute("data-theme", saved);

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ---------- Scroll reveal (staggered) ----------
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("visible");
    io.unobserve(e.target);
    // drop the reveal classes afterwards so hover effects stay snappy
    setTimeout(() => e.target.classList.remove("reveal", "visible"), 1100);
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((n) => {
  const siblings = [...n.parentElement.children].filter((c) => c.classList.contains("reveal"));
  n.style.setProperty("--d", siblings.indexOf(n) * 90 + "ms");
  io.observe(n);
});

// ---------- Typing effect ----------
const roles = [
  "secure AI systems.",
  "federated learning pipelines.",
  "distributed backends.",
  "things that scale."
];
const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  typedEl.textContent = roles[0];
} else {
  let r = 0, c = 0, deleting = false;
  const tick = () => {
    const word = roles[r];
    typedEl.textContent = word.slice(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(tick, 70); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1400); }
    else if (c > 0) { c--; setTimeout(tick, 35); }
    else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 350); }
  };
  tick();
}

// ---------- Scroll progress bar ----------
const bar = document.getElementById("progress");
window.addEventListener("scroll", () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
}, { passive: true });

// ---------- Active nav link ----------
const links = [...document.querySelectorAll("#navLinks a")];
const spy = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    }
  }),
  { rootMargin: "-40% 0px -55% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

// ---------- Mobile menu ----------
const navLinks = document.getElementById("navLinks");
document.getElementById("menuToggle").addEventListener("click", () => navLinks.classList.toggle("open"));
links.forEach((l) => l.addEventListener("click", () => navLinks.classList.remove("open")));

// ---------- Card spotlight follows cursor ----------
document.getElementById("projectGrid").addEventListener("pointermove", (ev) => {
  const card = ev.target.closest(".card");
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", ev.clientX - rect.left + "px");
  card.style.setProperty("--my", ev.clientY - rect.top + "px");
});
// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();