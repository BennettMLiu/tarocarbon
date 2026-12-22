/* Training Series section on the homepage.
   Framer renders the homepage body in the browser, so this script adds the
   section between the Current Projects tiles (.framer-1nbbjgv) and Our
   Partners (.framer-fk91e7) once Framer has drawn them, and puts it back if a
   breakpoint change re-renders that part of the page. */
(function () {
  var ID = "tc-training";

  var css =
    "#tc-training{width:100%;flex:none;align-self:stretch;background:rgb(31,32,32);padding:40px 0 0;box-sizing:border-box}" +
    "#tc-training *{box-sizing:border-box}" +
    "#tc-training .tc-eyebrow{margin:0 0 40px;text-align:center;font-family:Chivo,'Chivo Placeholder',sans-serif;font-size:30px;line-height:36px;font-weight:400;color:#fff;letter-spacing:normal}" +
    "#tc-training .tc-banner{position:relative;display:flex;align-items:flex-end;height:clamp(420px,42vw,560px);overflow:hidden}" +
    "#tc-training .tc-banner img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 55%}" +
    "#tc-training .tc-banner::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.65) 100%)}" +
    "#tc-training .tc-copy{position:relative;z-index:1;max-width:760px;padding:0 40px 44px}" +
    "#tc-training .tc-title{margin:0 0 12px;font-family:Lora,'Lora Placeholder',serif;font-size:40px;line-height:1.2;font-weight:400;color:#fff}" +
    "#tc-training .tc-text{margin:0 0 24px;font-family:Satoshi,'Satoshi Placeholder',sans-serif;font-size:20px;line-height:1.4;font-weight:700;color:rgb(253,251,243)}" +
    "#tc-training .tc-btn{display:inline-block;padding:14px 28px;border:1px solid rgba(253,251,243,.9);border-radius:20px;font-family:Inter,'Inter Placeholder',sans-serif;font-size:17px;line-height:1;color:#fff;text-decoration:none;transition:background-color .2s,color .2s}" +
    "#tc-training .tc-btn:hover,#tc-training .tc-btn:focus-visible{background:rgb(253,251,243);color:rgb(31,32,32)}" +
    "#tc-training .tc-reveal{opacity:0;transform:translateY(40px);transition:opacity .8s ease,transform .8s ease}" +
    "#tc-training .tc-reveal.tc-in{opacity:1;transform:none}" +
    "@media (max-width:649px){" +
    "#tc-training{padding-top:32px}" +
    "#tc-training .tc-eyebrow{font-size:26px;line-height:32px;margin-bottom:32px}" +
    "#tc-training .tc-banner{height:480px}" +
    "#tc-training .tc-banner::after{background:linear-gradient(180deg,rgba(0,0,0,.15) 0%,rgba(0,0,0,.45) 35%,rgba(0,0,0,.75) 100%)}" +
    "#tc-training .tc-copy{padding:0 20px 28px}" +
    "#tc-training .tc-title{font-size:32px}" +
    "#tc-training .tc-text{font-size:17px;margin-bottom:20px}}" +
    // Framer sets a flex order on Our Partners at the tablet and phone
    // breakpoints. The same order here keeps this section right before it
    // because ties follow DOM order.
    "@media (min-width:650px) and (max-width:949px){#tc-training{order:6}}" +
    "@media (max-width:649px){#tc-training{order:4}}" +
    "@media (prefers-reduced-motion:reduce){#tc-training .tc-reveal{opacity:1;transform:none;transition:none}}";

  var html =
    '<section id="' + ID + '" aria-labelledby="tc-training-title">' +
    '<p class="tc-eyebrow">TRAINING SERIES</p>' +
    '<div class="tc-banner">' +
    '<img src="/assets/training-taro.jpg" srcset="/assets/training-taro-1000.jpg 1000w, /assets/training-taro.jpg 2000w" sizes="100vw" alt="Taro growing in a field at sunset" loading="lazy" decoding="async">' +
    '<div class="tc-copy tc-reveal">' +
    '<h2 class="tc-title" id="tc-training-title">Agricultural Training Series</h2>' +
    '<p class="tc-text">Five free hands-on Saturday classes for O\u02BBahu farmers run from January 16 to February 13, 2027 in Wahiaw\u0101 and Waim\u0101nalo.</p>' +
    '<a class="tc-btn" href="./Training-Series">See the schedule</a>' +
    "</div></div></section>";

  function addStyle() {
    if (document.getElementById(ID + "-style")) return;
    var s = document.createElement("style");
    s.id = ID + "-style";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function reveal(el) {
    var target = el.querySelector(".tc-reveal");
    if (!target || target.classList.contains("tc-in")) return;
    if (!("IntersectionObserver" in window)) { target.classList.add("tc-in"); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { target.classList.add("tc-in"); io.disconnect(); }
      });
    }, { threshold: 0.2 });
    io.observe(target);
  }

  function place() {
    var partners = document.querySelector(".framer-fk91e7");
    if (!partners || !partners.parentNode) return;
    var el = document.getElementById(ID);
    if (el && el.nextElementSibling === partners) return;
    if (!el) {
      var wrap = document.createElement("div");
      wrap.innerHTML = html;
      el = wrap.firstElementChild;
    }
    addStyle();
    partners.parentNode.insertBefore(el, partners);
    reveal(el);
  }

  place();
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
})();
