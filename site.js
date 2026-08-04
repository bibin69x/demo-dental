(() => {
  const pages = {
    Home: "flagship_homepage_keral_dental_clinic/code.html",
    About: "about_us_keral_dental_premium_experience/code.html",
    "About Us": "about_us_keral_dental_premium_experience/code.html",
    Treatments: "treatments_keral_dental_clinic/code.html",
    Doctors: "our_doctors_keral_dental_clinic/code.html",
    Contact: "contact_keral_dental_clinic/code.html",
    Locations: "contact_keral_dental_clinic/code.html"
  };

  const pageUrl = (page) => new URL(`../${page}`, document.baseURI).href;
  const label = (element) => element.textContent.replace(/\s+/g, " ").trim();

  document.querySelectorAll("a").forEach((link) => {
    const destination = pages[label(link)] || (label(link).includes("Keral Dental") ? pages.Home : null);
    if (destination) link.href = pageUrl(destination);
  });

  document.querySelectorAll("button").forEach((button) => {
    const buttonLabel = label(button).toLowerCase();
    if (!button.closest("form") && (buttonLabel.includes("book") || buttonLabel.includes("appointment") || buttonLabel.includes("consultation"))) {
      button.addEventListener("click", () => {
        window.location.href = pageUrl(pages.Contact);
      });
    }
  });

  const mobileToggle = document.querySelector("button.md\\:hidden");
  if (mobileToggle) {
    const mobileMenu = document.createElement("nav");
    mobileMenu.className = "fixed inset-x-4 top-20 z-50 hidden flex-col gap-2 rounded-xl bg-white p-4 shadow-2xl md:hidden";
    Object.entries(pages).slice(0, 5).forEach(([name, destination]) => {
      const link = document.createElement("a");
      link.href = pageUrl(destination);
      link.textContent = name;
      link.className = "rounded-lg px-4 py-3 font-semibold text-[#002741] hover:bg-[#edf9ff]";
      mobileMenu.append(link);
    });
    document.body.append(mobileMenu);
    mobileToggle.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
  }

  const treatmentSearch = document.querySelector('input[placeholder="Search treatments..."]');
  if (treatmentSearch) {
    const cards = [...document.querySelectorAll("article")];
    treatmentSearch.addEventListener("input", () => {
      const query = treatmentSearch.value.trim().toLowerCase();
      cards.forEach((card) => {
        card.hidden = query.length > 0 && !card.textContent.toLowerCase().includes(query);
      });
    });
  }

  const appointmentForm = document.querySelector("form");
  if (appointmentForm) {
    appointmentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const submit = appointmentForm.querySelector('[type="submit"]');
      if (submit) {
        submit.textContent = "Request Sent";
        submit.disabled = true;
      }
      appointmentForm.reset();
    });
  }
})();