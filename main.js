// Footer year
document.addEventListener("DOMContentLoaded", function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Subtabs: buttons with data-tab, panels with matching id
  var tabsets = document.querySelectorAll(".subtabs");
  if (!tabsets.length) return;

  var buttons = document.querySelectorAll(".subtabs button[data-tab]");
  var panels = document.querySelectorAll(".subpanel");

  function activate(id, updateHash) {
    var found = false;
    panels.forEach(function (p) {
      var on = p.id === id;
      p.classList.toggle("active", on);
      if (on) found = true;
    });
    if (!found) return false;
    buttons.forEach(function (b) {
      var on = b.dataset.tab === id;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (updateHash) history.replaceState(null, "", "#" + id);
    return true;
  }

  buttons.forEach(function (b) {
    b.setAttribute("role", "tab");
    b.addEventListener("click", function () { activate(b.dataset.tab, true); });
  });

  // Keyboard arrows between subtabs
  tabsets.forEach(function (set) {
    set.setAttribute("role", "tablist");
    set.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var list = Array.prototype.slice.call(set.querySelectorAll("button[data-tab]"));
      var i = list.indexOf(document.activeElement);
      if (i < 0) return;
      var next = list[(i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
      next.focus();
      activate(next.dataset.tab, true);
    });
  });

  // Initial tab: URL hash, else the first one
  var initial = location.hash.replace("#", "");
  if (!activate(initial, false)) activate(buttons[0].dataset.tab, false);

  window.addEventListener("hashchange", function () {
    activate(location.hash.replace("#", ""), false);
  });
});
