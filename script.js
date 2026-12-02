const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function closeMenu() {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Keep the mobile navigation closed when the viewport returns to desktop.
window.addEventListener("resize", () => {
  if (window.innerWidth > 700) closeMenu();
});

// Update the footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the section currently being viewed in the main navigation.
const navLinks = [...mainNav.querySelectorAll('a[href^="#"]')];
const observedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  observedSections.forEach((section) => sectionObserver.observe(section));
}

// On narrow screens, keep the modality topic list compact by allowing one
// expanded modality at a time. Desktop users can compare multiple panels.
document.querySelectorAll(".modality-card").forEach((card) => {
  card.addEventListener("toggle", () => {
    if (!card.open || window.innerWidth > 700) return;
    document.querySelectorAll(".modality-card[open]").forEach((other) => {
      if (other !== card) other.open = false;
    });
  });
});