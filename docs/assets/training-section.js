/* Training Series tile in the homepage's Current Projects row.
   Framer renders the homepage body in the browser, so this script copies the
   Paddies tile, turns the copy into a Training Series tile and lays the four
   tiles out side by side (two by two on tablets, stacked on phones). It puts
   the tile back if a breakpoint change re-renders that part of the page. */
(function () {
  var ID = "tc-training-tile";
  var S = ".framer-ThNzK ";
  var F = S + ".framer-1bsolg0-container"; // Forestlands
  var R = S + ".framer-670w9u-container"; // Rangelands
  var P = S + ".framer-q0l146-container"; // Paddies
  var T = S + "#" + ID; // Training Series

  function at(sel, left, top, width, height) {
    return sel + "{left:" + left + "!important;right:auto!important;top:" + top +
      "!important;bottom:auto!important;width:" + width + "!important;height:" + height + "!important}";
  }

  var css =
    // Desktop: four across.
    "@media (min-width:950px){" +
    at(F, "0%", "calc(50% - 230px)", "25%", "460px") +
    at(R, "25%", "calc(50% - 230px)", "25%", "460px") +
    at(P, "50%", "calc(50% - 230px)", "25%", "460px") +
    at(T, "75%", "calc(50% - 230px)", "25%", "460px") + "}" +
    // Tablet: two by two.
    "@media (min-width:650px) and (max-width:949px){" +
    S + ".framer-1nbbjgv{height:1000px!important}" +
    S + ".framer-1so6m59{top:80px!important;height:920px!important}" +
    at(F, "0%", "0px", "50%", "460px") +
    at(R, "50%", "0px", "50%", "460px") +
    at(P, "0%", "460px", "50%", "460px") +
    at(T, "50%", "460px", "50%", "460px") + "}" +
    // Phone: stacked.
    "@media (max-width:649px){" +
    S + ".framer-1nbbjgv{height:1545px!important}" +
    S + ".framer-1so6m59{top:60px!important;height:1480px!important}" +
    at(F, "0%", "0px", "100%", "370px") +
    at(R, "0%", "370px", "100%", "370px") +
    at(P, "0%", "740px", "100%", "370px") +
    at(T, "0%", "1110px", "100%", "370px") + "}" +
    T + "{position:absolute;z-index:1;flex:0 0 auto}" +
    T + " .tc-label{height:auto!important;width:calc(100% - 32px)!important;bottom:26px!important}" +
    T + " img{transition:transform .6s ease}" +
    T + " a:hover img," + T + " a:focus-visible img{transform:scale(1.04)}" +
    "@media (prefers-reduced-motion:reduce){" + T + " img{transition:none}" + T + " a:hover img{transform:none}}";

  function addStyle() {
    if (document.getElementById(ID + "-style")) return;
    var s = document.createElement("style");
    s.id = ID + "-style";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function build(source) {
    var el = source.cloneNode(true);
    el.className = "";
    el.id = ID;
    var a = el.querySelector("a");
    if (a) {
      a.setAttribute("href", "./Training-Series");
      a.removeAttribute("data-framer-name");
    }
    var img = el.querySelector("img");
    if (img) {
      img.setAttribute("src", "/assets/training-taro.jpg");
      img.setAttribute("srcset", "/assets/training-taro-1000.jpg 1000w, /assets/training-taro.jpg 2000w");
      img.setAttribute("sizes", "(min-width: 950px) 25vw, (min-width: 650px) 50vw, 100vw");
      img.setAttribute("width", "2000");
      img.setAttribute("height", "1333");
      img.setAttribute("alt", "Taro growing in a field at sunset");
      img.style.objectPosition = "center 60%";
    }
    var p = el.querySelector("p");
    if (p) {
      p.textContent = "Training Series";
      var label = p.parentElement;
      if (label) label.classList.add("tc-label");
    }
    return el;
  }

  function place() {
    var paddies = document.querySelector(".framer-q0l146-container");
    if (!paddies || !paddies.parentNode) return;
    var el = document.getElementById(ID);
    if (el && el.parentNode === paddies.parentNode) return;
    if (el) el.remove();
    addStyle();
    paddies.parentNode.appendChild(build(paddies));
  }

  place();
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
})();
