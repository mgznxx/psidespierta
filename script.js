(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-nav");
  const contactForm = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  const year = document.querySelector("#current-year");
  const whatsappNumber = "5491140430808";

  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");
    navigation.classList.remove("is-open");
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    navigation?.classList.toggle("is-open", !isOpen);
  });

  navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const topic = String(formData.get("topic") || "una consulta");
    const message = `Hola Andrea, soy ${name}. Quisiera consultar sobre ${topic}.`;
    const destination = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(destination, "_blank", "noopener,noreferrer");
    if (status) status.textContent = "WhatsApp se abrió en otra pestaña. Revisá el mensaje y envialo desde allí si querés continuar.";
  });

  if (year) year.textContent = String(new Date().getFullYear());
})();
