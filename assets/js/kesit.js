/* Ana sayfadaki canlı enkesit: kırmızı kot değişince proje çizgisi ve kazı alanı yeniden hesaplanır. Örnek kesittir. */
(function () {
  "use strict";
  // Siyah arazi (eksene uzaklık, kot) ve tip kesit: taban genişliği, şev (yatay / düşey).
  var ARAZI = [[-20, 104.62], [-15.5, 104.18], [-11, 103.7], [-7.2, 103.35], [-4.1, 101.9], [-1.6, 101.22], [0.9, 101.05], [3.4, 101.6], [6.3, 103.1], [10.2, 103.52], [15, 103.88], [20, 104.4]];
  var TABAN = 5, SEV = 1.5;

  function siyah(x) {
    for (var i = 1; i < ARAZI.length; i++) {
      var a = ARAZI[i - 1], b = ARAZI[i];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return ARAZI[ARAZI.length - 1][1];
  }
  function proje(x, z) { return z + Math.max(0, Math.abs(x) - TABAN / 2) / SEV; }

  // Şevin araziye çıktığı uzaklık (yarılama) ve iki çizgi arasındaki alan.
  function hesap(z) {
    function uc(yon) {
      var a = TABAN / 2, b = 20;
      for (var i = 0; i < 50; i++) { var m = (a + b) / 2; if (siyah(yon * m) > proje(m, z)) a = m; else b = m; }
      return yon * a;
    }
    var sol = uc(-1), sag = uc(1), x = [sol, -TABAN / 2, TABAN / 2, sag];
    ARAZI.forEach(function (p) { if (p[0] > sol && p[0] < sag) x.push(p[0]); });
    x.sort(function (p, q) { return p - q; });
    var alan = 0;
    for (var i = 1; i < x.length; i++) alan += (x[i] - x[i - 1]) * (siyah(x[i]) - proje(x[i], z) + siyah(x[i - 1]) - proje(x[i - 1], z)) / 2;
    return { sol: sol, sag: sag, x: x, alan: alan };
  }

  function n(v, h) { return v.toFixed(h).replace(".", ","); }

  function ciz(z, w) {
    var h = hesap(z), dar = w < 480, solPay = dar ? 14 : 96, sagPay = 14, cizim = dar ? 210 : 270, satir = 28;
    var olcek = (w - solPay - sagPay) / 40, ust = 105.2, dz = (cizim - 24) / (ust - 98.6);
    function X(x) { return (solPay + (x + 20) * olcek).toFixed(1); }
    function Y(k) { return (18 + (ust - k) * dz).toFixed(1); }
    function yol(d) { return d.map(function (p, i) { return (i ? "L" : "M") + X(p[0]) + " " + Y(p[1]); }).join(""); }
    var alt = h.x.slice().reverse().map(function (x) { return [x, proje(x, z)]; });
    var s = '<path class="kazi" d="' + yol(h.x.map(function (x) { return [x, siyah(x)]; }).concat(alt)) + 'Z"/>';
    s += '<path class="eksen" d="M' + X(0) + " 14V" + cizim + '"/>';
    s += '<path class="siyah" d="' + yol(ARAZI) + '"/>';
    s += '<path class="kirmizi" d="' + yol([[h.sol, proje(h.sol, z)], [-TABAN / 2, z], [TABAN / 2, z], [h.sag, proje(h.sag, z)]]) + '"/>';
    s += '<text x="' + X(-19.6) + '" y="' + (Y(104.6) - 10) + '">Siyah (arazi)</text>';
    s += '<text class="k" text-anchor="middle" x="' + X(0) + '" y="' + (+Y(z) + 19) + '">Kırmızı (proje)</text>';
    // Paftadaki bant: uzaklık, siyah kot, kırmızı kot.
    var yer = dar ? [-14, 0, 14] : [-15, -7.5, 0, 7.5, 15];
    var satirlar = [["Eksene uzaklık", "s", function (x) { return n(x, 2); }], ["Siyah kot", "", function (x) { return n(siyah(x), 2); }], ["Kırmızı kot", "k", function (x) { return x > h.sol && x < h.sag ? n(proje(x, z), 2) : ""; }]];
    var bant = dar ? 46 : satir;
    satirlar.forEach(function (r, i) {
      var y0 = cizim + i * bant;
      s += '<path class="ince" d="M0 ' + y0 + "H" + w + '"/>';
      s += '<text class="' + r[1] + '" x="' + (dar ? 14 : 12) + '" y="' + (y0 + 18) + '">' + (dar ? r[0] : r[0].replace("Eksene uzaklık", "Uzaklık")) + "</text>";
      yer.forEach(function (x) { s += '<text class="' + r[1] + '" text-anchor="middle" x="' + X(x) + '" y="' + (y0 + (dar ? 37 : 18)) + '">' + r[2](x) + "</text>"; });
    });
    return { icerik: s, w: w, h: cizim + 3 * bant, alan: h.alan };
  }

  if (typeof module !== "undefined") { module.exports = { ciz: ciz, hesap: hesap }; return; }

  var kutu = document.querySelector(".kesit");
  if (!kutu) return;
  var svg = kutu.querySelector("svg"), ayar = kutu.querySelector("input"), kot = kutu.querySelector("[data-kot]"), alan = kutu.querySelector("[data-alan]"), son = 0;
  function yenile() {
    var w = Math.max(270, Math.round(svg.getBoundingClientRect().width)), r = ciz(+ayar.value, w);
    son = w;
    svg.setAttribute("viewBox", "0 0 " + r.w + " " + r.h);
    svg.innerHTML = r.icerik;
    kot.textContent = n(+ayar.value, 2);
    alan.textContent = n(r.alan, 2) + " m²";
    ayar.setAttribute("aria-valuetext", n(+ayar.value, 2) + " metre, kazı alanı " + n(r.alan, 2) + " metrekare");
  }
  kutu.querySelector(".ayar").hidden = false;
  ayar.addEventListener("input", yenile);
  window.addEventListener("resize", function () { if (Math.abs(svg.getBoundingClientRect().width - son) > 1) yenile(); });
  yenile();
})();
