/* Belgelerde istemci tarafı arama. Dizin (arama-dizini.js) ilk odakta yüklenir; ağ isteği yalnızca bu sitedendir. */
(function () {
  "use strict";
  var input = document.getElementById("doc-search");
  var box = document.getElementById("doc-search-results");
  if (!input || !box) return;
  var base = input.getAttribute("data-kok") || "";
  var loading = false, sel = -1;

  function fold(s) {
    return s.toLocaleLowerCase("tr-TR")
      .replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c")
      .replace(/[âà]/g, "a").replace(/[îì]/g, "i").replace(/[ûù]/g, "u");
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function load(cb) {
    if (window.PROCAD_ARAMA) return cb();
    if (loading) return;
    loading = true;
    var s = document.createElement("script");
    s.src = base + "assets/js/arama-dizini.js";
    s.onload = function () {
      (window.PROCAD_ARAMA || []).forEach(function (d) { d.ft = fold(d.t); d.fx = fold(d.x); });
      cb();
    };
    document.head.appendChild(s);
  }

  function snippet(text, terms) {
    var f = fold(text), pos = -1;
    for (var i = 0; i < terms.length; i++) { var p = f.indexOf(terms[i]); if (p >= 0 && (pos < 0 || p < pos)) pos = p; }
    var start = Math.max(0, pos - 60), end = Math.min(text.length, start + 180);
    var part = text.slice(start, end), fpart = f.slice(start, end), out = "", i2 = 0;
    // işaretle (katlanmış metinde bulunan yerleri özgün metinde vurgula; harf sayısı aynı)
    var marks = [];
    terms.forEach(function (t) { var p = 0; while ((p = fpart.indexOf(t, p)) >= 0) { marks.push([p, p + t.length]); p += t.length; } });
    marks.sort(function (a, b) { return a[0] - b[0]; });
    marks.forEach(function (m) { if (m[0] < i2) return; out += esc(part.slice(i2, m[0])) + "<mark>" + esc(part.slice(m[0], m[1])) + "</mark>"; i2 = m[1]; });
    out += esc(part.slice(i2));
    return (start > 0 ? "… " : "") + out + (end < text.length ? " …" : "");
  }

  function run() {
    var q = fold(input.value.trim());
    sel = -1;
    if (q.length < 2) { box.classList.remove("open"); box.innerHTML = ""; return; }
    var terms = q.split(/\s+/).filter(Boolean);
    var res = [];
    (window.PROCAD_ARAMA || []).forEach(function (d) {
      var score = 0;
      for (var i = 0; i < terms.length; i++) {
        var inT = d.ft.indexOf(terms[i]) >= 0, inX = d.fx.indexOf(terms[i]) >= 0;
        if (!inT && !inX) return;
        score += inT ? 10 : 1;
      }
      if (d.ft.indexOf(q) >= 0) score += 20;
      else if (d.fx.indexOf(q) >= 0) score += 5 + Math.min(5, d.fx.split(q).length - 1);
      res.push([score, d]);
    });
    res.sort(function (a, b) { return b[0] - a[0]; });
    res = res.slice(0, 25);
    if (!res.length) { box.innerHTML = '<div class="empty">Sonuç yok.</div>'; box.classList.add("open"); return; }
    box.innerHTML = res.map(function (r) {
      var d = r[1];
      return '<a href="' + base + d.u + '"><div class="r-s">' + esc(d.s) + '</div><div class="r-t">' + esc(d.t) + '</div><div class="r-x">' + snippet(d.x, terms) + "</div></a>";
    }).join("");
    box.classList.add("open");
  }

  input.addEventListener("focus", function () { load(function () { if (input.value) run(); }); });
  input.addEventListener("input", function () { load(run); });
  input.addEventListener("keydown", function (e) {
    var links = box.querySelectorAll("a");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!links.length) return;
      e.preventDefault();
      sel = e.key === "ArrowDown" ? Math.min(links.length - 1, sel + 1) : Math.max(0, sel - 1);
      links.forEach(function (a, i) { a.classList.toggle("sel", i === sel); });
      links[sel].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      if (links.length) { e.preventDefault(); (links[sel >= 0 ? sel : 0]).click(); }
    } else if (e.key === "Escape") {
      box.classList.remove("open"); input.value = "";
    }
  });
  document.addEventListener("click", function (e) { if (!box.contains(e.target) && e.target !== input) box.classList.remove("open"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== input && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName)) { e.preventDefault(); input.focus(); }
  });
})();
