// ---- EDIT THESE ----------------------------------------------------------
// Any link left empty is hidden automatically, so nothing looks broken.
const LINKS = {
  email: "krishhey.thacker@gmail.com",
  linkedin: "https://www.linkedin.com/in/krishhey-thacker/",
  resume: "https://drive.google.com/file/d/1iIaXunV7WpXR-3B9qcvgemmoikhE1pp0/view?usp=sharing",
  paper1: "https://drive.google.com/file/d/1kLeWbTDb_v4W_lfrjlme77K-jYwrvmDd/view?usp=sharing",
  paper2: "https://drive.google.com/file/d/1lKg44Ewut8_VplLckaeNzE1ldlUQMoHN/view?usp=drive_link"
};
// --------------------------------------------------------------------------

document.querySelectorAll("[data-link]").forEach(el => {
  const key = el.dataset.link, val = (LINKS[key] || "").trim();
  if (!val) return;
  el.href = key === "email" ? "mailto:" + val : val;
  if (key !== "email") { el.target = "_blank"; el.rel = "noopener"; }
  el.hidden = false;
});

// theme (remembers choice; falls back to system preference, defaults dark)
const root = document.documentElement;
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
const prefersLight = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches;
root.dataset.theme = saved || (prefersLight ? "light" : "dark");
document.getElementById("theme").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// nav border on scroll + active link
const nav = document.getElementById("nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
const links = [...document.querySelectorAll(".nav nav a")];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

// expand / collapse all experience entries
const all = document.getElementById("toggle-all");
const dets = () => [...document.querySelectorAll("details.what")];
function syncLabel() { all.textContent = dets().every(d => d.open) ? "Collapse all" : "Expand all"; }
all.addEventListener("click", () => { const open = !dets().every(d => d.open); dets().forEach(d => d.open = open); syncLabel(); });
dets().forEach(d => d.addEventListener("toggle", syncLabel));
syncLabel();
