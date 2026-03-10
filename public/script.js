// ===========================
// COUNTDOWN TIMER
// ===========================
function initCountdown() {
  // Fecha de término: 10 días desde ahora
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 10);
  endDate.setHours(23, 59, 59, 999);

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = endDate - now;

    if (distance < 0) {
      document.getElementById("days").textContent = "00";
      document.getElementById("hours").textContent = "00";
      document.getElementById("minutes").textContent = "00";
      document.getElementById("seconds").textContent = "00";

      // También actualizar countdown mini
      if (document.getElementById("final-days")) {
        document.getElementById("final-days").textContent = "00";
        document.getElementById("final-hours").textContent = "00";
        document.getElementById("final-minutes").textContent = "00";
        document.getElementById("final-seconds").textContent = "00";
      }
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Countdown principal
    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(
      2,
      "0"
    );
    document.getElementById("minutes").textContent = String(minutes).padStart(
      2,
      "0"
    );
    document.getElementById("seconds").textContent = String(seconds).padStart(
      2,
      "0"
    );

    // Countdown mini (si existe)
    if (document.getElementById("final-days")) {
      document.getElementById("final-days").textContent = String(days).padStart(
        2,
        "0"
      );
      document.getElementById("final-hours").textContent = String(
        hours
      ).padStart(2, "0");
      document.getElementById("final-minutes").textContent = String(
        minutes
      ).padStart(2, "0");
      document.getElementById("final-seconds").textContent = String(
        seconds
      ).padStart(2, "0");
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ===========================
// ANIMATED COUNTERS
// ===========================
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");

  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.classList.contains("counted")) {
        const target = parseInt(entry.target.getAttribute("data-count"));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            entry.target.textContent = target.toLocaleString();
            clearInterval(timer);
            entry.target.classList.add("counted");
          } else {
            entry.target.textContent = Math.floor(current).toLocaleString();
          }
        }, 16);
      }
    });
  }, observerOptions);

  counters.forEach((counter) => observer.observe(counter));
}

// ===========================
// MODULE ACCORDION
// ===========================
function initModuleAccordion() {
  const moduleHeaders = document.querySelectorAll(".module-header");

  moduleHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const moduleCard = header.parentElement;
      const isActive = moduleCard.classList.contains("active");

      // Cerrar todos los módulos
      document.querySelectorAll(".module-card").forEach((card) => {
        card.classList.remove("active");
      });

      // Abrir el clickeado si no estaba activo
      if (!isActive) {
        moduleCard.classList.add("active");
      }
    });
  });

  // Abrir el primer módulo por defecto
  const firstModule = document.querySelector(".module-card");
  if (firstModule) {
    firstModule.classList.add("active");
  }
}

// ===========================
// FAQ ACCORDION
// ===========================
function initFAQ() {
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains("active");

      // Cerrar todas las preguntas
      document.querySelectorAll(".faq-item").forEach((item) => {
        item.classList.remove("active");
      });

      // Abrir la clickeada si no estaba activa
      if (!isActive) {
        faqItem.classList.add("active");
      }
    });
  });
}

// ===========================
// SMOOTH SCROLL
// ===========================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Ignorar # solo
      if (href === "#") return;

      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// ===========================
// STICKY HEADER
// ===========================
function initStickyHeader() {
  const header = document.querySelector(".header");
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  });
}

// ===========================
// SCROLL ANIMATIONS
// ===========================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Elementos a animar
  const animatedElements = document.querySelectorAll(
    ".problem-card, .teacher-card, .testimonial-card, .benefit-card"
  );

  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
}

// ===========================
// SPOTS LEFT COUNTER
// ===========================
function updateSpotsLeft() {
  const spotsElements = document.querySelectorAll(".spots-left");
  const spots = Math.floor(Math.random() * 5) + 5; // Entre 5 y 9 cupos

  spotsElements.forEach((el) => {
    el.textContent = spots;
  });
}

