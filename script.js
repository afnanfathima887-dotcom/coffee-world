const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  formStatus.textContent = "Sending your message...";

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: new FormData(contactForm),
    });
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "The message could not be sent.");
    }

    contactForm.reset();
    formStatus.textContent = "Thanks! Your message has been sent.";
  } catch (error) {
    formStatus.textContent = error instanceof Error
      ? `${error.message} Please try again.`
      : "Something went wrong. Please try again.";
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".menu-card").forEach((card) => {
      card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const hero = document.querySelector(".hero");
const heroSlides = Array.from(hero.querySelectorAll(".hero-slide"));
const heroDots = Array.from(hero.querySelectorAll(".hero-dot"));
let currentSlide = 0;
const carouselAutoPlay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const showSlide = (index) => {
  currentSlide = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, slideIndex) => {
    const active = slideIndex === currentSlide;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));
    heroDots[slideIndex].classList.toggle("is-active", active);
    if (active) {
      heroDots[slideIndex].setAttribute("aria-current", "true");
    } else {
      heroDots[slideIndex].removeAttribute("aria-current");
    }
  });
};

hero.querySelector(".hero-arrow-prev").addEventListener("click", () => showSlide(currentSlide - 1));
hero.querySelector(".hero-arrow-next").addEventListener("click", () => showSlide(currentSlide + 1));
heroDots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});
window.setInterval(() => {
  if (carouselAutoPlay && !document.hidden) {
    showSlide(currentSlide + 1);
  }
}, 3500);

const videoDialog = document.querySelector(".video-dialog");
const dialogVideo = videoDialog.querySelector("video");
const dialogTitle = videoDialog.querySelector(".video-dialog-title");
const dialogStatus = videoDialog.querySelector(".video-dialog-status");

document.querySelectorAll(".video-card").forEach((card) => {
  card.addEventListener("click", () => {
    dialogTitle.textContent = card.dataset.title;
    dialogStatus.textContent = "";
    dialogVideo.src = card.dataset.video;
    videoDialog.showModal();
    dialogVideo.load();
    dialogVideo.play().catch(() => {
      dialogStatus.textContent = "This video could not be played. Please try again later.";
    });
  });
});

videoDialog.querySelector(".video-dialog-close").addEventListener("click", () => videoDialog.close());
videoDialog.addEventListener("click", (event) => {
  if (event.target === videoDialog) {
    videoDialog.close();
  }
});
videoDialog.addEventListener("close", () => {
  dialogVideo.pause();
  dialogVideo.removeAttribute("src");
  dialogVideo.load();
  dialogStatus.textContent = "";
});
dialogVideo.addEventListener("error", () => {
  dialogStatus.textContent = "This video could not be loaded. Please try again later.";
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
