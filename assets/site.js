// Shared header, footer and framework name for every page.
(function () {
  var S = window.SITE;
  var pages = [
    ["index.html", "Manifesto"],
    ["principles.html", "Map"],
    ["agile.html", "vs Agile"],
    ["how-it-works.html", "Playbook"],
    ["flows.html", "Flows"],
    ["roles.html", "Roles"],
    ["cases.html", "Cases"],
    ["landscape.html", "Landscape"]
  ];
  var current = location.pathname.split("/").pop() || "index.html";

  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<div class="wrap">' +
    '<a class="brand" href="index.html">' + S.name + '<small>' + S.nameNote + '</small></a>' +
    '<button class="menu-btn" aria-label="Menu">Menu</button>' +
    '<nav class="nav">' +
    pages.map(function (p) {
      return '<a href="' + p[0] + '"' + (p[0] === current ? ' class="active"' : "") + ">" + p[1] + "</a>";
    }).join("") +
    "</nav></div>";
  document.body.prepend(header);
  header.querySelector(".menu-btn").addEventListener("click", function () {
    header.querySelector(".nav").classList.toggle("open");
  });

  var footer = document.createElement("footer");
  footer.innerHTML = '<div class="wrap"><span>' + S.name + " · " + S.tagline + "</span><span>" + S.version + "</span></div>";
  document.body.append(footer);

  // Replace every [data-name] with the framework name.
  document.querySelectorAll("[data-name]").forEach(function (el) { el.textContent = S.name; });
  document.title = document.title.replace("{name}", S.name);
})();

// Helpers used by several pages.
window.byId = function (id) { return window.PRINCIPLES.find(function (p) { return p.id === id; }); };
window.chip = function (id) {
  var p = window.byId(id);
  return '<a class="pchip" style="--c:' + window.THEMES[p.theme].color + '" href="principles.html#p' + id + '">' + id + ". " + p.short + "</a>";
};