// ===========================
// SIMULATE RECENT ENROLLMENTS
// ===========================
function simulateEnrollments() {
  const names = [
    { name: "María R.", city: "Lima, Perú", initials: "MR" },
    { name: "Carlos G.", city: "Arequipa, Perú", initials: "CG" },
    { name: "Luis P.", city: "Trujillo, Perú", initials: "LP" },
    { name: "Ana S.", city: "Chiclayo, Perú", initials: "AS" },
    { name: "Jorge M.", city: "Cusco, Perú", initials: "JM" },
  ];

  const enrollmentContainer = document.querySelector(".recent-enrollments");
  if (!enrollmentContainer) return;

  // Actualizar cada 10 segundos
  setInterval(() => {
    const randomName = names[Math.floor(Math.random() * names.length)];
    const hours = Math.floor(Math.random() * 12) + 1;

    const enrollmentItems =
      enrollmentContainer.querySelectorAll(".enrollment-item");
    if (enrollmentItems.length > 0) {
      const firstItem = enrollmentItems[0];
      firstItem.querySelector(".enrollment-avatar").textContent =
        randomName.initials;
      firstItem.querySelector("strong").textContent = randomName.name;
      firstItem.querySelector("span").textContent = randomName.city;
      firstItem.querySelector(
        "p"
      ).innerHTML = `<strong>${randomName.name}</strong> se inscribió hace ${hours} horas`;
    }
  }, 10000);
}

// ===========================
// FORM VALIDATION (si tienes formulario)
// ===========================
function initFormValidation() {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      console.log("Form submitted:", Object.fromEntries(formData));

      // Aquí puedes agregar lógica de envío
      alert(
        "¡Gracias por tu interés! Nos pondremos en contacto contigo pronto."
      );
    });
  });
}

