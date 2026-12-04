/* ProCAD web sitesi — ortak davranışlar (tema, menü, ayarlar, ışık kutusu, kopyalama). İzleme yoktur. */
(function () {
  "use strict";
  var root = document.documentElement;
  var cfg = window.PROCAD_CONFIG || { indirme: {}, iletisim: {} };

  /* ---- Tema ---- */
  function currentTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.querySelectorAll(".theme-toggle").forEach(function (b) {
    function label() { b.setAttribute("aria-label", currentTheme() === "dark" ? "Açık temaya geç" : "Koyu temaya geç"); }
    label();
    b.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("procad-tema", next); } catch (e) { /* depolama kapalı olabilir */ }
      label();
    });
  });

  /* ---- Mobil menü ---- */
  var menuBtn = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.focus(); }
    });
  }

  /* ---- Sürüm ---- */
  document.querySelectorAll("[data-surum]").forEach(function (el) { if (cfg.surum) el.textContent = cfg.surum; });

  /* ---- İndirme bağlantıları (config.js) ---- */
  document.querySelectorAll("a[data-indir]").forEach(function (a) {
    var url = (cfg.indirme || {})[a.getAttribute("data-indir")];
    if (url && url !== "#") {
      a.href = url;
      a.removeAttribute("aria-disabled");
    } else {
      a.href = "#";
      a.setAttribute("aria-disabled", "true");
      var t = a.querySelector(".lbl");
      if (t) t.textContent = "Bağlantı yakında";
      a.addEventListener("click", function (e) { e.preventDefault(); });
      a.title = "İndirme adresi henüz eklenmedi (assets/js/config.js)";
    }
  });

  /* ---- İletişim bilgileri (config.js) ---- */
  var c = cfg.iletisim || {};
  document.querySelectorAll("[data-iletisim]").forEach(function (el) {
    var k = el.getAttribute("data-iletisim");
    var v = (c[k] || "").trim();
    var label = el.previousElementSibling;
    if (el.matches(".contact-list > dd") && label && label.matches("dt")) {
      label.hidden = !v;
      el.hidden = !v;
    }
    el.textContent = "";
    if (!v) {
      var s = document.createElement("span");
      s.className = "placeholder";
      s.textContent = "Henüz eklenmedi";
      el.appendChild(s);
      return;
    }
    var a;
    if (k === "eposta") { a = document.createElement("a"); a.href = "mailto:" + v; a.textContent = v; }
    else if (k === "telefon") { a = document.createElement("a"); a.href = "tel:" + v.replace(/[^\d+]/g, ""); a.textContent = v; }
    else if (k === "whatsapp") { a = document.createElement("a"); a.href = "https://wa.me/" + v.replace(/\D/g, ""); a.rel = "noopener"; a.textContent = "+" + v.replace(/\D/g, ""); }
    if (a) el.appendChild(a); else el.textContent = v;
  });
  document.querySelectorAll("[data-iletisim-varsa]").forEach(function (el) {
    var any = ["eposta", "telefon", "whatsapp"].some(function (k) { return (c[k] || "").trim(); });
    el.hidden = !any;
  });
  document.querySelectorAll("[data-iletisim-yoksa]").forEach(function (el) {
    var any = ["eposta", "telefon", "whatsapp"].some(function (k) { return (c[k] || "").trim(); });
    el.hidden = any;
  });

  /* ---- Kopyala düğmeleri ---- */
  document.querySelectorAll("[data-kopyala]").forEach(function (b) {
    b.addEventListener("click", function () {
      var src = document.getElementById(b.getAttribute("data-kopyala"));
      if (!src) return;
      var text = src.textContent.trim();
      var done = function () { var o = b.textContent; b.textContent = "Kopyalandı"; setTimeout(function () { b.textContent = o; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
      else { var r = document.createRange(); r.selectNodeContents(src); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand("copy"); done(); } catch (e) {} }
    });
  });

  /* ---- Işık kutusu ---- */
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (items.length && typeof HTMLDialogElement === "function") {
    var dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Ekran görüntüsü");
    dlg.innerHTML =
      '<div class="lb-inner">' +
      '<img alt="">' +
      '<p class="lb-cap"></p>' +
      '<button class="lb-btn lb-close" type="button" aria-label="Kapat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<button class="lb-btn lb-prev" type="button" aria-label="Önceki"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>' +
      '<button class="lb-btn lb-next" type="button" aria-label="Sonraki"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>' +
      "</div>";
    document.body.appendChild(dlg);
    var img = dlg.querySelector("img"), cap = dlg.querySelector(".lb-cap"), idx = 0, opener = null;
    function show(i) {
      idx = (i + items.length) % items.length;
      var it = items[idx];
      img.src = it.getAttribute("data-lightbox");
      img.alt = it.getAttribute("data-alt") || "";
      cap.textContent = it.getAttribute("data-caption") || "";
    }
    items.forEach(function (it, i) {
      it.addEventListener("click", function () { opener = it; show(i); dlg.showModal(); dlg.querySelector(".lb-close").focus(); });
    });
    dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
    dlg.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
    dlg.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.classList.contains("lb-inner")) dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(idx - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); show(idx + 1); }
    });
    dlg.addEventListener("close", function () { if (opener) opener.focus(); });
  }

  /* ---- Belgeler: dar ekranda içindekiler kapalı başlasın ---- */
  var tocDetails = document.querySelector(".docs-side details.toc");
  if (tocDetails && window.matchMedia && window.matchMedia("(max-width: 960px)").matches) tocDetails.open = false;

  /* ---- Belgeler: sayfa içi başlığı izle ---- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".docs-side nav ul ul a"));
  if (tocLinks.length && "IntersectionObserver" in window) {
    var map = {};
    tocLinks.forEach(function (a) { var id = decodeURIComponent((a.getAttribute("href") || "").split("#")[1] || ""); if (id) map[id] = a; });
    var heads = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          tocLinks.forEach(function (a) { a.classList.remove("active"); });
          var a = map[en.target.id]; if (a) a.classList.add("active");
        }
      });
    }, { rootMargin: "-80px 0px -70% 0px" });
    heads.forEach(function (h) { obs.observe(h); });
  }
})();
