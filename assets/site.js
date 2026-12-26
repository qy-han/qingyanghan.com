const menu = document.querySelector("nav button");
const topLink = document.querySelector(".top");

function setMenu(isOpen) {
  menu.setAttribute("aria-expanded", String(isOpen));
  menu.setAttribute("aria-label", isOpen ? "Close menu" : "Menu");
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest("nav")) setMenu(false);
});
document.querySelector("nav").addEventListener("focusout", event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
function updateTopLink() {
  topLink.classList.toggle("visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateTopLink, { passive: true });
updateTopLink();
