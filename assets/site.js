// Email links are put together in the browser so the address is not sitting in the HTML for scrapers.
(function () {
  var address = ["hello", "talhuss.com"].join("@");
  document.querySelectorAll("[data-email]").forEach(function (link) {
    link.setAttribute("href", "mailto:" + address);
    if (link.hasAttribute("data-show")) link.textContent = address;
  });
})();

// Highlight the chapter you are reading in the left menu.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  if (!links.length || !("IntersectionObserver" in window)) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
      var active = byId[entry.target.id];
      if (active) { active.classList.add("is-active"); active.setAttribute("aria-current", "true"); }
    });
  }, { rootMargin: "-35% 0px -60% 0px" });
  document.querySelectorAll(".chapter[id]").forEach(function (s) { observer.observe(s); });
})();

// Soft light that follows the cursor.
(function () {
  var light = document.querySelector(".spotlight");
  if (!light || window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
  window.addEventListener("pointermove", function (e) {
    light.style.setProperty("--x", e.clientX + "px");
    light.style.setProperty("--y", e.clientY + "px");
  }, { passive: true });
})();
