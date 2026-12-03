// Under 1 Billing home page: scroll reveal, mobile menu and reduced-motion handling.
(function () {
  var root = document.getElementById("top");
  if (!root) return;

  // Mobile menu
  var btn = root.querySelector(".u1-menu-btn");
  var panel = document.getElementById("u1-panel");
  if (btn && panel) {
    var iconOpen = '<path d="M4 7h16M4 12h16M4 17h16"></path>';
    var iconClose = '<path d="M6 6l12 12M18 6L6 18"></path>';
    var setOpen = function (open) {
      panel.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      var svg = btn.querySelector("svg");
      if (svg) svg.innerHTML = open ? iconClose : iconOpen;
    };
    btn.addEventListener("click", function () {
      setOpen(!panel.classList.contains("open"));
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
  }

  // Reduced motion: show everything, keep clips paused on the still photo
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    root.querySelectorAll("video").forEach(function (v) { v.pause(); });
    return;
  }

  // Scroll reveal
  var REVEAL =
    ".u1-bar, .u1-hero h1, .u1-sub, .u1-lead, .u1-actions, .u1-photo, .u1-script, .u1-h2, .u1-p, .u1-stat, .u1-roles, .u1-tile, .u1-photo2, .u1-close, .u1-card, .u1-checks li, .u1-chips li, .u1-form-card, .u1-foot > div, .u1-copy";
  root.classList.add("u1-js");
  var items = Array.prototype.slice.call(root.querySelectorAll(REVEAL));
  items.forEach(function (n) {
    var sibs = n.parentElement
      ? Array.prototype.filter.call(n.parentElement.children, function (c) { return c.matches(REVEAL); })
      : [];
    var i = Math.max(0, sibs.indexOf(n));
    n.style.setProperty("--d", Math.min(i, 5) * 0.09 + "s");
    n.classList.add("u1-rv");
  });
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (n) { n.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  items.forEach(function (n) { io.observe(n); });
})();
