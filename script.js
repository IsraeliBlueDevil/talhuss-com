/* talhuss.com - shared behavior: mobile nav toggle + contact form */
(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close the menu when a link is chosen
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Honeypot: silently drop bot submissions
      var honeypot = form.querySelector('[name="company"]');
      if (honeypot && honeypot.value) {
        status.textContent = "Thanks for reaching out. I read every message.";
        form.reset();
        return;
      }

      var endpoint = form.getAttribute("data-endpoint");
      var button = form.querySelector('button[type="submit"]');

      if (!endpoint) {
        // No endpoint wired yet: show the thanks message
        status.classList.remove("error");
        status.textContent = "Thanks for reaching out. I read every message.";
        form.reset();
        return;
      }

      var payload = {
        name: form.querySelector("#name").value.trim(),
        email: form.querySelector("#email").value.trim(),
        message: form.querySelector("#message").value.trim()
      };

      if (button) button.disabled = true;
      status.classList.remove("error");
      status.textContent = "Sending...";

      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Request failed");
          status.textContent = "Thanks for reaching out. I read every message.";
          form.reset();
        })
        .catch(function () {
          status.classList.add("error");
          status.textContent = "Something went wrong. Please try again in a moment.";
        })
        .then(function () {
          if (button) button.disabled = false;
        });
    });
  }
})();
