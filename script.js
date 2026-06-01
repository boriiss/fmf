const contactTarget = document.querySelector("#contact");
const menuToggle = document.querySelector(".menu-toggle");
const mobilePanel = document.querySelector("[data-mobile-panel]");
const contactForm = document.querySelector("[data-contact-form]");
const phoneInput = document.querySelector("[data-phone]");

const scrollToContact = () => {
  contactTarget?.scrollIntoView({ behavior: "smooth", block: "start" });
};

document.querySelectorAll(".js-scroll-contact").forEach((button) => {
  button.addEventListener("click", scrollToContact);
});

menuToggle?.addEventListener("click", () => {
  const isOpen = mobilePanel.classList.toggle("is-open");
  document.body.classList.toggle("is-menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mobilePanel?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobilePanel.classList.remove("is-open");
    document.body.classList.remove("is-menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});


document.querySelectorAll(".faq details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".faq details").forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-carousel-track]");
  const prev = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");

  const slide = (direction) => {
    const card = track?.querySelector(".feature-card");
    if (!track || !card) return;
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + 16),
      behavior: "smooth",
    });
  };

  prev?.addEventListener("click", () => slide(-1));
  next?.addEventListener("click", () => slide(1));
});

phoneInput?.addEventListener("input", (event) => {
  const digits = event.target.value.replace(/\D/g, "").replace(/^8/, "7").slice(0, 11);
  const value = digits.startsWith("7") ? digits.slice(1) : digits;
  const parts = [
    value.slice(0, 3),
    value.slice(3, 6),
    value.slice(6, 8),
    value.slice(8, 10),
  ];

  let formatted = "+7";
  if (parts[0]) formatted += ` (${parts[0]}`;
  if (parts[0]?.length === 3) formatted += ")";
  if (parts[1]) formatted += ` ${parts[1]}`;
  if (parts[2]) formatted += `-${parts[2]}`;
  if (parts[3]) formatted += `-${parts[3]}`;

  event.target.value = formatted;
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = contactForm.querySelector("[data-form-status]");
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  contactForm.reset();
  if (status) status.textContent = "Спасибо, заявка отправлена.";
});
