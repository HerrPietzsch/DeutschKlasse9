(() => {
  const button = document.querySelector("[data-menu-toggle]");
  const nav = document.getElementById("siteNav");
  if (!button || !nav) return;
  button.addEventListener("click", () => {
    const open = nav.hidden;
    nav.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  });
})();