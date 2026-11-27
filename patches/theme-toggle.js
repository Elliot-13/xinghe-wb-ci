/* 日夜切换（自愈脚本：按钮被 React 重渲染抹掉后自动补回）
   默认跟随系统 prefers-color-scheme；用户选择写入 localStorage，优先级最高。 */
(function () {
  var KEY = "xinghe-theme";
  function isLight() { return document.documentElement.classList.contains("light"); }
  function apply() {
    var b = document.getElementById("xinghe-theme-btn");
    if (b) b.textContent = isLight() ? "\u{1F319} \u591c\u95f4" : "\u{2600} \u65e5\u95f4";
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === "light") document.documentElement.classList.add("light");
  else if (saved === "dark") document.documentElement.classList.remove("light");
  else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    document.documentElement.classList.add("light");
  }
  function ensure() {
    if (!document.body) return;
    if (document.getElementById("xinghe-theme-btn")) return;
    var b = document.createElement("button");
    b.id = "xinghe-theme-btn";
    b.type = "button";
    b.setAttribute("aria-label", "切换白天/夜间");
    b.textContent = isLight() ? "\u{1F319} \u591c\u95f4" : "\u{2600} \u65e5\u95f4";
    b.style.cssText =
      "position:fixed;left:14px;bottom:14px;z-index:99998;" +
      "padding:6px 12px;font-size:12px;line-height:1;" +
      "border-radius:999px;border:1px solid rgba(255,255,255,0.14);" +
      "background:rgba(0,0,0,0.45);color:#e5e7eb;cursor:pointer;" +
      "backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);" +
      "transition:opacity .15s;";
    b.onmouseenter = function () { b.style.opacity = "0.9"; };
    b.onmouseleave = function () { b.style.opacity = "1"; };
    b.onclick = function () {
      document.documentElement.classList.toggle("light");
      try { localStorage.setItem(KEY, isLight() ? "light" : "dark"); } catch (e) {}
      apply();
    };
    document.body.appendChild(b);
  }
  if (document.body) ensure();
  else document.addEventListener("DOMContentLoaded", ensure);
  setInterval(ensure, 800);
})();