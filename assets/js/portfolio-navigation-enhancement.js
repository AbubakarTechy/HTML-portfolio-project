document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname;
  document.querySelectorAll("nav a, footer a").forEach((link) => {
    const target = new URL(link.href, window.location.href);
    if (target.pathname === currentPath) link.setAttribute("aria-current", "page");
  });
});