// =========================================
// JAVASCRIPT PORTOFOLIO - NAUFAL ALIFUDDIN
// =========================================

document.documentElement.classList.add("js-enabled");

// Jalankan interaksi setelah struktur HTML siap.
document.addEventListener("DOMContentLoaded", () => {
  // 1. Animasi masuk saat website pertama kali dibuka.
  // Class ini memicu animasi CSS pada header, navigasi, profil, dan konten.
  requestAnimationFrame(() => {
    document.body.classList.add("page-entered");
  });

  // 2. Menu navigasi untuk tampilan HP.
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu" : "Buka menu"
      );
    });

    // Tutup menu setelah tautan dipilih.
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu");
      });
    });

    // Tutup menu jika pengguna menekan Escape.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu");
      }
    });
  }

  // 3. Tahun footer mengikuti tahun saat ini.
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 4. Animasi lembut saat profil dan konten masuk ke area layar.
  const revealElements = document.querySelectorAll(".profile-card, .welcome-card");

  // Jika pengguna memilih pengurangan animasi, tampilkan konten tanpa efek.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });
  }
});
