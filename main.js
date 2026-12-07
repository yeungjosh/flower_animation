// Body starts with the `not-loaded` class, which keeps every CSS animation
// paused (see style.scss). Remove it one second after the page has loaded so
// the flowers start growing once the first frame has painted.
window.addEventListener("load", () => {
  setTimeout(() => {
    document.body.classList.remove("not-loaded");
  }, 1000);
});
