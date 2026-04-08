const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.classList.toggle("open");
    siteNav.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("open");
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealElements = document.querySelectorAll(".reveal");
const statNumbers = document.querySelectorAll(".stat-number");
const skillBars = document.querySelectorAll(".skill-bar span");
const typedLine = document.querySelector(".typed-line");

function revealNow(element) {
  element.classList.add("visible");
}

function animateCounter(element) {
  if (element.dataset.animated === "true") {
    return;
  }

  const target = Number(element.dataset.count || 0);
  const suffix = element.dataset.suffix || "";
  const duration = 1400;
  const startTime = performance.now();
  element.dataset.animated = "true";

  function update(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.round(target * eased);

    element.textContent = `${currentValue}${suffix}`;

    if (progress < 1) {
      window.requestAnimationFrame(update);
    }
  }

  window.requestAnimationFrame(update);
}

function fillSkillBars() {
  skillBars.forEach((bar) => {
    if (bar.dataset.filled === "true") {
      return;
    }

    bar.style.width = bar.dataset.width || "0";
    bar.dataset.filled = "true";
  });
}

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach(revealNow);
  statNumbers.forEach((element) => {
    element.textContent = `${element.dataset.count || "0"}${element.dataset.suffix || ""}`;
  });
  fillSkillBars();
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const element = entry.target;
      revealNow(element);

      if (element.querySelector(".stat-number")) {
        element.querySelectorAll(".stat-number").forEach(animateCounter);
      }

      if (element.classList.contains("skill-card")) {
        fillSkillBars();
      }

      observer.unobserve(element);
    });
  }, {
    threshold: 0.18,
    rootMargin: "0px 0px -40px 0px"
  });

  revealElements.forEach((element) => observer.observe(element));
}

if (!reducedMotion && typedLine) {
  const message = typedLine.dataset.typed || typedLine.textContent.trim();
  typedLine.textContent = "";

  let index = 0;
  const startDelay = 900;

  window.setTimeout(() => {
    const timer = window.setInterval(() => {
      typedLine.textContent += message.charAt(index);
      index += 1;

      if (index >= message.length) {
        window.clearInterval(timer);
      }
    }, 28);
  }, startDelay);
}
