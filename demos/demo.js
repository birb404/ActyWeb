const gallery = [...document.querySelectorAll(".art, .gallery a")];

if (gallery.length && typeof HTMLDialogElement !== "undefined") {
  const box = document.createElement("dialog");
  box.setAttribute("aria-label", "Bildvisning");
  box.innerHTML = `
    <img alt="">
    <div>
      <button type="button" aria-label="Föregående bild"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
      <span aria-live="polite"></span>
      <button type="button" aria-label="Nästa bild"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
      <button type="button" aria-label="Stäng bildvisning"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg> Stäng</button>
    </div>`;
  document.body.append(box);
  gallery.forEach(link => link.setAttribute("aria-haspopup", "dialog"));
  const photo = box.querySelector("img");
  const [previous, next, close] = box.querySelectorAll("button");
  let current = 0;

  function show(index) {
    current = (index + gallery.length) % gallery.length;
    const source = gallery[current];
    photo.src = source.href;
    photo.alt = source.querySelector("img").alt;
    box.querySelector("span").textContent = `${current + 1} / ${gallery.length}`;
  }
  gallery.forEach((link, index) => link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
    box.showModal();
  }));
  previous.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  close.onclick = () => box.close();
  box.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") next.click();
    if (event.key === "ArrowLeft") previous.click();
  });
  box.addEventListener("click", event => {
    if (event.target === box) box.close();
  });
}
