const map = document.querySelector(".map");
const frame = map.querySelector("iframe");
map.addEventListener("toggle", () => {
  if (map.open && !frame.hasAttribute("src")) frame.src = frame.dataset.src;
});
