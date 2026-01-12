// Smooth scroll for in-page links
const navLinks = document.querySelectorAll('.nav__links a[href^="#"]');

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const offset = window.scrollY + rect.top - 72; // offset for sticky nav

    window.scrollTo({
      top: offset,
      behavior: "smooth",
    });
  });
});

// Mobile nav toggle
const navToggle = document.querySelector(".nav__toggle");
const navList = document.querySelector(".nav__links");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    navList.classList.toggle("is-open");
  });
}

// Active link highlighting on scroll
const sections = document.querySelectorAll("section[id]");

const setActiveNav = () => {
  const scrollPos = window.scrollY;
  const offset = 80;

  sections.forEach((section) => {
    const top = section.offsetTop - offset;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav__links a[href="#${id}"]`);

    if (!link) return;

    if (scrollPos >= top && scrollPos < bottom) {
      link.classList.add("is-active");
    } else {
      link.classList.remove("is-active");
    }
  });
};

window.addEventListener("scroll", setActiveNav);
window.addEventListener("load", setActiveNav);

// Dynamic year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}