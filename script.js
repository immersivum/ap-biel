const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  const closeMenu = () => {
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });
}

const filterButtons = Array.from(document.querySelectorAll(".chip"));
const serviceCards = Array.from(document.querySelectorAll(".service-card"));
const memberCards = Array.from(document.querySelectorAll(".member-card"));

if (filterButtons.length && serviceCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((chip) => {
        const isActive = chip === button;
        chip.classList.toggle("is-active", isActive);
        chip.setAttribute("aria-selected", String(isActive));
      });

      serviceCards.forEach((card) => {
        const category = card.dataset.category;
        const visible = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });
}

if (memberCards.length) {
  const setActiveMember = (currentCard) => {
    memberCards.forEach((card) => {
      card.classList.toggle("is-active", card === currentCard);
    });
  };

  setActiveMember(memberCards[0]);

  memberCards.forEach((card) => {
    card.addEventListener("mouseenter", () => setActiveMember(card));
    card.addEventListener("focusin", () => setActiveMember(card));
    card.addEventListener("touchstart", () => setActiveMember(card), { passive: true });
  });
}

const reviewCards = Array.from(document.querySelectorAll(".review-card"));
const prevReviewButton = document.getElementById("prevReview");
const nextReviewButton = document.getElementById("nextReview");
const reviewsSlider = document.getElementById("reviewsSlider");
let reviewIndex = 0;
let reviewTimer;

const showReview = (index) => {
  if (!reviewCards.length) {
    return;
  }

  reviewCards.forEach((card, idx) => {
    const isActive = idx === index;
    card.classList.toggle("is-active", isActive);
    card.setAttribute("aria-hidden", String(!isActive));
  });
};

const moveReview = (step) => {
  if (!reviewCards.length) {
    return;
  }

  reviewIndex = (reviewIndex + step + reviewCards.length) % reviewCards.length;
  showReview(reviewIndex);
};

const startReviewsAutoplay = () => {
  if (reviewCards.length <= 1) {
    return;
  }
  clearInterval(reviewTimer);
  reviewTimer = window.setInterval(() => moveReview(1), 5000);
};

if (reviewCards.length) {
  showReview(reviewIndex);
  startReviewsAutoplay();

  prevReviewButton?.addEventListener("click", () => {
    moveReview(-1);
    startReviewsAutoplay();
  });

  nextReviewButton?.addEventListener("click", () => {
    moveReview(1);
    startReviewsAutoplay();
  });

  reviewsSlider?.addEventListener("mouseenter", () => clearInterval(reviewTimer));
  reviewsSlider?.addEventListener("mouseleave", startReviewsAutoplay);
  reviewsSlider?.addEventListener("touchstart", () => clearInterval(reviewTimer), { passive: true });
  reviewsSlider?.addEventListener("touchend", startReviewsAutoplay);
}

const yearElement = document.getElementById("currentYear");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

const revealItems = Array.from(document.querySelectorAll(".reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("in-view"));
}
