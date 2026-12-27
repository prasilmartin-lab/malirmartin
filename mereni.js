(function () {
  var ID = "G-X1H40JNF0C", KLIC = "souhlas-mereni", nacteno = false;
  function cti() { try { return localStorage.getItem(KLIC); } catch (e) { return null; } }
  function uloz(v) { try { localStorage.setItem(KLIC, v); } catch (e) {} }
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }

  function spust() {
    if (nacteno) return;
    nacteno = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
    gtag("consent", "default", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "denied" });
    gtag("js", new Date());
    gtag("config", ID);
  }

  function smazCookies() {
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (n.indexOf("_ga") !== 0 && n.indexOf("_gcl") !== 0) return;
      ["", ";domain=.malirmartin.cz", ";domain=" + location.hostname].forEach(function (d) {
        document.cookie = n + "=;max-age=0;path=/" + d;
      });
    });
  }

  function lista() {
    if (document.getElementById("cookie-lista")) return;
    var d = document.createElement("div");
    d.id = "cookie-lista";
    d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9999;background:#fff;color:#222;border:1px solid #999;border-radius:8px;box-shadow:0 2px 12px rgba(0,0,0,.3);padding:12px;font:15px/1.4 sans-serif;text-align:center";
    d.innerHTML = "<p style='margin:0 0 8px'>Se souhlasem použiji cookies Google Analytics k měření návštěvnosti a reklamy.</p>";
    [["Povolit", "ano"], ["Odmítnout", "ne"]].forEach(function (volba) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = volba[0];
      b.style.cssText = "margin:0 6px;padding:8px 18px;border:1px solid #333;border-radius:6px;background:#fff;color:#222;font:inherit;cursor:pointer";
      b.onclick = function () {
        uloz(volba[1]);
        d.remove();
        if (volba[1] === "ano") spust();
        else { smazCookies(); if (nacteno) location.reload(); }
      };
      d.appendChild(b);
    });
    document.body.appendChild(d);
  }

  window.nastaveniCookies = function () {
    var g = document.getElementById("gdpr");
    if (g && g.open) g.close();
    lista();
  };

  function udalost(nazev) { if (nacteno && cti() === "ano") gtag("event", nazev); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href");
    if (h.indexOf("tel:") === 0) udalost("klik_telefon");
    if (h.indexOf("mailto:") === 0) udalost("klik_email");
  });
  document.addEventListener("submit", function (e) {
    if (e.target.id === "f") udalost("poptavka_formular");
  }, true);

  if (cti() === "ano") spust();
  else if (cti() !== "ne") lista();
})();
