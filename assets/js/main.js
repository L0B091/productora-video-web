(function () {
  "use strict";
  var C = window.SITE_CONFIG;
  if (!C) return; // sin config.js la página queda con los textos del HTML
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var currency = "ars";

  /* ---- Textos de marca ---- */
  $$("[data-cfg]").forEach(function (el) {
    var v = C[el.getAttribute("data-cfg")];
    if (v) el.textContent = v;
  });
  if (C.marca) document.title = C.marca + " | Cortos, animación de personajes y publicidad";

  /* ---- Contacto ---- */
  var k = C.contacto || {};
  var waOk = /^\d{8,15}$/.test(k.whatsapp || "");
  var mailOk = !!k.email && k.email.indexOf("tudominio.com") === -1 && k.email.indexOf("@") > 0;
  var socialBase = { instagram: "https://instagram.com/", tiktok: "https://www.tiktok.com/@", youtube: "https://www.youtube.com/@" };
  var waMsg = k.mensajeWhatsapp || ("Hola " + (C.marca || "") + ", quiero pedir un presupuesto");
  var waUrl = function (text) { return "https://wa.me/" + k.whatsapp + "?text=" + encodeURIComponent(text); };

  var toast = $("#toast"), toastTimer;
  function notify(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 4000);
  }
  function pending(e) { e.preventDefault(); notify("Este contacto todavía no está configurado. Muy pronto."); }

  $$("[data-wa]").forEach(function (a) {
    if (waOk) { a.href = waUrl(waMsg); a.target = "_blank"; a.rel = "noopener"; }
    else if (a.getAttribute("data-wa") === "direct") a.addEventListener("click", pending);
  });
  $$("[data-contact]").forEach(function (a) {
    var type = a.getAttribute("data-contact"), v = k[type] || "";
    if (type === "whatsapp") { a.textContent = waOk ? (k.whatsappVisible || "+" + v) : v; return; }
    a.textContent = v;
    if (type === "email") {
      if (mailOk) a.href = "mailto:" + v; else a.addEventListener("click", pending);
    } else {
      // Redes: solo se muestran si tienen cuenta cargada en config.js
      var li = a.closest("li") || a, on = !!v && v !== "@usuario";
      li.hidden = !on;
      if (on) { a.href = socialBase[type] + v.replace(/^@/, ""); a.target = "_blank"; a.rel = "noopener"; }
    }
  });

  /* ---- Precios ---- */
  function el(tag, text) { var n = document.createElement(tag); if (text) n.textContent = text; return n; }
  function renderPrices() {
    var other = currency === "ars" ? "usd" : "ars";
    $$("[data-price]").forEach(function (box) {
      var rows = C.precios[box.getAttribute("data-price")];
      if (!rows) return;
      box.textContent = "";
      rows.forEach(function (r) {
        var d = el("div");
        d.appendChild(el("b", r[currency]));
        d.appendChild(el("span", r.detalle + " · " + r[other]));
        box.appendChild(d);
      });
    });
    $$("[data-extra]").forEach(function (dd) {
      var x = C.adicionales[dd.getAttribute("data-extra")];
      if (x) dd.textContent = x[currency];
    });
  }
  renderPrices();
  $$("[data-currency]").forEach(function (b) {
    b.addEventListener("click", function () {
      currency = b.getAttribute("data-currency");
      $$("[data-currency]").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
      renderPrices();
    });
  });

  /* ---- Pestañas de paquetes ---- */
  var tabs = $$("[role=tab]");
  function selectTab(t) {
    tabs.forEach(function (o) {
      var on = o === t;
      o.setAttribute("aria-selected", String(on));
      o.tabIndex = on ? 0 : -1;
      var p = document.getElementById(o.getAttribute("aria-controls"));
      p.hidden = !on;
      if (on) $$(".reveal", p).forEach(function (n) { n.classList.add("in"); });
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (j === undefined) return;
      e.preventDefault();
      var n = tabs[(j + tabs.length) % tabs.length];
      n.focus(); selectTab(n);
    });
  });
  if (tabs.length) selectTab(tabs[0]);
  $$("[data-go-tab]").forEach(function (a) {
    a.addEventListener("click", function () { selectTab(document.getElementById(a.getAttribute("data-go-tab"))); });
  });

  /* ---- Galería ---- */
  var names = { cortos: "Cortometrajes", personajes: "Personajes", publicidad: "Publicidad", redes: "Redes" };
  var gallery = $("#gallery");
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var autoVideos = [];
  function addSources(v, webm, mp4) {
    [["webm", webm, "video/webm"], ["mp4", mp4, "video/mp4"]].forEach(function (s) {
      if (!s[1]) return;
      var src = el("source"); src.src = s[1]; src.type = s[2]; v.appendChild(src);
    });
  }
  function safePlay(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  (C.clips || []).forEach(function (c) {
    var fig = el("figure");
    fig.className = "clip " + (c.formato === "vertical" ? "vertical" : "horizontal");
    fig.setAttribute("data-cat", c.categoria);
    var v = el("video"), ready = !!(c.mp4 || c.webm);
    v.preload = "none"; v.playsInline = true; v.setAttribute("playsinline", "");
    v.poster = c.poster;
    v.setAttribute("aria-label", c.titulo + (ready ? "" : ": muestra en preparación, imagen ilustrativa"));
    if (ready) {
      addSources(v, c.webm, c.mp4);
      v.muted = true; v.defaultMuted = true; v.setAttribute("muted", "");
      v.loop = true; v.setAttribute("loop", "");
      v.controls = true;
      v.setAttribute("disablepictureinpicture", "");
      v.addEventListener("play", function () {
        $$("video", gallery).forEach(function (o) { if (o !== v && !o.muted) o.pause(); });
      });
      autoVideos.push(v);
    }
    fig.appendChild(v);
    var cap = el("figcaption", c.titulo);
    cap.appendChild(el("small", (c.etiqueta || names[c.categoria] || c.categoria) + " · " + (c.formato === "vertical" ? "9:16" : "16:9")));
    fig.appendChild(cap);
    if (!ready) { var tag = el("span", "Muy pronto"); tag.className = "soon"; fig.appendChild(tag); }
    gallery.appendChild(fig);
  });
  // Reproducir en silencio cuando el clip se ve y pausar cuando sale de pantalla.
  if (autoVideos.length && !reduced && !saveData && "IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        var v = x.target;
        if (x.isIntersecting && x.intersectionRatio >= 0.35) {
          if (!v.dataset.userPaused) safePlay(v);
        } else if (!v.paused) {
          v.dataset.autoPause = "1";
          v.pause();
        }
      });
    }, { threshold: [0, 0.35, 0.6] });
    autoVideos.forEach(function (v) {
      v.addEventListener("pause", function () {
        if (v.dataset.autoPause) { delete v.dataset.autoPause; return; }
        if (!v.ended) v.dataset.userPaused = "1"; // el visitante lo pausó: no lo reanudamos solos
      });
      v.addEventListener("play", function () { delete v.dataset.userPaused; });
      vio.observe(v);
    });
  }
  $$("[data-filter]").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filter");
      $$("[data-filter]").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
      $$(".clip", gallery).forEach(function (fig) {
        fig.hidden = f !== "todos" && fig.getAttribute("data-cat") !== f;
        if (fig.hidden) { var v = $("video", fig); if (!v.paused) { v.dataset.autoPause = "1"; v.pause(); } }
      });
    });
  });

  /* ---- Reel de portada ---- */
  if (C.reel) {
    var hv = el("video");
    hv.src = C.reel; hv.muted = true; hv.loop = true; hv.playsInline = true; hv.setAttribute("playsinline", "");
    hv.autoplay = !reduced; hv.controls = true;
    hv.setAttribute("aria-label", "Reel de trabajos");
    $("#reel").replaceChildren(hv);
  }

  /* ---- Video de fondo de la portada ---- */
  var hb = $("#hero-bg-video");
  if (hb && C.heroFondo !== false) {
    hb.muted = true; hb.defaultMuted = true;
    if (!reduced && !saveData) {
      addSources(hb, hb.getAttribute("data-webm"), hb.getAttribute("data-mp4"));
      hb.load();
      hb.addEventListener("playing", function () { hb.classList.add("on"); });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) {
          es.forEach(function (x) { if (x.isIntersecting) safePlay(hb); else hb.pause(); });
        }, { threshold: 0.05 }).observe(hb);
      } else safePlay(hb);
    }
    // Con movimiento reducido o ahorro de datos queda solo el poster.
  }

  /* ---- Menú móvil ---- */
  var btn = $(".menu-btn"), nav = $("#menu");
  function setMenu(open) { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); }
  btn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); }
  });

  /* ---- Formulario ---- */
  var form = $("#form"), status = $("#form-status");
  $$("[data-plan]").forEach(function (a) {
    a.addEventListener("click", function () { form.elements.paquete.value = a.getAttribute("data-plan"); });
  });
  function message() {
    var f = form.elements;
    return "Hola! Soy " + f.nombre.value.trim() + ".\nContacto: " + f.contacto.value.trim() +
      "\nSoy: " + f.perfil.value + "\nMe interesa: " + f.paquete.value + "\n\n" + f.mensaje.value.trim();
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var byWa = e.submitter && e.submitter.value === "whatsapp";
    if (byWa) {
      if (!waOk) return notify("El WhatsApp todavía no está configurado. Muy pronto.");
      window.open(waUrl(message()), "_blank", "noopener");
    } else if (k.formspree) {
      status.textContent = "Enviando…";
      fetch(k.formspree, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset(); status.textContent = "¡Listo! Recibimos tu consulta.";
        })
        .catch(function () { status.textContent = "No se pudo enviar. Probá por WhatsApp."; });
    } else {
      if (!mailOk) return notify("El email todavía no está configurado. Muy pronto.");
      location.href = "mailto:" + k.email + "?subject=" + encodeURIComponent("Consulta: " + form.elements.paquete.value) + "&body=" + encodeURIComponent(message());
      status.textContent = "Se abrió tu correo con el mensaje armado: falta que toques Enviar.";
    }
  });

  /* ---- Aparición suave ---- */
  var items = $$(".reveal");
  if (reduced || !("IntersectionObserver" in window)) items.forEach(function (n) { n.classList.add("in"); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (n) { io.observe(n); });
  }
  $("#year").textContent = new Date().getFullYear();
})();
