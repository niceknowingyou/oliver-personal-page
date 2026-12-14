// highlights the nav link for the section currently on screen

const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section[id]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((link) => {
          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  },
  // shrink the "viewport" to a thin line across the middle of the screen so only one section counts as visible at a time
  { rootMargin: "-50% 0px -50% 0px" },
);

sections.forEach((section) => observer.observe(section));
