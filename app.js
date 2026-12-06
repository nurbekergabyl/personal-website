(function () {
  "use strict";
  var C = window.I18N;
  var PAGES = ["home", "education", "subjects", "about", "projects", "plans", "contact", "privacy"];
  var CODES = ["kk", "ru", "en"];
  var lang = "en";
  var main = document.getElementById("main");

  try {
    var saved = localStorage.getItem("lang");
    if (saved && C[saved]) { lang = saved; }
    else {
      var nav = (navigator.language || "").slice(0, 2);
      if (C[nav]) { lang = nav; }
    }
  } catch (e) { /* storage unavailable: keep default */ }

  function mk(tag, text, cls) {
    var e = document.createElement(tag);
    if (text != null) { e.textContent = text; }
    if (cls) { e.className = cls; }
    return e;
  }

  function block(b) {
    var n;
    if (b.t === "p") { return mk("p", b.x); }
    if (b.t === "h") { return mk("h3", b.x); }
    if (b.t === "ul") {
      n = mk("ul");
      b.i.forEach(function (i) { n.appendChild(mk("li", i)); });
      return n;
    }
    if (b.t === "dl") {
      n = mk("dl");
      b.i.forEach(function (r) { n.appendChild(mk("dt", r[0])); n.appendChild(mk("dd", r[1])); });
      return n;
    }
    if (b.t === "mail") {
      n = mk("div");
      var btn = mk("button", b.x, "btn");
      btn.type = "button";
      btn.addEventListener("click", function () {
        window.location.href = "mailto:" + ["nurbekergabyl08", "gmail.com"].join("@");
      });
      n.appendChild(mk("p", b.p));
      n.appendChild(btn);
      n.appendChild(mk("p", b.n, "note"));
      return n;
    }
    return mk("span");
  }

  function pageId() {
    var h = window.location.hash.slice(1);
    return PAGES.indexOf(h) > -1 ? h : "home";
  }

  var navEl = document.getElementById("nav");
  PAGES.forEach(function (id) {
    var a = mk("a"); a.href = "#" + id; a.dataset.id = id; navEl.appendChild(a);
  });

  var langsEl = document.getElementById("langs");
  CODES.forEach(function (code) {
    var b = mk("button", C[code].name);
    b.type = "button"; b.lang = code; b.dataset.code = code;
    b.addEventListener("click", function () {
      lang = code;
      try { localStorage.setItem("lang", code); } catch (e) { /* ignore */ }
      render(false);
    });
    langsEl.appendChild(b);
  });

  document.getElementById("skip").addEventListener("click", function (e) {
    e.preventDefault(); main.focus();
  });

  function render(moveFocus) {
    var L = C[lang], id = pageId(), pg = L.pages[id];
    document.documentElement.lang = lang;
    document.title = id === "home" ? L.title : L.nav[PAGES.indexOf(id)] + " — Yergabyl Nurbek";
    document.querySelector('meta[name="description"]').setAttribute("content", L.desc);
    document.getElementById("skip").textContent = L.skip;
    langsEl.setAttribute("aria-label", L.langs);
    Array.prototype.forEach.call(langsEl.children, function (b) {
      b.setAttribute("aria-pressed", b.dataset.code === lang ? "true" : "false");
    });
    Array.prototype.forEach.call(navEl.children, function (a) {
      a.textContent = L.nav[PAGES.indexOf(a.dataset.id)];
      if (a.dataset.id === id) { a.setAttribute("aria-current", "page"); } else { a.removeAttribute("aria-current"); }
    });
    main.textContent = "";
    var h1 = mk("h1", pg.h);
    if (id === "home") {
      var hero = mk("div", null, "hero");
      var img = document.createElement("img");
      img.src = "img/photo.jpg"; img.alt = L.photo; img.width = 220; img.height = 220; img.className = "portrait";
      var txt = mk("div");
      txt.appendChild(h1);
      pg.b.forEach(function (b) { txt.appendChild(block(b)); });
      var ctas = mk("p", null, "ctas");
      [["education", ""], ["plans", ""], ["contact", "alt"]].forEach(function (c) {
        var a = mk("a", L.nav[PAGES.indexOf(c[0])], "btn " + c[1]);
        a.href = "#" + c[0]; ctas.appendChild(a);
      });
      txt.appendChild(ctas);
      hero.appendChild(img); hero.appendChild(txt);
      main.appendChild(hero);
    } else {
      main.appendChild(h1);
      pg.b.forEach(function (b) { main.appendChild(block(b)); });
    }
    document.getElementById("foot").textContent = L.foot;
    if (moveFocus) { window.scrollTo(0, 0); main.focus(); }
  }

  window.addEventListener("hashchange", function () { render(true); });
  render(false);
})();
