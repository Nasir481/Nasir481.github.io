/* Md. Nasir Uddin Sikdar · Portfolio interactions */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme ---------- */
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var saved = store("theme");
  if (saved) root.setAttribute("data-theme", saved);
  var themeBtn = document.querySelector("[data-theme-toggle]");
  function syncIcon() {
    if (!themeBtn) return;
    var light = root.getAttribute("data-theme") === "light";
    themeBtn.innerHTML = light ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    themeBtn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  }
  syncIcon();
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next); store("theme", next); syncIcon();
  });

  /* ---------- Loader ---------- */
  window.addEventListener("load", function () {
    var l = document.querySelector(".loader");
    if (l) setTimeout(function () { l.classList.add("done"); }, reduce ? 0 : 350);
  });
  setTimeout(function () { var l = document.querySelector(".loader"); if (l) l.classList.add("done"); }, 2500);

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var links = document.querySelector(".nav-links");
  if (menuBtn && links) menuBtn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars-staggered"></i>';
  });

  /* ---------- Scroll: progress, header, to-top ---------- */
  var bar = document.getElementById("progress");
  var header = document.querySelector(".site-header");
  var toTop = document.querySelector(".to-top");
  function onScroll() {
    var h = document.documentElement.scrollHeight - innerHeight;
    var y = scrollY;
    if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    if (header) header.classList.toggle("scrolled", y > 20);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if (toTop) toTop.addEventListener("click", function () { scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- Reveal + counters + bars ---------- */
  function countUp(el) {
    var end = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length;
    var dur = 1600, t0 = performance.now();
    function step(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = (end * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    }
    if (reduce) el.textContent = end.toFixed(dec); else requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      el.classList.add("in");
      if (el.dataset.count) countUp(el);
      if (el.classList.contains("bar-fill")) el.style.width = el.dataset.w;
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal,.reveal-x,.reveal-scale,[data-count],.bar-fill").forEach(function (el) { io.observe(el); });

  /* ---------- Typed roles ---------- */
  var typed = document.querySelector("[data-typed]");
  if (typed) {
    var words = JSON.parse(typed.dataset.typed), wi = 0, ci = 0, del = false;
    (function tick() {
      var w = words[wi];
      typed.textContent = w.slice(0, ci);
      if (!del && ci < w.length) ci++;
      else if (!del) { del = true; return setTimeout(tick, 1800); }
      else if (ci > 0) ci--;
      else { del = false; wi = (wi + 1) % words.length; }
      setTimeout(tick, del ? 35 : 75);
    })();
  }

  /* ---------- Card spotlight + tilt ---------- */
  document.querySelectorAll(".card").forEach(function (c) {
    var s = document.createElement("span"); s.className = "spot"; c.prepend(s);
    if (reduce || !matchMedia("(hover:hover)").matches) return;
    c.addEventListener("mousemove", function (e) {
      var r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty("--mx", x + "px"); c.style.setProperty("--my", y + "px");
      if (c.hasAttribute("data-tilt")) {
        var rx = ((y / r.height) - .5) * -8, ry = ((x / r.width) - .5) * 8;
        c.style.transform = "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-4px)";
      }
    });
    c.addEventListener("mouseleave", function () { c.style.transform = ""; });
  });

  /* ---------- Cursor glow ---------- */
  var glow = document.querySelector(".cursor-glow");
  if (glow && !reduce) addEventListener("mousemove", function (e) {
    glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
  }, { passive: true });

  /* ---------- Magnetic buttons ---------- */
  if (!reduce && matchMedia("(hover:hover)").matches) document.querySelectorAll(".btn.primary,.socials a").forEach(function (b) {
    b.addEventListener("mousemove", function (e) {
      var r = b.getBoundingClientRect();
      b.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * .18 + "px," + (e.clientY - r.top - r.height / 2) * .25 + "px)";
    });
    b.addEventListener("mouseleave", function () { b.style.transform = ""; });
  });

  /* ---------- Certificate filter ---------- */
  document.querySelectorAll(".filters").forEach(function (f) {
    f.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      f.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
      var k = b.dataset.filter;
      document.querySelectorAll("[data-cat]").forEach(function (c) {
        c.classList.toggle("hide", k !== "all" && c.dataset.cat !== k);
      });
    });
  });

  /* ---------- YouTube facade ---------- */
  document.querySelectorAll(".video[data-yt]").forEach(function (v) {
    function play() {
      if (v.querySelector("iframe")) return;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + v.dataset.yt + "?autoplay=1&rel=0";
      f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true; f.title = v.getAttribute("aria-label") || "Video";
      v.appendChild(f);
    }
    v.addEventListener("click", play);
    v.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } });
  });

  /* ---------- Lightbox ---------- */
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    document.querySelectorAll("[data-zoom]").forEach(function (fig) {
      fig.addEventListener("click", function () { lbImg.src = fig.dataset.zoom; lbImg.alt = fig.querySelector("img").alt; lb.classList.add("open"); });
    });
    lb.addEventListener("click", function (e) { if (e.target !== lbImg) lb.classList.remove("open"); });
    addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });
  }

  /* ---------- Contact form (opens mail app) ---------- */
  var form = document.querySelector("form.contact");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var body = d.get("message") + "\n\n— " + d.get("name") + (d.get("email") ? " (" + d.get("email") + ")" : "");
    location.href = "mailto:" + form.dataset.to + "?subject=" + encodeURIComponent(d.get("subject") || "Hello from your website") + "&body=" + encodeURIComponent(body);
  });

  /* ---------- Page transitions ---------- */
  var fade = document.querySelector(".page-fade");
  if (fade && !reduce) document.querySelectorAll("a[href]").forEach(function (a) {
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || a.target === "_blank" || /^(https?:|mailto:|tel:)/.test(href)) return;
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); fade.classList.add("on");
      setTimeout(function () { location.href = href; }, 300);
    });
  });
  addEventListener("pageshow", function () { if (fade) fade.classList.remove("on"); });

  /* ---------- Ambient canvas: flowing market waves + constellation ---------- */
  var cv = document.getElementById("bg-canvas");
  if (cv && cv.getContext) {
    var ctx = cv.getContext("2d"), W, H, dpr, pts = [], t = 0;
    function css(v) { return getComputedStyle(root).getPropertyValue(v).trim(); }
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
      var n = Math.round(Math.min(70, innerWidth / 22));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25 * dpr, vy: (Math.random() - .5) * .25 * dpr, r: (Math.random() * 1.6 + .4) * dpr });
    }
    function hexA(hex, a) {
      hex = hex.replace("#", ""); if (hex.length === 3) hex = hex.split("").map(function (c) { return c + c; }).join("");
      var n = parseInt(hex, 16); return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")";
    }
    function draw() {
      var gold = css("--gold") || "#e8b86b", sage = css("--sage") || "#7fd1b9", violet = css("--violet") || "#9d8cf0";
      ctx.clearRect(0, 0, W, H);
      // waves
      [[gold, .55, 0.0018, 60, .16], [sage, .68, 0.0023, 44, .12], [violet, .8, 0.0015, 70, .1]].forEach(function (w, k) {
        ctx.beginPath();
        for (var x = 0; x <= W; x += 8 * dpr) {
          var y = H * w[1] + Math.sin(x * w[2] / dpr + t * (0.6 + k * .2)) * w[3] * dpr
            + Math.sin(x * w[2] * 2.7 / dpr - t * 1.3) * w[3] * .35 * dpr
            + Math.sin(x * 0.02 / dpr + t * 3 + k) * 4 * dpr;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = hexA(w[0], w[4]); ctx.lineWidth = 1.4 * dpr; ctx.stroke();
      });
      // constellation
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = hexA(gold, .55); ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx * dx + dy * dy), m = 130 * dpr;
          if (d < m) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = hexA(sage, (1 - d / m) * .14); ctx.lineWidth = dpr * .8; ctx.stroke(); }
        }
      }
      t += 0.006;
      if (!reduce) requestAnimationFrame(draw);
    }
    size(); addEventListener("resize", size); draw();
  }

  /* ---------- Year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
