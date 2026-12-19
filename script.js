const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".site-nav");
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

if (toggle && menu) {
  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Stäng meny" : "Öppna meny");
  }

  toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
  document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("focusin", event => {
    if (!event.target.closest(".site-header")) setOpen(false);
  });
  window.matchMedia("(max-width: 800px)").addEventListener("change", () => setOpen(false));
  toggle.classList.add("ready");
}

const showcase = document.querySelector(".showcase");
if (showcase) {
  // Local files have no server to resolve a directory to its index.
  if (location.protocol === "file:") {
    document.querySelectorAll('a[href^="demos/"][href$="/"]').forEach(link => {
      link.href += "index.html";
    });
  }
  const preview = showcase.querySelector(".showcase-preview a");
  const image = preview.querySelector("img");
  const entries = [...showcase.querySelectorAll(".choices a")];
  const buttons = entries.map((link, index) => {
    const name = link.querySelector("span").textContent;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = String(index + 1).padStart(2, "0");
    button.setAttribute("aria-label", "Förhandsvisa " + name);
    button.setAttribute("aria-pressed", String(index === 0));
    function select() {
      buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      preview.href = link.href;
      image.src = new URL("preview.webp", link.href).href;
      image.alt = "Öppna demo för " + name;
    }
    button.addEventListener("click", select);
    link.addEventListener("focus", select);
    link.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") select();
    });
    link.before(button);
    return button;
  });
}
