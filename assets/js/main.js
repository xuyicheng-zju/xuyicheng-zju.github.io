(function () {
  var root = document.documentElement;

  // Theme toggle
  var themeBtn = document.getElementById("theme-toggle");
  function syncThemeAria() {
    if (!themeBtn) return;
    var isDark = root.dataset.theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(isDark));
  }
  syncThemeAria();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var nextDark = root.dataset.theme !== "dark";
      if (nextDark) {
        root.dataset.theme = "dark";
      } else {
        delete root.dataset.theme;
      }
      try {
        localStorage.setItem("xyc-theme", nextDark ? "dark" : "light");
      } catch (e) {}
      syncThemeAria();
    });
  }

  // Publication category filters
  var filterBtns = document.querySelectorAll(".filter-btn");
  var pubCards = document.querySelectorAll(".paper-box");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.dataset.filter;
      filterBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      pubCards.forEach(function (card) {
        if (filter === "all") {
          card.classList.remove("is-hidden");
        } else {
          var tags = (card.dataset.tags || "").split(/\s+/);
          card.classList.toggle("is-hidden", tags.indexOf(filter) === -1);
        }
      });
    });
  });

  // Figure lightbox preview
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = document.getElementById("lightbox-close");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".paper-box-image[data-lightbox]").forEach(function (box) {
    box.addEventListener("click", function () {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = box.dataset.lightbox;
      lightboxImg.alt = box.dataset.caption || "";
      if (lightboxCaption) lightboxCaption.textContent = box.dataset.caption || "";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
