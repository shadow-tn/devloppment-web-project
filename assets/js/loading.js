(function () {
  var loader = document.querySelector(".preloader");
  if (!loader) return;

  var SHOW_ONCE_PER_VISIT = false; // true = only the first page of a visit shows it
  var MIN_TIME = 2000;             // show for at least 2s so the animation is seen
  var MAX_TIME = 6000;             // never block the site longer than this

  if (SHOW_ONCE_PER_VISIT) {
    try {
      if (sessionStorage.getItem("loaderShown")) { loader.remove(); return; }
      sessionStorage.setItem("loaderShown", "1");
    } catch (e) { /* storage blocked: just show the loader */ }
  }

  var start = Date.now();
  var done = false;

  document.body.classList.add("is-loading");   // stops scrolling underneath

  function hide() {
    if (done) return;
    done = true;
    var wait = Math.max(0, MIN_TIME - (Date.now() - start));
    setTimeout(function () {
      loader.classList.add("hidden");            // fades out (see CSS)
      document.body.classList.remove("is-loading");
      setTimeout(function () { loader.remove(); }, 700);
    }, wait);
  }

  if (document.readyState === "complete") hide();
  else window.addEventListener("load", hide);   // waits for images/hero too

  setTimeout(hide, MAX_TIME);                    // safety net
})();