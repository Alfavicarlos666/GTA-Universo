
// GTA Universe - interacciones principales del sitio

document.addEventListener("DOMContentLoaded", () => {
  // Resalta en la navegación la página actual.
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Alterna entre tema oscuro y claro.
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    const savedTheme = localStorage.getItem("gta-universe-theme");
    if (savedTheme === "light") document.body.classList.add("light-mode");
    updateThemeIcon();
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      localStorage.setItem(
        "gta-universe-theme",
        document.body.classList.contains("light-mode") ? "light" : "dark"
      );
      updateThemeIcon();
    });
  }

  function updateThemeIcon() {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector("i");
    if (!icon) return;
    icon.className = document.body.classList.contains("light-mode")
      ? "bi bi-moon-stars"
      : "bi bi-sun";
  }

  // Filtro de tarjetas del catálogo.
  const gameFilter = document.getElementById("gameFilter");
  if (gameFilter) {
    gameFilter.addEventListener("change", () => {
      const selectedEra = gameFilter.value;
      let visibleCards = 0;
      document.querySelectorAll(".game-item").forEach((card) => {
        const matches = selectedEra === "all" || card.dataset.era === selectedEra;
        card.classList.toggle("d-none", !matches);
        if (matches) visibleCards++;
      });
      document.getElementById("filterEmpty").classList.toggle("d-none", visibleCards > 0);
    });
  }

  // Carga los datos de cada tarjeta dentro del modal de Bootstrap.
  const gameModal = document.getElementById("gameModal");
  if (gameModal) {
    gameModal.addEventListener("show.bs.modal", (event) => {
      const trigger = event.relatedTarget;
      document.getElementById("gameModalTitle").textContent = trigger.dataset.title;
      document.getElementById("modalYear").textContent = trigger.dataset.year;
      document.getElementById("modalDescription").textContent = trigger.dataset.description;
      document.getElementById("modalEra").textContent = trigger.dataset.era;
    });
  }

  // Validación personalizada del formulario de contacto.
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const feedback = document.getElementById("formFeedback");
      const fields = [...contactForm.querySelectorAll("input, select, textarea")];
      let formIsValid = true;

      fields.forEach((field) => {
        const isValid = field.checkValidity();
        field.classList.toggle("is-invalid", !isValid);
        field.classList.toggle("is-valid", isValid);
        if (!isValid) formIsValid = false;
      });

      if (formIsValid) {
        feedback.textContent = "¡Gracias! Los datos son válidos. Esta demostración no envía el mensaje a un servidor.";
        feedback.className = "form-feedback mt-3 success";
        contactForm.reset();
        fields.forEach((field) => field.classList.remove("is-valid", "is-invalid"));
      } else {
        feedback.textContent = "Revisa los campos señalados. Algunos datos faltan o no tienen el formato correcto.";
        feedback.className = "form-feedback mt-3 error";
        contactForm.querySelector(":invalid")?.focus();
      }
    });

    contactForm.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        if (field.checkValidity()) {
          field.classList.remove("is-invalid");
          field.classList.add("is-valid");
        } else {
          field.classList.remove("is-valid");
        }
      });
    });
  }
});
