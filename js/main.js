/* Portfolio behaviour. All content comes from data.js. */
(() => {
  "use strict";

  const P = window.PORTFOLIO;
  const root = document.documentElement;
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tags = (list) => `<div class="tags">${list.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
  const icon = (name) => `<span class="i" aria-hidden="true">${esc(name)}</span>`;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- static content ---------- */
  const LOGOS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.2.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  };
  const socials = [["GitHub", "github"], ["LinkedIn", "linkedin"]]
    .map(([label, key]) => `<a class="social" href="${esc(P.links[key])}" target="_blank" rel="noopener noreferrer">${LOGOS[key]}${label}</a>`).join("");

  $("summary").textContent = P.summary;
  $("socials").innerHTML = socials;
  $("socials-2").innerHTML = socials;
  $("email-label").textContent = P.email;
  $("year").textContent = new Date().getFullYear();

  const photo = $("hero-photo");
  photo.addEventListener("error", () => { photo.src = "assets/profile-placeholder.svg"; }, { once: true });
  photo.src = P.photo;

  const tech = ["Kotlin", "Jetpack Compose", "Coroutines", "Flow", "Hilt", "Retrofit", "WebSockets", "Room", "Material 3", "CameraX", "Firebase", "Google Maps", "Biometric", "MPC wallets", "Clean Architecture", "MVVM", "MVI", "Java", "Gradle KTS"];
  $("marquee").innerHTML = [...tech, ...tech].map((t) => `<span>${esc(t)}</span>`).join("");

  const delay = (i, step = 0.08) => `style="--d:${(i * step).toFixed(2)}s"`;

  $("stats").innerHTML = P.stats.map((s, i) => `
    <div class="stat card reveal tilt" ${delay(i)}>
      <b><span class="count" data-to="${Number(s.value)}">${Number(s.value)}</span><span class="grad">${esc(s.suffix)}</span></b>
      <span>${esc(s.label)}</span>
    </div>`).join("");

  $("timeline").insertAdjacentHTML("beforeend", P.experience.map((j) => `
    <article class="job card reveal">
      <div class="job__top">
        <h3>${esc(j.role)}</h3>
        <div><span class="company">${esc(j.company)}</span> <span class="place">· ${esc(j.place)}</span></div>
        <span class="period">${esc(j.period)}</span>
      </div>
      <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      ${tags(j.stack)}
    </article>`).join(""));

  $("education").innerHTML = P.education.map((e, i) => `
    <div class="card reveal" ${delay(i)}><b>${esc(e.title)}</b><small>${esc([e.org, e.period].filter(Boolean).join(" · "))}</small></div>`).join("");

  $("skills-grid").innerHTML = P.skills.map((s, i) => `
    <div class="skill card reveal" ${delay(i, 0.05)}>
      <h3>${icon(s.icon)}${esc(s.title)}</h3>
      <div class="chips">${s.items.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
    </div>`).join("");

  $("live-apps").hidden = !P.liveApps.length;
  $("live-apps").innerHTML = P.liveApps.map((a) => `
    <div class="live card reveal">
      <div class="live__badge"><span class="grad">${esc(a.downloads)}</span><small>downloads on Google Play</small></div>
      <div><h4>${esc(a.title)} <span class="muted">· ${esc(a.client)}</span></h4><p>${esc(a.blurb)}</p>${tags(a.tags)}</div>
      <a class="btn btn--ghost magnetic" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${icon("shop")}View on Google Play</a>
    </div>`).join("");

  $("archive").innerHTML = P.archive.map((a, i) => `
    <article class="arch card reveal tilt" ${delay(i % 4)}>
      <header><span>${esc(a.org)}</span><span>${esc(a.year)}</span></header>
      <h4>${esc(a.title)}</h4><p>${esc(a.text)}</p>${tags(a.tags)}${a.url ? `<a class="arch__link" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">View on Google Play ${icon("arrow_outward")}</a>` : ""}
    </article>`).join("");

  $("repos").innerHTML = P.github.map((r, i) => `
    <a class="repo card reveal" ${delay(i % 4, 0.05)} href="${esc(`${P.links.github}/${r.name}`)}" target="_blank" rel="noopener noreferrer">
      <div><b>${esc(r.name.replace(/-/g, " "))}</b><p>${esc(r.text)}</p></div><span class="tag">${esc(r.lang)}</span>
    </a>`).join("");

  if (P.testimonials.length) {
    $("testimonials").hidden = false;
    $("quotes").innerHTML = P.testimonials.map((q) => `
      <figure class="quote card reveal"><p>“${esc(q.quote)}”</p><footer>${esc([q.name, q.role].filter(Boolean).join(" · "))}</footer></figure>`).join("");
  }

  /* ---------- typed role ---------- */
  const typed = $("typed");
  if (reduced) typed.textContent = P.roles[0];
  else {
    let role = 0, pos = 0, deleting = false;
    const tick = () => {
      const text = P.roles[role];
      pos += deleting ? -1 : 1;
      typed.textContent = text.slice(0, pos);
      let wait = deleting ? 22 : 45;
      if (!deleting && pos === text.length) { deleting = true; wait = 1800; }
      else if (deleting && pos === 0) { deleting = false; role = (role + 1) % P.roles.length; wait = 250; }
      setTimeout(tick, wait);
    };
    tick();
  }

  /* ---------- reveal + counters ---------- */
  const countUp = (el) => {
    const to = Number(el.dataset.to), start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / 1400);
      el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const revealer = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    if (!reduced) e.target.querySelectorAll(".count").forEach(countUp);
    revealer.unobserve(e.target);
  }), { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

  /* ---------- nav + scroll ---------- */
  const nav = $("nav"), toggle = $("nav-toggle"), timeline = $("timeline"), fill = $("timeline-fill");
  const links = [...$("nav-links").querySelectorAll("a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
  const setMenu = (open) => { if (open) nav.classList.remove("is-hidden"); nav.classList.toggle("is-open", open); toggle.setAttribute("aria-expanded", String(open)); };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  links.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  nav.addEventListener("focusin", () => nav.classList.remove("is-hidden"));

  let lastY = scrollY, queued = false;
  const onScroll = () => {
    queued = false;
    const y = scrollY, max = root.scrollHeight - innerHeight;
    root.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
    nav.classList.toggle("is-scrolled", y > 20);
    if (Math.abs(y - lastY) > 4) {
      nav.classList.toggle("is-hidden", y > lastY && y > 400 && !nav.classList.contains("is-open"));
      lastY = y;
    }
    const box = timeline.getBoundingClientRect();
    fill.style.height = `${Math.max(0, Math.min(1, (innerHeight * 0.6 - box.top) / box.height)) * 100}%`;
    let current = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) current = i; });
    if (max - y < 4) current = links.length - 1;
    links.forEach((a, i) => a.classList.toggle("is-active", i === current));
  };
  const queueScroll = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
  addEventListener("scroll", queueScroll, { passive: true });
  addEventListener("resize", queueScroll);
  onScroll();

  /* ---------- pointer effects ---------- */
  const pointerFx = finePointer && !reduced;
  if (pointerFx) {
    addEventListener("pointermove", (e) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
    }, { passive: true });

    document.querySelectorAll(".magnetic").forEach((el) => {
      let tx = 0, ty = 0;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        tx = (e.clientX - (r.left - tx + r.width / 2)) * 0.22;
        ty = (e.clientY - (r.top - ty + r.height / 2)) * 0.3;
        el.style.transform = `translate(${tx}px, ${ty}px)`;
      });
      el.addEventListener("pointerleave", () => { tx = ty = 0; el.style.transform = ""; });
    });

    document.querySelectorAll(".tilt, .skill").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--x", `${x * 100}%`);
        el.style.setProperty("--y", `${y * 100}%`);
        if (el.classList.contains("tilt")) {
          el.style.setProperty("--tx", `${(0.5 - y) * 12}deg`);
          el.style.setProperty("--ty", `${(x - 0.5) * 14}deg`);
        }
      });
      el.addEventListener("pointerleave", () => ["--tx", "--ty"].forEach((p) => el.style.removeProperty(p)));
    });
  }

  /* ---------- showcase ---------- */
  const STEP = 3200;
  const NOTES = {
    rebuilt: "Screens recreated from the app's own layouts, strings and colours. Names and data are sample content.",
    design: "Original design screens from the project.",
    app: "Screenshots of the running app.",
    store: "Screenshots from the app's Google Play listing.",
  };
  const showcase = $("showcase"), list = $("project-list"), stage = $("stage"), device = $("device");
  const screen = $("screen"), slides = $("slides"), dots = $("dots"), detail = $("detail"), loader = $("loader");
  let project = null, index = 0, paused = false, visible = false, swapTimer = 0, autoTimer = 0;

  list.innerHTML = P.projects.map((p) => `
    <li role="presentation"><button class="proj-tab" type="button" role="tab" id="tab-${esc(p.id)}" data-id="${esc(p.id)}" aria-controls="detail" aria-selected="false" tabindex="-1" style="--pc:${esc(p.color)}">
      <img src="${esc(p.icon)}" alt="" width="44" height="44" loading="lazy"><span><b>${esc(p.title)}</b><small>${esc(p.client)}</small></span><span class="bar"></span>
    </button></li>`).join("");
  const tabs = [...list.querySelectorAll(".proj-tab")];

  /* filter chips */
  const filters = $("filters");
  const groups = ["All", ...new Set([...(P.categoryOrder || []), ...P.projects.flatMap((p) => p.categories || [])])];
  const inGroup = (p, g) => g === "All" || (p.categories || []).includes(g);
  let group = "All";
  const shown = () => P.projects.filter((p) => inGroup(p, group));
  filters.innerHTML = groups.map((g) => `<button type="button" class="filter" data-group="${esc(g)}" aria-pressed="${g === "All"}">${esc(g)} <span>${P.projects.filter((p) => inGroup(p, g)).length}</span></button>`).join("");
  filters.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter");
    if (!chip) return;
    group = chip.dataset.group;
    [...filters.children].forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    const ids = new Set(shown().map((p) => p.id));
    tabs.forEach((t) => { t.parentElement.hidden = !ids.has(t.dataset.id); });
    list.scrollTo({ top: 0, left: 0 });
    paused = false;
    if (ids.has(project.id)) load(project); else load(shown()[0]);
  });

  const srcOf = (p, name) => `assets/screens/${/\.\w+$/.test(name) ? name : `${p.id}/${name}.png`}`;
  const captionOf = (name) => {
    const text = name.split("/").pop().replace(/\.\w+$/, "").replace(/^\d+-/, "").replace(/-/g, " ");
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const running = () => !reduced && !paused && visible;
  const schedule = () => {
    clearTimeout(autoTimer);
    const bar = list.querySelector('[aria-selected="true"] .bar');
    if (bar) bar.style.animationPlayState = running() ? "running" : "paused";
    if (running()) autoTimer = setTimeout(() => {
      if (index < project.screens.length - 1) go(index + 1);
      else { const all = shown(); load(all[(all.indexOf(project) + 1) % all.length]); }
    }, STEP);
  };
  const pause = () => { paused = true; schedule(); };

  function go(i) {
    const n = project.screens.length;
    index = (i + n) % n;
    slides.style.transform = `translateX(${-index * 100}%)`;
    [...dots.children].forEach((d, k) => d.setAttribute("aria-current", String(k === index)));
    const caption = detail.querySelector(".screen-caption");
    if (caption) caption.innerHTML = `Screen ${index + 1} / ${n} · <b>${esc(captionOf(project.screens[index]))}</b>`;
    schedule();
  }

  function build() {
    const p = project;
    device.classList.toggle("device--tablet", p.device === "tablet");
    device.classList.toggle("device--phone", p.device !== "tablet");
    screen.style.aspectRatio = p.ratio || "";
    slides.classList.add("is-dragging"); // no slide transition while the content is replaced
    slides.innerHTML = p.screens.map((s, i) => `<div class="slide"><img ${i > 1 ? 'loading="lazy" ' : ""}src="${esc(srcOf(p, s))}" alt="${esc(`${p.title}: ${captionOf(s)}`)}" draggable="false"></div>`).join("");
    dots.innerHTML = p.screens.map((s, i) => `<button type="button" aria-label="Screen ${i + 1}: ${esc(captionOf(s))}"></button>`).join("");
    detail.innerHTML = `<div class="detail-anim">
      <div class="kicker">${esc(p.client)} · Android ${p.device === "tablet" ? "tablet" : "phone"}</div>
      <h3>${esc(p.title)}</h3><p>${esc(p.blurb)}</p><div class="screen-caption"></div>${tags(p.tags)}
      ${p.storeUrl ? `<a class="btn btn--ghost btn--sm store-link" href="${esc(p.storeUrl)}" target="_blank" rel="noopener noreferrer">${icon("shop")}View on Google Play</a>` : ""}
      ${p.repoUrl ? `<a class="btn btn--ghost btn--sm store-link" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">${icon("code")}View on GitHub</a>` : ""}
      <div class="source-note">${icon("info")}<span>${esc(NOTES[p.source])}</span></div></div>`;
    const first = slides.querySelector("img");
    if (!first.complete) {
      loader.classList.add("on");
      ["load", "error"].forEach((ev) => first.addEventListener(ev, () => loader.classList.remove("on"), { once: true }));
    } else loader.classList.remove("on");
    go(0);
    void slides.offsetWidth;
    slides.classList.remove("is-dragging");
  }

  function load(p, animate = true) {
    clearTimeout(swapTimer);
    clearTimeout(autoTimer);
    project = p;
    index = 0;
    showcase.style.setProperty("--pc", p.color);
    list.style.setProperty("--autoplay", `${(STEP * p.screens.length) / 1000}s`);
    detail.setAttribute("aria-labelledby", `tab-${p.id}`);
    tabs.forEach((t) => {
      const on = t.dataset.id === p.id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const bar = t.querySelector(".bar");
      bar.style.animation = "none"; // restart the fill
      void bar.offsetWidth;
      bar.style.animation = "";
      // keep the chosen tab in view inside the list, without scrolling the page
      if (on) {
        const item = t.parentElement.getBoundingClientRect(), box = list.getBoundingClientRect();
        // long jumps are instant: browsers can drop very long smooth scrolls
        const glide = (distance, view) => (Math.abs(distance) > view * 1.5 ? "auto" : "smooth");
        const dx = item.left - box.left - 20, dy = item.top - box.top - (box.height - item.height) / 2;
        if (list.scrollWidth > list.clientWidth + 1) list.scrollTo({ left: list.scrollLeft + dx, behavior: glide(dx, box.width) });
        else if (item.top < box.top || item.bottom > box.bottom) list.scrollTo({ top: list.scrollTop + dy, behavior: glide(dy, box.height) });
      }
    });
    slides.classList.remove("swap-in", "swap-out");
    if (!animate || reduced) { build(); return; }
    slides.classList.add("swap-out");
    swapTimer = setTimeout(() => {
      slides.classList.remove("swap-out");
      build();
      slides.classList.add("swap-in");
      swapTimer = setTimeout(() => slides.classList.remove("swap-in"), 460);
    }, 260);
  }

  const choose = (id) => { paused = false; load(P.projects.find((p) => p.id === id)); };
  list.addEventListener("click", (e) => { const t = e.target.closest(".proj-tab"); if (t) choose(t.dataset.id); });
  list.addEventListener("keydown", (e) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const open = tabs.filter((x) => !x.parentElement.hidden);
    const t = open[(open.indexOf(document.activeElement) + move + open.length) % open.length];
    t.focus();
    choose(t.dataset.id);
  });
  $("prev").addEventListener("click", () => { pause(); go(index - 1); });
  $("next").addEventListener("click", () => { pause(); go(index + 1); });
  dots.addEventListener("click", (e) => { const i = [...dots.children].indexOf(e.target); if (i >= 0) { pause(); go(i); } });
  screen.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    pause();
    go(index + (e.key === "ArrowRight" ? 1 : -1));
  });

  /* drag / swipe / tap */
  let drag = null;
  screen.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, locked: false };
    pause();
  });
  screen.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.locked) {
      if (Math.hypot(dx, dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
      drag.locked = true;
      screen.setPointerCapture(e.pointerId);
      slides.classList.add("is-dragging");
    }
    const atEnd = (index === 0 && dx > 0) || (index === project.screens.length - 1 && dx < 0);
    drag.dx = dx;
    slides.style.transform = `translateX(calc(${-index * 100}% + ${atEnd ? dx * 0.3 : dx}px))`;
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    slides.classList.remove("is-dragging");
    const box = screen.getBoundingClientRect();
    if (e.type === "pointercancel") { go(index); return; }
    if (!d.locked) { go(index + (e.clientX - box.left < box.width / 3 ? -1 : 1)); return; }
    const target = Math.abs(d.dx) > box.width * 0.18 ? index + (d.dx < 0 ? 1 : -1) : index;
    go(Math.max(0, Math.min(project.screens.length - 1, target)));
  };
  screen.addEventListener("pointerup", endDrag);
  screen.addEventListener("pointercancel", endDrag);

  if (pointerFx) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      device.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 20}deg`);
      device.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 16}deg`);
    });
    stage.addEventListener("pointerleave", () => ["--ry", "--rx"].forEach((p) => device.style.removeProperty(p)));
  }

  new IntersectionObserver(([e]) => { visible = e.intersectionRatio >= 0.35; schedule(); }, { threshold: [0, 0.35] }).observe(showcase);
  load(P.projects[0], false);

  /* ---------- contact ---------- */
  let toastTimer = 0;
  const toast = (msg) => {
    $("toast-msg").textContent = msg;
    $("toast").classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("on"), 2800);
  };
  $("copy-email").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(P.email); toast("Email copied"); }
    catch { toast(`Email: ${P.email}`); }
  });
  $("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget), v = (k) => String(f.get(k)).trim();
    const body = `Hi Farhan,\n\n${v("message")}\n\n${v("name")} (${v("email")})`;
    toast("Opening your email app…");
    location.href = `mailto:${P.email}?subject=${encodeURIComponent(v("subject"))}&body=${encodeURIComponent(body)}`;
  });

  requestAnimationFrame(() => document.body.classList.add("is-loaded"));
})();
