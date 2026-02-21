/* ============================================
   MELAMFORM — JavaScript
   ============================================ */

// ─── CONFIGURACIÓN ───────────────────────────
const WHATSAPP_NUMBER = "+51935248862"; // Reemplaza con el número real
const WHATSAPP_MESSAGE = "Hola, me interesa cotizar muebles en melamina. ¿Me pueden ayudar?";

// ─── WHATSAPP ─────────────────────────────────
function openWhatsApp() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  window.open(url, "_blank", "noopener");
}

// ─── NAVBAR SCROLL ───────────────────────────
const navbar = document.getElementById("navbar");

function handleNavScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", handleNavScroll, { passive: true });
handleNavScroll();

// ─── HAMBURGER MENU ──────────────────────────
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  document.body.style.overflow = isOpen ? "hidden" : "";

  // Animación hamburger → X
  const spans = hamburger.querySelectorAll("span");
  if (isOpen) {
    spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
  } else {
    resetHamburger();
  }
});

function closeMenu() {
  mobileMenu.classList.remove("open");
  document.body.style.overflow = "";
  resetHamburger();
}

function resetHamburger() {
  const spans = hamburger.querySelectorAll("span");
  spans[0].style.transform = "";
  spans[1].style.opacity = "1";
  spans[2].style.transform = "";
}

// ─── SCROLL REVEAL ───────────────────────────
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // Revelar solo una vez
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ─── GALERÍA FILTROS ─────────────────────────
const filterBtns = document.querySelectorAll(".filter-btn");
const galeriaItems = document.querySelectorAll(".galeria__item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Actualizar botón activo
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    galeriaItems.forEach((item) => {
      const category = item.dataset.category;
      if (filter === "all" || category === filter) {
        item.classList.remove("hidden");
        item.style.display = "";
      } else {
        item.classList.add("hidden");
        // Pequeño delay para que la transición de opacidad se vea
        setTimeout(() => {
          if (item.classList.contains("hidden")) {
            item.style.display = "none";
          }
        }, 400);
      }
    });
  });
});

// ─── FORMULARIO ──────────────────────────────
function handleSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const successMsg = document.getElementById("formSuccess");

  // Estado de carga
  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  // Simular envío (aquí conectas con tu backend o servicio de email)
  setTimeout(() => {
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = "Enviar Consulta";
    successMsg.classList.add("show");

    setTimeout(() => {
      successMsg.classList.remove("show");
    }, 5000);
  }, 1200);
}

// ─── CONTADOR ANIMADO (HERO STATS) ───────────
function animateCounter(el, target, suffix = "") {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

// Activar contadores cuando sean visibles
const statsSection = document.querySelector(".hero__stats");
let countersStarted = false;

if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;

        const numEls = statsSection.querySelectorAll(".hero__stat-num");
        // Solo el número, ignorando <small>
        // Stats: 18mm, +200, 5★ — ya son estáticos en el HTML
        // Efecto sutil: hacer un parpadeo / highlight al entrar
        numEls.forEach((el) => {
          el.style.transition = "color 0.6s ease";
          el.style.color = "var(--color-oak)";
          setTimeout(() => {
            el.style.color = "";
          }, 1200);
        });
      }
    });
  }, { threshold: 0.5 });

  statsObserver.observe(statsSection);
}

// ─── SMOOTH ANCHOR SCROLL ────────────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const offset = 80; // altura del nav
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

// ─── PARALLAX SUTIL EN HERO ──────────────────
const heroLines = document.querySelector(".hero__lines");
const heroContent = document.querySelector(".hero__content");

function handleHeroParallax() {
  const scrollY = window.scrollY;
  if (scrollY > window.innerHeight) return;

  if (heroLines) {
    heroLines.style.transform = `translateY(${scrollY * 0.15}px)`;
  }
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrollY * 0.08}px)`;
    heroContent.style.opacity = 1 - scrollY / 600;
  }
}

window.addEventListener("scroll", handleHeroParallax, { passive: true });

// ─── HOVER MAGNÉTICO EN BOTONES PRINCIPALES ──
document.querySelectorAll(".btn--primary, .btn--ghost").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.1}px, ${y * 0.15}px) translateY(-2px)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

// ─── INIT ─────────────────────────────────────
console.log("🪵 ANTONIO RAMIREZ  — Sistema iniciado. Piura, Perú.");
