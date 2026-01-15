/*
 * Real Estate Website - Main JavaScript
 * Handles navigation, animations, and simple interaction logic.
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- Navigation Logic ---
  const navbar = document.querySelector(".navbar");
  const mobileToggle = document.querySelector(".mobile-toggle");
  const navLinks = document.querySelector(".nav-links");

  // Sticky Navbar
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mobile Menu Toggle
  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const icon = mobileToggle.querySelector("i");
      if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }

  // Close mobile menu when clicking a link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      if (mobileToggle) {
        const icon = mobileToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  });

  // --- Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    revealElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        element.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  // Trigger once on load
  revealOnScroll();

  // --- Simple Form Handler (Contact Page) ---
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // Simulate form submission
      const btn = contactForm.querySelector("button");
      const originalText = btn.innerText;

      btn.innerText = "Sending...";
      btn.disabled = true;

      setTimeout(() => {
        btn.innerText = "Message Sent!";
        btn.style.background = "#10B981"; // Success Green
        contactForm.reset();

        setTimeout(() => {
          btn.innerText = originalText;
          btn.style.background = ""; // Reset to CSS default
          btn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }

  // --- Property Filter Logic (Simulated) ---
  const filterSelects = document.querySelectorAll(".filter-select");
  if (filterSelects.length > 0) {
    filterSelects.forEach((select) => {
      select.addEventListener("change", () => {
        // In a real app, this would filter the grid.
        // For this demo, we can just add a visual effect to show interaction.
        const grid = document.querySelector(".property-grid");
        grid.style.opacity = "0.5";
        setTimeout(() => {
          grid.style.opacity = "1";
        }, 300);
      });
    });
  }
});