// ===========================
// MOBILE MENU
// ===========================
function initMobileMenu() {
  // Crear botón de menú móvil si no existe
  const navRight = document.querySelector(".nav-right");
  if (!navRight) return;

  const mobileMenuBtn = document.createElement("button");
  mobileMenuBtn.className = "mobile-menu-btn";
  mobileMenuBtn.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
      </svg>
  `;

  const navContent = document.querySelector(".nav-content");
  navContent.appendChild(mobileMenuBtn);

  mobileMenuBtn.addEventListener("click", () => {
    navRight.classList.toggle("active");
    mobileMenuBtn.classList.toggle("active");
  });
}

// ===========================
// LAZY LOADING IMAGES
// ===========================
function initLazyLoading() {
  const images = document.querySelectorAll('img[loading="lazy"]');

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add("loaded");
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  }
}

// ===========================
// ANALYTICS TRACKING
// ===========================
function trackEvent(category, action, label) {
  // Google Analytics 4
  if (typeof gtag !== "undefined") {
    gtag("event", action, {
      event_category: category,
      event_label: label,
    });
  }

  // Facebook Pixel
  if (typeof fbq !== "undefined") {
    fbq("track", action, { category, label });
  }

  console.log("Event tracked:", { category, action, label });
}

// ===========================
// SCROLL DEPTH TRACKING
// ===========================
function trackScrollDepth() {
  const milestones = [25, 50, 75, 100];
  const tracked = new Set();

  window.addEventListener("scroll", () => {
    const scrollPercent =
      (window.scrollY /
        (document.documentElement.scrollHeight - window.innerHeight)) *
      100;

    milestones.forEach((milestone) => {
      if (scrollPercent >= milestone && !tracked.has(milestone)) {
        tracked.add(milestone);
        trackEvent("Scroll Depth", "scroll", `${milestone}%`);
      }
    });
  });
}

// ===========================
// FLOATING LOGOS ANIMATION
// ===========================
function initFloatingLogos() {
  const floatingLogos = document.querySelectorAll(".floating-logo");

  floatingLogos.forEach((logo) => {
    logo.addEventListener("mouseenter", () => {
      logo.style.animationPlayState = "paused";
    });

    logo.addEventListener("mouseleave", () => {
      logo.style.animationPlayState = "running";
    });
  });
}

// ===========================
// COMPANY LOGOS ANIMATION
// ===========================
function initCompanyLogos() {
  const companyLogos = document.querySelectorAll(".company-logo");

  companyLogos.forEach((logo, index) => {
    logo.style.opacity = "0";
    logo.style.transform = "translateY(20px)";

    setTimeout(() => {
      logo.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      logo.style.opacity = "1";
      logo.style.transform = "translateY(0)";
    }, index * 100);
  });
}

// ===========================
// PLAN CARDS HOVER EFFECT
// ===========================
function initPlanCards() {
  const planCards = document.querySelectorAll(".plan-card-new");

  planCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.borderColor = "var(--primary-red)";
    });

    card.addEventListener("mouseleave", () => {
      if (!card.classList.contains("popular")) {
        card.style.borderColor = "transparent";
      }
    });
  });
}

// ===========================
// DYNAMIC STYLES INJECTION
// ===========================
function addDynamicStyles() {
  const style = document.createElement("style");
  style.textContent = `
      @media (max-width: 768px) {
          .mobile-menu-btn {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 40px;
              height: 40px;
              border: none;
              background: var(--gray-100);
              border-radius: 8px;
              cursor: pointer;
              transition: var(--transition);
          }
          
          .mobile-menu-btn:hover {
              background: var(--gray-200);
          }
          
          .mobile-menu-btn.active {
              background: var(--primary-red);
          }
          
          .mobile-menu-btn.active svg {
              color: var(--white);
          }
          
          .nav-right {
              position: fixed;
              top: 82px;
              left: 0;
              width: 100%;
              background: var(--white);
              flex-direction: column;
              padding: 20px;
              box-shadow: var(--shadow-lg);
              transform: translateY(-100%);
              opacity: 0;
              pointer-events: none;
              transition: var(--transition);
              z-index: 998;
          }
          
          .nav-right.active {
              transform: translateY(0);
              opacity: 1;
              pointer-events: all;
          }
          
          .nav-link {
              padding: 12px 0;
              border-bottom: 1px solid var(--gray-200);
          }
          
          .btn-primary {
              width: 100%;
              text-align: center;
              margin-top: 12px;
          }
      }
      
      @media (min-width: 769px) {
          .mobile-menu-btn {
              display: none;
          }
      }
  `;
  document.head.appendChild(style);
}

// ===========================
// CURRENCY CONVERTER
// ===========================
function initCurrencyConverter() {
  // Tipo de cambio (actualiza esto periódicamente)
  const exchangeRate = 3.75; // 1 USD = 3.75 PEN (aproximado)

  // Precios base en PEN
  const prices = {
    PEN: {
      contado: 2200,
      contadoBefore: 4900,
      cuotas: 335,
      cuotasTotal: 1340,
    },
    USD: {
      contado: 0,
      contadoBefore: 0,
      cuotas: 0,
      cuotasTotal: 0,
    },
  };

  // Calcular precios en USD (redondeados)
  prices.USD.contado = Math.round(prices.PEN.contado / exchangeRate);
  prices.USD.contadoBefore = Math.round(
    prices.PEN.contadoBefore / exchangeRate
  );
  prices.USD.cuotas = Math.round(prices.PEN.cuotas / exchangeRate);
  prices.USD.cuotasTotal = Math.round(prices.PEN.cuotasTotal / exchangeRate);

  // Elementos del DOM
  const countryButtons = document.querySelectorAll(".country-btn");
  const currencyInfo = document.getElementById("currency-info");

  // Elementos de precios - Contado
  const contadoCurrency = document.getElementById("contado-currency");
  const contadoPrice = document.getElementById("contado-price");
  const contadoBeforeCurrency = document.getElementById(
    "contado-before-currency"
  );
  const contadoBeforePrice = document.getElementById("contado-before-price");
  const contadoCta = document.getElementById("contado-cta");

  // Elementos de precios - Cuotas
  const cuotasCurrency = document.getElementById("cuotas-currency");
  const cuotasPrice = document.getElementById("cuotas-price");
  const cuotasTotalCurrency = document.getElementById("cuotas-total-currency");
  const cuotasTotalPrice = document.getElementById("cuotas-total-price");
  const cuotasCta = document.getElementById("cuotas-cta");

  // Elementos de cuotas individuales
  const cuota1Currency = document.getElementById("cuota1-currency");
  const cuota1Price = document.getElementById("cuota1-price");
  const cuota2Currency = document.getElementById("cuota2-currency");
  const cuota2Price = document.getElementById("cuota2-price");
  const cuota3Currency = document.getElementById("cuota3-currency");
  const cuota3Price = document.getElementById("cuota3-price");
  const cuota4Currency = document.getElementById("cuota4-currency");
  const cuota4Price = document.getElementById("cuota4-price");

  // Función para formatear números con comas
  function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // Función para actualizar precios
  function updatePrices(currency, symbol) {
    // Añadir animación
    const priceElements = document.querySelectorAll(".price-amount");
    priceElements.forEach((el) => {
      el.classList.add("price-change");
      setTimeout(() => el.classList.remove("price-change"), 500);
    });

    // Actualizar monedas
    if (contadoCurrency) contadoCurrency.textContent = symbol;
    if (contadoBeforeCurrency) contadoBeforeCurrency.textContent = symbol;
    if (cuotasCurrency) cuotasCurrency.textContent = symbol;
    if (cuotasTotalCurrency) cuotasTotalCurrency.textContent = symbol;
    if (cuota1Currency) cuota1Currency.textContent = symbol;
    if (cuota2Currency) cuota2Currency.textContent = symbol;
    if (cuota3Currency) cuota3Currency.textContent = symbol;
    if (cuota4Currency) cuota4Currency.textContent = symbol;

    // Actualizar precios
    if (contadoPrice)
      contadoPrice.textContent = formatNumber(prices[currency].contado);
    if (contadoBeforePrice)
      contadoBeforePrice.textContent = formatNumber(
        prices[currency].contadoBefore
      );
    if (cuotasPrice)
      cuotasPrice.textContent = formatNumber(prices[currency].cuotas);
    if (cuotasTotalPrice)
      cuotasTotalPrice.textContent = formatNumber(prices[currency].cuotasTotal);
    if (cuota1Price)
      cuota1Price.textContent = formatNumber(prices[currency].cuotas);
    if (cuota2Price)
      cuota2Price.textContent = formatNumber(prices[currency].cuotas);
    if (cuota3Price)
      cuota3Price.textContent = formatNumber(prices[currency].cuotas);
    if (cuota4Price)
      cuota4Price.textContent = formatNumber(prices[currency].cuotas);

    // Actualizar info de moneda
    if (currencyInfo) {
      if (currency === "PEN") {
        currencyInfo.textContent = "Precios en Soles Peruanos (PEN)";
      } else {
        currencyInfo.textContent = "Precios en Dólares Americanos (USD)";
      }
    }

    // Actualizar enlaces de WhatsApp
    const contadoMsg = `Quiero inscribirme con Pago al Contado (${symbol} ${formatNumber(
      prices[currency].contado
    )})`;
    const cuotasMsg = `Quiero inscribirme con Pago en 4 Cuotas (${symbol} ${formatNumber(
      prices[currency].cuotas
    )}/mes)`;

    if (contadoCta) {
      contadoCta.href = `https://wa.me/51922514532?text=${encodeURIComponent(
        contadoMsg
      )}`;
    }
    if (cuotasCta) {
      cuotasCta.href = `https://wa.me/51922514532?text=${encodeURIComponent(
        cuotasMsg
      )}`;
    }

    // Guardar preferencia en localStorage
    localStorage.setItem("selectedCurrency", currency);
    localStorage.setItem("selectedSymbol", symbol);

    // Track event
    trackEvent("Currency", "change", currency);
  }

  // Event listeners para botones
  countryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remover active de todos
      countryButtons.forEach((btn) => btn.classList.remove("active"));

      // Añadir active al clickeado
      button.classList.add("active");

      // Obtener datos
      const currency = button.getAttribute("data-currency");
      const symbol = button.getAttribute("data-symbol");

      // Actualizar precios
      updatePrices(currency, symbol);
    });
  });

  // Cargar preferencia guardada al iniciar
  const savedCurrency = localStorage.getItem("selectedCurrency");
  const savedSymbol = localStorage.getItem("selectedSymbol");

  if (savedCurrency && savedSymbol) {
    // Activar botón correspondiente
    countryButtons.forEach((btn) => {
      if (btn.getAttribute("data-currency") === savedCurrency) {
        btn.classList.remove("active");
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // Actualizar precios
    updatePrices(savedCurrency, savedSymbol);
  }
}

// ===========================
// DETECT USER LOCATION (OPTIONAL)
// ===========================
function detectUserCountry() {
  // Intentar detectar país por timezone
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // Si está en zona horaria de Perú, seleccionar automáticamente
  if (timezone.includes("Lima") || timezone.includes("America/Lima")) {
    console.log("🇵🇪 Usuario detectado en Perú");
    return "PEN";
  }

  // Opcional: usar API de geolocalización
  // fetch('https://ipapi.co/json/')
  //     .then(response => response.json())
  //     .then(data => {
  //         if (data.country_code === 'PE') {
  //             // Activar botón de Perú
  //         } else {
  //             // Activar botón Internacional
  //         }
  //     });

  return null;
}

// ===========================
// CONSOLE BRANDING
// ===========================
function consoleBranding() {
  const styles = [
    "color: #CC0000",
    "font-size: 20px",
    "font-weight: bold",
    "text-shadow: 2px 2px 4px rgba(0,0,0,0.3)",
  ].join(";");

  console.log("%c███████╗███████╗ █████╗  ██████╗ ███████╗██╗     ", styles);
  console.log("%c██╔════╝██╔════╝██╔══██╗██╔════╝ ██╔════╝██║     ", styles);
  console.log("%c█████╗  ███████╗███████║██║  ███╗█████╗  ██║     ", styles);
  console.log("%c██╔══╝  ╚════██║██╔══██║██║   ██║██╔══╝  ██║     ", styles);
  console.log("%c███████╗███████║██║  ██║╚██████╔╝███████╗███████╗", styles);
  console.log("%c╚══════╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚══════╝", styles);
  console.log(
    "%c\n🎓 Especialización en Gestión Estratégica de Logística",
    "color: #CC0000; font-size: 14px; font-weight: bold;"
  );
  console.log(
    "%c📞 WhatsApp: +51 922 514 532",
    "color: #25D366; font-size: 12px;"
  );
  console.log("%c🌐 https://esagel.edu.pe", "color: #666; font-size: 12px;");
}

// ===========================
// INITIALIZE ALL
// ===========================
document.addEventListener("DOMContentLoaded", () => {
  console.log(
    "%c🚀 ESAGEL Landing Page Initialized!",
    "color: #CC0000; font-size: 16px; font-weight: bold;"
  );

  // Initialize all functions
  initCountdown();
  initCounters();
  initModuleAccordion();
  initFAQ();
  initSmoothScroll();
  initStickyHeader();
  initScrollAnimations();
  updateSpotsLeft();
  simulateEnrollments();
  initFormValidation();
  initMobileMenu();
  initLazyLoading();
  trackScrollDepth();
  initFloatingLogos();
  initCompanyLogos();
  initPlanCards();
  addDynamicStyles();
  initCurrencyConverter();

  // Detectar país del usuario (opcional)
  detectUserCountry();

  // Console branding
  consoleBranding();

  // Update spots left every 5 minutes
  setInterval(updateSpotsLeft, 300000);

  console.log(
    "%c✅ All functions loaded successfully!",
    "color: #25D366; font-weight: bold;"
  );
  console.log("%c📱 WhatsApp: +51 922 514 532", "color: #666;");
});

// ===========================
// TRACK CTA CLICKS
// ===========================
document.addEventListener("click", (e) => {
  const target = e.target.closest("a, button");
  if (!target) return;

  // Track WhatsApp clicks
  if (target.href && target.href.includes("wa.me")) {
    trackEvent("CTA", "click", "WhatsApp");
  }

  // Track plan selection
  if (target.classList.contains("plan-cta-new")) {
    const planName = target
      .closest(".plan-card-new")
      .querySelector(".plan-name-new").textContent;
    trackEvent("Plan", "select", planName);
  }

  // Track module clicks
  if (target.classList.contains("module-header")) {
    const moduleName = target.querySelector(".module-title").textContent;
    trackEvent("Module", "expand", moduleName);
  }
});

// ===========================
// PREVENT CONSOLE TAMPERING
// ===========================
(function () {
  "use strict";

  // Deshabilitar click derecho (opcional)
  // document.addEventListener('contextmenu', e => e.preventDefault());

  // Deshabilitar teclas de desarrollador (opcional)
  // document.addEventListener('keydown', e => {
  //     if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
  //         e.preventDefault();
  //     }
  // });
})();

// ===========================
// SERVICE WORKER (PWA - Optional)
// ===========================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    // navigator.serviceWorker.register('/sw.js')
    //     .then(reg => console.log('Service Worker registered'))
    //     .catch(err => console.log('Service Worker registration failed'));
  });
}

// ===========================
// ERROR TRACKING
// ===========================
window.addEventListener("error", (e) => {
  console.error("Global error:", e.error);
  // Aquí puedes enviar errores a un servicio como Sentry
});

window.addEventListener("unhandledrejection", (e) => {
  console.error("Unhandled promise rejection:", e.reason);
});
