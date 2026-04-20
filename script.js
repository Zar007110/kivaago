const typingText = document.getElementById("typing-text");
const navToggle = document.querySelector(".nav-toggle");
const navbar = document.querySelector(".navbar");
const revealElements = document.querySelectorAll(".reveal");
const testimonialCards = document.querySelectorAll(".testimonial-card");
const sliderButtons = document.querySelectorAll(".slider-arrow");
const bookingModal = document.getElementById("booking-modal");
const bookingTriggers = document.querySelectorAll(".booking-trigger");
const closeModalTriggers = document.querySelectorAll("[data-close-modal]");

const words = [
  "Explore the World",
  "Travel Beyond Limits",
  "Luxury Journeys Await",
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeHeroText() {
  if (!typingText) return;

  const currentWord = words[wordIndex];
  const visibleText = currentWord.slice(0, charIndex);
  typingText.textContent = visibleText;

  if (!isDeleting && charIndex < currentWord.length) {
    charIndex += 1;
    setTimeout(typeHeroText, 95);
    return;
  }

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    setTimeout(typeHeroText, 1700);
    return;
  }

  if (isDeleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeHeroText, 45);
    return;
  }

  isDeleting = false;
  wordIndex = (wordIndex + 1) % words.length;
  setTimeout(typeHeroText, 180);
}

function initRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function initNavbarToggle() {
  if (!navToggle || !navbar) return;

  navToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function initCountdown() {
  const targetDate = new Date("2026-05-15T00:00:00");
  const days = document.getElementById("days");
  const hours = document.getElementById("hours");
  const minutes = document.getElementById("minutes");
  const seconds = document.getElementById("seconds");

  if (!days || !hours || !minutes || !seconds) return;

  const tick = () => {
    const difference = targetDate.getTime() - Date.now();

    if (difference <= 0) {
      days.textContent = "00";
      hours.textContent = "00";
      minutes.textContent = "00";
      seconds.textContent = "00";
      return;
    }

    const dayValue = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hourValue = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minuteValue = Math.floor((difference / (1000 * 60)) % 60);
    const secondValue = Math.floor((difference / 1000) % 60);

    days.textContent = String(dayValue).padStart(2, "0");
    hours.textContent = String(hourValue).padStart(2, "0");
    minutes.textContent = String(minuteValue).padStart(2, "0");
    seconds.textContent = String(secondValue).padStart(2, "0");
  };

  tick();
  setInterval(tick, 1000);
}

function initAutoTestimonials() {
  if (!testimonialCards.length) return;

  let activeIndex = 0;

  const activate = (index) => {
    testimonialCards.forEach((card, cardIndex) => {
      card.classList.toggle("active", cardIndex === index);
    });
  };

  activate(activeIndex);

  setInterval(() => {
    activeIndex = (activeIndex + 1) % testimonialCards.length;
    activate(activeIndex);
  }, 3200);
}

function initSliders() {
  sliderButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const track = document.getElementById(button.dataset.track);
      const direction = Number(button.dataset.direction || 1);

      if (!track) return;

      track.scrollBy({
        left: direction * Math.min(track.clientWidth * 0.88, 360),
        behavior: "smooth",
      });
    });
  });
}

function initParallax() {
  const parallaxLayer = document.querySelector(".hero-parallax-layer");
  const heroSection = document.querySelector(".hero");
  if (!parallaxLayer || !heroSection || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;

  const updateParallax = () => {
    const rect = heroSection.getBoundingClientRect();
    const viewportHeight = window.innerHeight || 1;
    const progress = Math.min(Math.max(-rect.top / (rect.height + viewportHeight), 0), 1);
    const offset = progress * 42;
    parallaxLayer.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`;
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  };

  updateParallax();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

function initBookingModal() {
  if (!bookingModal) return;

  const openModal = () => {
    bookingModal.classList.add("is-open");
    bookingModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    bookingModal.classList.remove("is-open");
    bookingModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  bookingTriggers.forEach((trigger) => {
    trigger.addEventListener("click", openModal);
  });

  closeModalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", closeModal);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

typeHeroText();
initRevealObserver();
initNavbarToggle();
initCountdown();
initAutoTestimonials();
initSliders();
initParallax();
initBookingModal();
