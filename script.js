
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}


const sections = document.querySelectorAll(".slide-up-section");

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("translate-y-4");
        entry.target.classList.add("translate-y-0");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

sections.forEach((section) => observer.observe(section));

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('#top');
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId) return;

       if (targetId === '#' || targetId === '#top') {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
        history.pushState(null, '', window.location.pathname);
        return;
      }

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      event.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;
      const targetPosition =
        targetSection.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });

      // Update URL hash
      history.pushState(null, '', targetId);
    });
  });
});