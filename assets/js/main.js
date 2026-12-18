/* ==========================================================================
   Oltrix - oltrix.tech
   Small, dependency-free interactions.
   ========================================================================== */

(function () {
  "use strict";

  var doc = document;
  var header = doc.getElementById("siteHeader");
  var navToggle = doc.getElementById("navToggle");
  var mobileNav = doc.getElementById("mobileNav");
  var toTop = doc.getElementById("toTop");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Current year ---------- */
  var year = String(new Date().getFullYear());
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = year;
  });

  /* ---------- Header state + back-to-top visibility ---------- */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (toTop) toTop.classList.toggle("is-visible", y > 640);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  function setMenu(open) {
    if (!header || !navToggle) return;
    header.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("nav-open"));
    });
  }

  if (mobileNav) {
    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
  }

  doc.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });

  doc.addEventListener("click", function (event) {
    if (!header || !header.classList.contains("nav-open")) return;
    if (!header.contains(event.target)) setMenu(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) setMenu(false);
  });

  /* ---------- Back to top ---------- */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = doc.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Active nav link ---------- */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".nav-link"));
  var sections = navLinks
    .map(function (link) {
      var href = link.getAttribute("href");
      return href && href.charAt(0) === "#" ? doc.querySelector(href) : null;
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var setActive = function (id) {
      navLinks.forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
      });
    };

    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------- Contact form ----------
     Static site: on submit we open the visitor's email app with the message
     pre-filled and addressed to contactus@oltrix.tech.
     To switch to a real form backend later (e.g. Formspree), replace this handler. */
  var form = doc.getElementById("contactForm");
  var note = doc.getElementById("formNote");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var type = String(data.get("type") || "").trim();
      var message = String(data.get("message") || "").trim();

      var subject = "[Project enquiry] " + type + " - " + name;
      var body = [
        "Hi Oltrix,",
        "",
        message,
        "",
        "-",
        "Name: " + name,
        "Email: " + email,
        "Service: " + type
      ].join("\r\n");

      var mailto =
        "mailto:contactus@oltrix.tech?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      if (note) {
        note.classList.add("is-active");
        note.textContent =
          "Opening your email app… If nothing happens, write to contactus@oltrix.tech.";
      }

      window.location.href = mailto;
    });
  }
})();
