(function () {
  const root = document.documentElement;
  root.classList.add("js-animate");
  const storageKey = "wifipcremote-theme";
  const media = window.matchMedia("(prefers-color-scheme: light)");

  function applyTheme(theme) {
    const resolved = theme === "system" ? (media.matches ? "light" : "dark") : theme;
    root.setAttribute("data-theme", resolved);
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.setAttribute("aria-label", resolved === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode");
      btn.textContent = resolved === "dark" ? "☀" : "🌙";
    }
  }

  const saved = localStorage.getItem(storageKey) || "system";
  applyTheme(saved);

  media.addEventListener("change", () => {
    if ((localStorage.getItem(storageKey) || "system") === "system") {
      applyTheme("system");
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
        const next = current === "dark" ? "light" : "dark";
        localStorage.setItem(storageKey, next);
        applyTheme(next);
      });
    }

    const copyBtn = document.getElementById("copyChecksumBtn");
    const checksumEl = document.getElementById("hostChecksum");
    if (copyBtn && checksumEl) {
      copyBtn.addEventListener("click", async () => {
        const text = checksumEl.textContent.trim();
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = "Copied";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1800);
        } catch {
          copyBtn.textContent = "Copy manually";
        }
      });
    }

    // Top scroll progress bar & navbar shadow
    const progressEl = document.getElementById("scrollProgress");
    const navbar = document.querySelector(".navbar");
    function updateScrollUI() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl) {
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressEl.style.width = pct.toFixed(2) + "%";
      }
      if (navbar) {
        navbar.classList.toggle("is-scrolled", scrollTop > 12);
      }
    }
    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    // Smooth IntersectionObserver scroll reveals with stagger
    const revealTargets = document.querySelectorAll(
      ".section-header, .features-grid .card, .screenshots-grid .shot-card, .download-box, .steps-list .step-item, .security-grid .card, .notice-box, .legal-card"
    );

    if ("IntersectionObserver" in window && revealTargets.length > 0) {
      revealTargets.forEach((el) => {
        el.classList.add("reveal");
        const parent = el.parentElement;
        if (parent && (parent.classList.contains("features-grid") || parent.classList.contains("screenshots-grid") || parent.classList.contains("security-grid") || parent.classList.contains("steps-list"))) {
          const idx = Array.prototype.indexOf.call(parent.children, el);
          el.style.transitionDelay = Math.min(idx * 65, 390) + "ms";
        }
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
      );

      revealTargets.forEach((el) => observer.observe(el));
    }
  });
})();
