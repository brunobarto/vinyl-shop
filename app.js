// Simple scroll-driven reveal using IntersectionObserver

const scenes = document.querySelectorAll(".scene");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  {
    threshold: 0.25,
  }
);

scenes.forEach((scene) => observer.observe(scene));

// Optional: prevent default form submission for demo
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Message sent (demo).");
  });
}
