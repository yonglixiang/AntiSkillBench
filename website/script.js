const header = document.querySelector(".site-header");
const links = [...header.querySelectorAll("nav a")];
const sections = links.map(link => document.querySelector(link.hash));
let current;

function updateSection() {
  const readingLine = header.offsetHeight + 32;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  let index = 0;
  for (let i = 1; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top > readingLine) break;
    index = i;
  }
  const active = atEnd ? links[links.length - 1] : links[index];
  if (active === current) return;
  current?.removeAttribute("aria-current");
  active.setAttribute("aria-current", "location");
  current = active;
}

function measureHeader() {
  document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
  updateSection();
}

measureHeader();
new ResizeObserver(measureHeader).observe(header);
window.addEventListener("scroll", updateSection, { passive: true });
window.addEventListener("resize", updateSection);
window.addEventListener("pageshow", updateSection);
