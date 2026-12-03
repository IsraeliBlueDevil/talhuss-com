// Build the email link in the browser so the address is not sitting in the HTML for scrapers.
document.querySelectorAll("[data-email]").forEach(function (link) {
  var address = ["huss.tal", "gmail.com"].join("@");
  link.setAttribute("href", "mailto:" + address);
});
