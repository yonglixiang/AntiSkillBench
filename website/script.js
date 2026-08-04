const fireworkButton = document.querySelector(".brand-mark");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const particles = [
  [-30, -26, "var(--blue)"],
  [-10, -38, "var(--yellow)"],
  [13, -37, "var(--red)"],
  [31, -23, "var(--blue)"],
  [39, 0, "var(--yellow)"],
  [31, 24, "var(--red)"],
  [11, 37, "var(--blue)"],
  [-13, 36, "var(--yellow)"],
  [-32, 23, "var(--red)"],
  [-39, -2, "var(--blue)"],
];

function launchFirework() {
  fireworkButton.querySelectorAll(".firework-particle").forEach((particle) => particle.remove());
  fireworkButton.classList.remove("is-celebrating");
  void fireworkButton.offsetWidth;
  fireworkButton.classList.add("is-celebrating");

  if (!reducedMotion.matches) {
    particles.forEach(([x, y, color]) => {
      const particle = document.createElement("span");
      particle.className = "firework-particle";
      particle.setAttribute("aria-hidden", "true");
      particle.style.setProperty("--particle-x", `${x}px`);
      particle.style.setProperty("--particle-y", `${y}px`);
      particle.style.setProperty("--particle-color", color);
      particle.addEventListener("animationend", () => particle.remove(), { once: true });
      fireworkButton.append(particle);
    });
  }

  window.setTimeout(() => fireworkButton.classList.remove("is-celebrating"), 460);
}

fireworkButton.addEventListener("click", launchFirework);
