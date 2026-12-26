const contents = document.querySelector(".contents");

if (contents) {
  contents.addEventListener("keydown", event => {
    if (event.key === "Escape" && contents.open) {
      contents.open = false;
      contents.querySelector("summary").focus();
    }
  });

  document.addEventListener("click", event => {
    if (!contents.contains(event.target) || event.target.closest("a")) contents.open = false;
  });

  contents.addEventListener("focusout", event => {
    if (event.relatedTarget && !contents.contains(event.relatedTarget)) contents.open = false;
  });
}

const toc = document.querySelector(".toc");
if (toc) {
  const compact = window.matchMedia("(max-width: 57rem), (max-height: 30rem)");
  toc.open = !compact.matches;
  toc.addEventListener("click", event => {
    if (compact.matches && event.target.closest("a")) toc.open = false;
  });
}
