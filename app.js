// Intro screen: show once per browser tab session.
const introScreen = document.getElementById("intro-screen");

if (sessionStorage.getItem("kayfi-intro-seen") === "yes") {
  introScreen.classList.add("is-hidden");
} else {
  window.addEventListener("load", () => {
    window.setTimeout(() => {
      introScreen.classList.add("is-hidden");
      sessionStorage.setItem("kayfi-intro-seen", "yes");
    }, 1700);
  });
}

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navPanel = document.getElementById("nav-panel");

menuToggle.addEventListener("click", () => {
  const isOpen = navPanel.classList.toggle("is-open");
  menuToggle.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navPanel.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navPanel.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// Reveal sections gently as they enter the viewport
const revealTargets = document.querySelectorAll(
  ".section-topline, .about-grid, .education-item, .project-card, .skill-group, .contact-inner > *"
);

revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

// Dynamic footer year
document.getElementById("year").textContent = new Date().getFullYear();
