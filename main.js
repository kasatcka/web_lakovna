(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       BURGER MENU
    ========================== */

    const burger = document.querySelector(".burger");
    const navMenu =
      document.getElementById("navMenu") ||
      document.querySelector(".nav__links");
    const body = document.body;

    if (burger && navMenu) {

      const navLinks = navMenu.querySelectorAll("a");

      const openMenu = () => {
        navMenu.classList.add("open");
        burger.classList.add("active");
        body.classList.add("menu-open");
        burger.setAttribute("aria-expanded", "true");
      };

      const closeMenu = () => {
        navMenu.classList.remove("open");
        burger.classList.remove("active");
        body.classList.remove("menu-open");
        burger.setAttribute("aria-expanded", "false");
      };

      const toggleMenu = () => {
        navMenu.classList.contains("open")
          ? closeMenu()
          : openMenu();
      };

      burger.addEventListener("click", toggleMenu);

      // Close on link click
      navLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
      });

      // Close on outside click
      document.addEventListener("click", (e) => {
        if (
          navMenu.classList.contains("open") &&
          !navMenu.contains(e.target) &&
          !burger.contains(e.target)
        ) {
          closeMenu();
        }
      });

      // Close on ESC
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          closeMenu();
        }
      });
    }

    /* =========================
       SCROLL TO TOP BUTTON
    ========================== */

    const scrollTopBtn = document.getElementById("scrollTopBtn");

    if (scrollTopBtn) {

      const toggleScrollButton = () => {
        if (window.scrollY > 400) {
          scrollTopBtn.classList.add("visible");
        } else {
          scrollTopBtn.classList.remove("visible");
        }
      };

      window.addEventListener("scroll", toggleScrollButton);

      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      });
    }

    /* =========================
       FIRST SCREEN SCROLL
    ========================== */

    const scrollDownBtn = document.querySelector(".scroll-down");
    const heroSection = document.querySelector(".hero");

    if (scrollDownBtn && heroSection) {
      scrollDownBtn.addEventListener("click", () => {
        window.scrollTo({
          top: heroSection.offsetHeight,
          behavior: "smooth"
        });
      });
    }

    /* =========================
       LANGUAGE DROPDOWN
    ========================== */

    const lang = document.querySelector(".lang");

    if (lang) {
      const langCurrent = lang.querySelector(".lang__current");

      langCurrent.addEventListener("click", () => {
        lang.classList.toggle("open");
      });

      // Close on outside click
      document.addEventListener("click", (e) => {
        if (!lang.contains(e.target)) {
          lang.classList.remove("open");
        }
      });
    }

  });
})();