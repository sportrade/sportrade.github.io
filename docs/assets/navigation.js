const narrow = matchMedia("(max-width: 46rem)");
const categoryIds = ["papers", "presentations", "media"];

function setMenu(open) {
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", String(open));
  document.querySelector("#primary-nav").hidden = narrow.matches && !open;
}

function adaptNavigation() {
  const emailButton = document.querySelector(".email-reveal");
  if (emailButton) emailButton.hidden = false;
  document.querySelector(".menu-toggle").hidden = !narrow.matches;
  setMenu(false);
}

function updateSection() {
  if (location.hash === "#publications") {
    location.replace("#outputs");
    return;
  }
  const inOutputs = categoryIds.includes(location.hash.slice(1));
  for (const link of document.querySelectorAll("nav a[href]")) {
    if (link.hash === location.hash || (inOutputs && link.hash === "#outputs")) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
  const language = document.querySelector(".language");
  language.hash = location.hash;
}

document.addEventListener("click", event => {
  const toggle = event.target.closest(".menu-toggle");
  setMenu(!!toggle && toggle.getAttribute("aria-expanded") !== "true");
  const button = event.target.closest(".email-reveal");
  if (button) {
    const link = document.createElement("a");
    const address = button.dataset.user + "@" + button.dataset.host;
    link.href = "mailto:" + address;
    link.textContent = address;
    button.replaceWith(link);
    link.focus();
  }
});
document.addEventListener("keydown", event => {
  const toggle = document.querySelector(".menu-toggle");
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});
narrow.addEventListener("change", adaptNavigation);
window.addEventListener("hashchange", updateSection);
adaptNavigation();
updateSection();
