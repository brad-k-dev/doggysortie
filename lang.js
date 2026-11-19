// 언어: ?lang= → 저장된 선택 → 브라우저 언어 → 한국어
(function () {
  var langs = ["ko", "en"], titles = window.PAGE_TITLES || {};
  function saved() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
  function browser() { var l = (navigator.language || "").slice(0, 2); return langs.indexOf(l) >= 0 ? l : null; }
  function set(lang, persist) {
    if (langs.indexOf(lang) < 0) lang = "ko";
    document.body.setAttribute("data-lang", lang);
    document.documentElement.lang = lang;
    if (titles[lang]) document.title = titles[lang];
    document.querySelectorAll("[data-set-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.setLang === lang)); });
    document.querySelectorAll("a[data-keep-lang]").forEach(function (a) { a.href = a.getAttribute("href").split("?")[0] + "?lang=" + lang; });
    if (persist) { try { localStorage.setItem("lang", lang); } catch (e) {} history.replaceState(null, "", "?lang=" + lang); }
  }
  set(new URLSearchParams(location.search).get("lang") || saved() || browser() || "ko", false);
  document.querySelectorAll("[data-set-lang]").forEach(function (b) { b.addEventListener("click", function () { set(b.dataset.setLang, true); }); });
})();
