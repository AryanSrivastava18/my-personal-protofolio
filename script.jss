const $ = (s) => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Mobile menu */
const menu = $("#menu"), nav = $("#nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => setMenu(false));

/* Highlight the nav link for the section in view */
const spy = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e) => {
    nav.querySelectorAll("a").forEach((a) =>
      a.classList.toggle("active", a.hash === "#" + e.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach((s) => spy.observe(s));

/* Reveal sections once as they scroll into view */
const reveal = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("show");
    reveal.unobserve(e.target);
  });
});
document.querySelectorAll("main section:not(.hero)").forEach((s) => {
  s.classList.add("reveal");
  reveal.observe(s);
});

/* Typing effect */
const words = ["voice assistants", "data projects", "ML experiments"];
let word = 0, length = words[0].length, step = -1;
function type() {
  length += step;
  $("#typed").textContent = words[word].slice(0, length);
  let wait = step > 0 ? 90 : 45;
  if (length === words[word].length) { step = -1; wait = 1600; }
  if (length === 0) { step = 1; word = (word + 1) % words.length; }
  setTimeout(type, wait);
}
if (!calm) setTimeout(type, 1600);

/* Glow follows the pointer on project cards */
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", e.clientX - box.left + "px");
    card.style.setProperty("--y", e.clientY - box.top + "px");
  });
});

/* Contact form: opens the visitor's email app (no server needed) */
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent("Portfolio message from " + data.get("name"));
  const body = encodeURIComponent(data.get("message"));
  location.href = `mailto:snihaaryan82@gmail.com?subject=${subject}&body=${body}`;
});

$("#year").textContent = new Date().getFullYear();

/* Lightweight starfield: 45 dots, paused when the hero is off screen */
const canvas = $("#stars"), ctx = canvas.getContext("2d");
let dots = [], visible = true, frame;
function resize() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  dots = Array.from({ length: 45 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    speed: 0.1 + Math.random() * 0.3,
  }));
  draw();
}
function draw() {
  cancelAnimationFrame(frame);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach((d, i) => {
    if (!calm) d.y = (d.y - d.speed + canvas.height) % canvas.height;
    ctx.fillStyle = i % 2 ? "#8b3dff" : "#19c8ff";
    ctx.fillRect(d.x, d.y, 2, 2);
  });
  if (!calm && visible) frame = requestAnimationFrame(draw);
}
new IntersectionObserver(([e]) => { visible = e.isIntersecting; draw(); }).observe(canvas);
addEventListener("resize", resize);
resize();