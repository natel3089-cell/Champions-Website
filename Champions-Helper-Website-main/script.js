// Tabs: one section visible at a time, chosen by the URL hash (so links and Back work).
// No cookies, no localStorage, no analytics: this script stores nothing on your device.
(function () {
  var pages = Array.prototype.slice.call(document.querySelectorAll("section.page"));
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));
  var ids = pages.map(function (p) { return p.id.replace("page-", ""); });
  var siteName = "Champions Team Planner";

  function show(id, moveFocus) {
    if (ids.indexOf(id) < 0) id = ids[0];
    var current = null;
    pages.forEach(function (p) {
      var on = p.id === "page-" + id;
      p.classList.toggle("active", on);
      if (on) current = p;
    });
    tabs.forEach(function (t) {
      if (t.dataset.tab === id) t.setAttribute("aria-current", "page");
      else t.removeAttribute("aria-current");
    });
    var h1 = current && current.querySelector("h1");
    if (h1) document.title = (id === ids[0] ? siteName + ": a free, unofficial fan-made team planner" : h1.textContent + " · " + siteName);
    // the browser jumps to the #anchor after this runs; go back to the top
    window.scrollTo(0, 0);
    setTimeout(function () { window.scrollTo(0, 0); }, 0);
    // after a tab change, move keyboard and screen-reader focus to the new page's heading
    if (moveFocus && h1) {
      h1.setAttribute("tabindex", "-1");
      h1.focus({ preventScroll: true });
    }
  }

  // "#main" (the skip link) is not a tab: leave the open tab alone and let the browser move focus
  function isOtherAnchor(h) { return h && ids.indexOf(h) < 0 && !!document.getElementById(h); }

  if (pages.length) {
    window.addEventListener("hashchange", function () {
      var h = location.hash.slice(1);
      if (!isOtherAnchor(h)) show(h, true);
    });
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    show(isOtherAnchor(location.hash.slice(1)) ? "" : location.hash.slice(1), false);
    window.addEventListener("load", function () { window.scrollTo(0, 0); });
  }

  // Screenshots: each one gets a real button, so it opens full size by mouse, Enter or Space.
  var box = document.getElementById("lightbox");
  if (!box) return;
  var big = box.querySelector("img");
  var closeBtn = box.querySelector(".lightbox-close");
  var opener = null;

  function open(img, btn) {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    opener = btn;
    box.hidden = false;
    document.body.classList.add("no-scroll");
    closeBtn.focus();
  }
  function close() {
    if (box.hidden) return;
    box.hidden = true;
    big.removeAttribute("src");
    document.body.classList.remove("no-scroll");
    if (opener) opener.focus();
  }

  document.querySelectorAll("figure.shot img, .hero img").forEach(function (img) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "zoom";
    btn.setAttribute("aria-label", "View full size: " + img.alt);
    img.parentNode.insertBefore(btn, img);
    btn.appendChild(img);
    btn.addEventListener("click", function () { open(img, btn); });
  });

  closeBtn.addEventListener("click", close);
  box.addEventListener("click", function (e) { if (e.target === box || e.target === big) close(); });
  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    // the close button is the only control in the dialog, so Tab stays on it
    else if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); }
  });
})();
