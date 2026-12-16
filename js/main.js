/* Rente? Betrifft dich. – Interaktionen
   Daten kommen aus /data/*.js (window.UMFRAGE, ZEITSTRAHL, KENNZAHLEN, …) */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const h = (tag, attrs = {}, html = "") => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") el.className = v;
      else if (k === "style") el.style.cssText = v;
      else el.setAttribute(k, v);
    }
    if (html) el.innerHTML = html;
    return el;
  };
  const nf = (v, d = 0) => v.toLocaleString("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d });
  const euro = (v) => nf(Math.round(v)) + " €";
  const pct = (a, b) => Math.round((a / b) * 100);
  const mean = (arr) => arr.reduce((s, x) => s + x, 0) / arr.length;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NOW = 2026.94; // Stand: Dezember 2026

  /* ---------------- Navigation ---------------- */
  function initNav() {
    const bar = $("#topbar"), prog = $("#progress"), toggle = $(".menu-toggle"), nav = $("#hauptnav");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      prog.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
      bar.classList.toggle("is-scrolled", scrollY > 8);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
    });
    $$("a", nav).forEach((a) => a.addEventListener("click", () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }));
    const links = new Map($$("a", nav).map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.remove("is-active"));
          const a = links.get(e.target.id);
          if (a) a.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------------- Hero: Lebensstrahl ---------------- */
  // Regelaltersgrenze nach heutigem Recht (Rente mit 67, Übergang 2012–2031)
  function ageCurrentLaw(b) {
    if (b <= 1946) return 65;
    if (b <= 1958) return 65 + (b - 1946) / 12;
    if (b <= 1963) return 66 + (2 * (b - 1958)) / 12;
    return 67;
  }
  // Koalitionskompromiss Dez. 2026 (Entwurf): ab 2032 alle 10 Jahre +6 Monate → A = 67 + 0,05·(Rentenjahr − 2032)
  function ageReform(b) {
    const base = ageCurrentLaw(b);
    if (b + base <= 2032) return base;
    return (67 + 0.05 * (b - 2032)) / 0.95;
  }
  function fmtAge(a) {
    const y = Math.floor(a + 1e-6), m = Math.round((a - y) * 12);
    if (m === 0) return String(y);
    if (m === 12) return String(y + 1);
    return `${y}<small> J. ${m} Mon.</small>`;
  }
  function initHero() {
    const input = $("#birthYear");
    let law = "heute";
    const yearEl = $("#heroYear");
    const render = () => {
      let b = parseInt(input.value, 10);
      if (isNaN(b)) return;
      b = Math.min(2020, Math.max(1950, b));
      const A = law === "heute" ? ageCurrentLaw(b) : ageReform(b);
      const retireYear = Math.floor(b + A + 1e-6);
      const already = b + A <= NOW;
      $(".hero__lead").textContent = already ? `Wenn du ${b} geboren bist, bist du` : `Wenn du ${b} geboren bist, gehst du voraussichtlich`;
      $("#heroPrefix").textContent = already ? "seit" : "im Jahr";
      if (yearEl.textContent !== String(retireYear)) {
        yearEl.textContent = retireYear;
        if (!reduceMotion) { yearEl.classList.remove("is-ticking"); void yearEl.offsetWidth; yearEl.classList.add("is-ticking"); }
      }
      const total = 90;
      const youth = 20, work = Math.max(0, A - youth);
      $("#segYouth").style.width = (youth / total) * 100 + "%";
      $("#segWork").style.width = (work / total) * 100 + "%";
      const nowAge = Math.max(0, Math.min(total, NOW - b));
      $("#nowMarker").style.left = (nowAge / total) * 100 + "%";
      $("#factAge").innerHTML = fmtAge(A);
      $("#factLeft").textContent = already ? "0" : nf(Math.max(0, Math.round(b + A - NOW)));
      $("#factWork").textContent = nf(Math.round(work));
      $("#lawNote").textContent = law === "heute"
        ? "Heutiges Recht: Für alle ab Jahrgang 1964 gilt die Regelaltersgrenze von 67 Jahren."
        : "Reformplan: Nach dem Koalitionskompromiss vom Dezember 2026 soll das Rentenalter ab 2032 alle zehn Jahre um sechs Monate steigen, gekoppelt an die Lebenserwartung. Das Gesetz ist noch nicht beschlossen – unsere Zahl ist eine Schätzung.";
    };
    input.addEventListener("input", render);
    input.addEventListener("change", () => { input.value = Math.min(2020, Math.max(1950, parseInt(input.value, 10) || 2008)); render(); });
    $$(".stepper button").forEach((btn) => btn.addEventListener("click", () => {
      input.value = Math.min(2020, Math.max(1950, (parseInt(input.value, 10) || 2008) + +btn.dataset.step));
      render();
    }));
    $$(".seg button").forEach((btn) => btn.addEventListener("click", () => {
      law = btn.dataset.law;
      $$(".seg button").forEach((x) => x.setAttribute("aria-checked", x === btn));
      render();
    }));
    render();
  }

  /* ---------------- Grundlagen ---------------- */
  function initFigures(target, items) {
    const el = $(target);
    items.forEach((k) => el.appendChild(h("div", {}, `<p class="figures__val">${k.wert}</p><p class="figures__lbl">${k.label}</p>`)));
  }

  function initSeesaw() {
    const data = window.DEMOGRAFIE, svg = $("#seesawSvg"), slider = $("#demoSlider");
    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
    // Die Rente als Last
    const load = mk("g", {});
    load.appendChild(mk("rect", { x: 40, y: 34, width: 440, height: 56, rx: 14, fill: "#EDC06A" }));
    const lt = mk("text", { x: 260, y: 70, "text-anchor": "middle", "font-family": "Cormorant Garamond, Georgia, serif", "font-weight": 700, "font-size": 22, fill: "#2B2340" });
    lt.textContent = "1 Rente";
    load.appendChild(lt);
    svg.appendChild(load);
    // 7 Personen-Slots
    const people = [];
    for (let i = 0; i < 7; i++) {
      const g = mk("g", { class: "person-ico" });
      g.appendChild(mk("line", { x1: -17, y1: 172, x2: -25, y2: 92, stroke: "#7452A8", "stroke-width": 7, "stroke-linecap": "round" }));
      g.appendChild(mk("line", { x1: 17, y1: 172, x2: 25, y2: 92, stroke: "#7452A8", "stroke-width": 7, "stroke-linecap": "round" }));
      g.appendChild(mk("circle", { cx: 0, cy: 138, r: 16, fill: "#7452A8" }));
      g.appendChild(mk("rect", { x: -20, y: 162, width: 40, height: 76, rx: 18, fill: "#7452A8" }));
      const t = mk("text", { x: 0, y: 270, "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: "#665C77" });
      g.appendChild(t);
      g.style.transition = "transform .6s cubic-bezier(.2,.9,.25,1), opacity .4s";
      svg.appendChild(g);
      people.push({ g, t });
    }
    const ticks = $("#demoTicks");
    data.forEach((d, i) => {
      const b = h("button", { type: "button", "aria-label": `Jahr ${d.jahr}` }, String(d.jahr));
      b.addEventListener("click", () => { slider.value = i; render(); });
      ticks.appendChild(b);
    });
    const render = () => {
      const d = data[+slider.value];
      const full = Math.floor(d.wert + 1e-9), frac = +(d.wert - full).toFixed(1);
      const n = full + (frac > 0 ? 1 : 0);
      people.forEach((p, i) => {
        const visible = i < n;
        const slotW = 440 / n;
        const x = 40 + slotW * (i + 0.5);
        const isFrac = i === n - 1 && frac > 0;
        const s = isFrac ? 0.55 + frac * 0.45 : 1;
        p.g.style.transform = `translate(${visible ? x : 260}px, ${isFrac ? (1 - s) * 238 : 0}px) scale(${visible ? s : 0.2})`;
        p.g.style.opacity = visible ? (isFrac ? 0.55 : 1) : 0;
        p.t.textContent = isFrac ? nf(frac, 1) : "";
      });
      $("#demoYear").textContent = d.jahr;
      $("#demoValue").textContent = nf(d.wert, 1);
      $("#demoNote").innerHTML = `${d.notiz}. Jede Person trägt rechnerisch <strong>${pct(1, d.wert)} %</strong> einer Rente.`;
      $$("button", ticks).forEach((b, i) => b.classList.toggle("is-on", i === +slider.value));
      slider.setAttribute("aria-valuetext", `${d.jahr}: ${nf(d.wert, 1)} Beitragszahlende pro Rentner`);
    };
    slider.addEventListener("input", render);
    render();
  }

  /* ---------------- Umfrage ---------------- */
  function initSurvey() {
    const U = window.UMFRAGE, rows = U.antworten, n = rows.length;
    $("#surveyN").textContent = n;
    const ages = rows.map((r) => r.alter);
    $("#surveyAgeMin").textContent = Math.min(...ages);
    $("#surveyAgeMax").textContent = Math.max(...ages);
    const COLORS = {
      beschaeftigt: { "Ja": "#7452A8", "Ein bisschen": "#C6B4E5", "Nein": "#C4BAD1" },
      etf: { "Ja": "#7452A8", "Teilweise": "#C6B4E5", "Nein": "#C4BAD1" },
      none: {}
    };
    const ORDER = { beschaeftigt: ["Ja", "Ein bisschen", "Nein"], etf: ["Ja", "Teilweise", "Nein"] };
    // Rentenalter in Gruppen, damit auch Ausreißer (40, 90) übersichtlich bleiben
    const BINS = [
      { label: "unter 60", test: (v) => v < 60 },
      { label: "60–64", test: (v) => v >= 60 && v < 65 },
      { label: "65–66", test: (v) => v >= 65 && v < 67 },
      { label: "67", test: (v) => v === 67, flag: "heutiges Recht" },
      { label: "68–69", test: (v) => v >= 68 && v < 70, flag: "Reformplan Jg. 2008" },
      { label: "70", test: (v) => v === 70 },
      { label: "über 70", test: (v) => v > 70 }
    ];
    const QUESTIONS = {
      zuversicht: "Wie zuversichtlich bist du, dass die gesetzliche Rente später zum Leben reicht? (1 = gar nicht, 10 = absolut)",
      rentenalter: "In welchem Alter, denkst du, wirst du in Rente gehen?",
      beschaeftigt: "Beschäftigst du dich schon mit der Rente?",
      etf: "Weißt du, was ETFs und Aktien sind?"
    };
    const zMean = mean(rows.map((r) => r.zuversicht));
    const raMean = mean(rows.map((r) => r.rentenalter));
    const lowConf = rows.filter((r) => r.zuversicht <= 3).length;
    const highConf = rows.filter((r) => r.zuversicht >= 7).length;
    const over67 = rows.filter((r) => r.rentenalter > 67).length;
    const atLeast70 = rows.filter((r) => r.rentenalter >= 70).length;
    const exactly67 = rows.filter((r) => r.rentenalter === 67).length;
    const count = (key, val) => rows.filter((r) => r[key] === val).length;
    const avg = (list) => list.length ? mean(list.map((r) => r.zuversicht)) : 0;
    const engaged = rows.filter((r) => r.beschaeftigt !== "Nein");
    const notEngaged = rows.filter((r) => r.beschaeftigt === "Nein");
    const reform2008 = ageReform(2008);

    const INSIGHT = {
      zuversicht: { big: nf(zMean, 1), label: "von 10 Punkten Zuversicht im Schnitt",
        text: `${lowConf} von ${n} Befragten (${pct(lowConf, n)} %) geben 3 Punkte oder weniger, nur ${highConf} geben 7 oder mehr. ${pct(lowConf, n) > 50 ? "Die Mehrheit traut der gesetzlichen Rente also wenig zu." : "Viele trauen der gesetzlichen Rente wenig zu."}` },
      rentenalter: { big: nf(raMean, 1), label: "Jahre: So alt erwarten die Befragten im Schnitt bei Rentenbeginn zu sein",
        text: `${over67} von ${n} rechnen damit, später als mit 67 in Rente zu gehen, ${atLeast70} sogar erst mit 70 oder später. Nur ${exactly67} tippen genau auf 67, das heute geltende Rentenalter. Der Reformplan ergäbe für den Jahrgang 2008 rund ${nf(reform2008, 1)} Jahre.` },
      beschaeftigt: { big: pct(count("beschaeftigt", "Ja"), n) + " %", label: "beschäftigen sich schon mit der Rente",
        text: `Weitere ${pct(count("beschaeftigt", "Ein bisschen"), n)} % tun es „ein bisschen“, ${pct(count("beschaeftigt", "Nein"), n)} % gar nicht. Für viele ist das Thema noch weit weg.` },
      etf: { big: pct(count("etf", "Ja"), n) + " %", label: "wissen, was ETFs und Aktien sind",
        text: `${pct(count("etf", "Teilweise"), n)} % wissen es teilweise, ${pct(count("etf", "Nein"), n)} % gar nicht. Grundwissen über Geldanlage ist also bei den meisten da.` }
    };

    // Erkenntnisse
    const eMean = avg(engaged), nMean = avg(notEngaged);
    const findings = [
      { val: `${pct(lowConf, n)} %`, text: `geben der gesetzlichen Rente <strong>3 von 10 Punkten oder weniger</strong>. Im Schnitt sind es ${nf(zMean, 1)}.` },
      { val: `${pct(over67, n)} %`, text: `erwarten, <strong>länger als bis 67</strong> zu arbeiten – obwohl heute für sie noch 67 gilt.` },
      eMean < nMean
        ? { val: `${nf(eMean, 1)} <small>vs. ${nf(nMean, 1)}</small>`, text: `Punkte Zuversicht: <strong>Wer sich mit der Rente beschäftigt – auch nur ein bisschen –, ist skeptischer</strong> als wer es noch nicht tut.` }
        : { val: `${nf(eMean, 1)} <small>vs. ${nf(nMean, 1)}</small>`, text: `Punkte Zuversicht bei denen, die sich mit der Rente beschäftigen, gegenüber denen, die es nicht tun.` }
    ];
    findings.forEach((f) => $("#findings").appendChild(h("div", { class: "finding" }, `<p class="finding__val">${f.val}</p><p>${f.text}</p>`)));

    const wrap = $("#dots");
    const layer = h("div", { class: "dots-layer", "aria-hidden": "true" });
    wrap.appendChild(layer);
    const dots = rows.map((r, i) => {
      const b = h("button", { class: "dot", type: "button", "aria-label": `Person ${i + 1}: ${r.alter} Jahre, beschäftigt sich: ${r.beschaeftigt}, ETFs: ${r.etf}, erwartetes Rentenalter ${nf(r.rentenalter, r.rentenalter % 1 ? 1 : 0)}, Zuversicht ${nf(r.zuversicht, r.zuversicht % 1 ? 1 : 0)}` });
      b.style.setProperty("--d", (reduceMotion ? 0 : i * 6) + "ms");
      b.addEventListener("click", () => pick(i));
      b.addEventListener("mouseenter", () => pick(i));
      wrap.appendChild(b);
      return b;
    });

    let mode = "zuversicht", colorBy = "beschaeftigt";

    function pick(i) {
      dots.forEach((d, j) => d.classList.toggle("is-picked", j === i));
      const r = rows[i], p = $("#person");
      p.hidden = false;
      const num = (v) => nf(v, v % 1 ? 1 : 0);
      p.innerHTML = `<h4>Person ${i + 1}</h4><dl>
        <dt>Alter</dt><dd>${r.alter} Jahre</dd>
        <dt>Mit Rente beschäftigt</dt><dd>${r.beschaeftigt}</dd>
        <dt>ETFs bekannt</dt><dd>${r.etf}</dd>
        <dt>Erwartetes Rentenalter</dt><dd>${num(r.rentenalter)}</dd>
        <dt>Zuversicht</dt><dd>${num(r.zuversicht)} / 10</dd></dl>${r.notiz ? `<p class="person__note">${r.notiz}</p>` : ""}`;
    }

    const colorOf = (r) => colorBy === "none" ? "#7452A8" : COLORS[colorBy][r[colorBy]];

    function legend() {
      const ul = $("#legend");
      ul.innerHTML = "";
      if (colorBy === "none") return;
      ORDER[colorBy].forEach((k) => ul.appendChild(h("li", {}, `<i style="background:${COLORS[colorBy][k]}"></i>${k}`)));
    }

    // innerhalb einer Gruppe nach Farbe sortieren, damit Farben Blöcke bilden
    const rank = (r) => colorBy === "none" ? 0 : ORDER[colorBy].indexOf(r[colorBy]);
    const sortIds = (ids) => ids.slice().sort((a, b) => rank(rows[a]) - rank(rows[b]) || a - b);

    function layout() {
      const W = wrap.clientWidth, H = wrap.clientHeight;
      const small = W < 520;
      const gap = 2;
      let d = small ? 16 : 22;
      layer.innerHTML = "";
      layer.appendChild(h("div", { class: "dots__axis" }));
      const pos = new Array(n);
      const place = (ids, cx, slotW, avail) => {
        // Spalten und Punktgröße so wählen, dass der Stapel in den Platz passt
        let dd = d, cols = 1, rowsN = ids.length;
        for (let k = 0; k < 6; k++) {
          const maxRows = Math.max(1, Math.floor(avail / (dd + gap)));
          cols = Math.max(1, Math.ceil(ids.length / maxRows));
          if (cols * (dd + gap) > slotW) dd = Math.max(7, Math.floor(slotW / cols - gap));
          else break;
        }
        rowsN = Math.ceil(ids.length / cols);
        ids.forEach((id, k) => {
          const c = k % cols, rr = Math.floor(k / cols);
          pos[id] = [cx + (c - (cols - 1) / 2) * (dd + gap), H - dd / 2 - 4 - rr * (dd + gap), dd];
        });
        return { top: H - 4 - rowsN * (dd + gap), size: dd };
      };

      if (mode === "zuversicht") {
        const lo = 1, hi = 10, padL = 18, padR = 18;
        const unit = (W - padL - padR) / (hi - lo);
        const x = (v) => padL + (v - lo) * unit;
        for (let v = lo; v <= hi; v++) layer.appendChild(h("span", { class: "dots__tick", style: `left:${x(v)}px` }, String(v)));
        const buckets = {};
        rows.forEach((r, i) => { const v = Math.round(r.zuversicht); (buckets[v] = buckets[v] || []).push(i); });
        // gemeinsame Punktgröße für alle Stapel
        let common = d;
        Object.values(buckets).forEach((ids) => { common = Math.min(common, place(ids, 0, unit * 0.92, H - 40).size); });
        d = common;
        Object.entries(buckets).forEach(([v, ids]) => place(sortIds(ids), x(+v), unit * 0.92, H - 40));
        layer.appendChild(h("div", { class: "dots__mark", style: `left:${x(zMean)}px` }, `<span>Ø ${nf(zMean, 1)}</span>`));
      } else {
        const groups = mode === "rentenalter"
          ? BINS.map((b) => ({ label: b.label, flag: b.flag, ids: rows.map((r, i) => i).filter((i) => b.test(rows[i].rentenalter)) }))
          : ORDER[mode].map((g) => ({ label: g, ids: rows.map((r, i) => i).filter((i) => rows[i][mode] === g) }));
        const G = groups.length, slotW = (W / G) * 0.86;
        const avail = H - (mode === "rentenalter" ? 64 : 20);
        let common = d;
        groups.forEach((g) => { common = Math.min(common, place(g.ids, 0, slotW, avail).size); });
        d = common;
        groups.forEach((g, gi) => {
          const cx = W * ((gi * 2 + 1) / (G * 2));
          const sorted = mode === "rentenalter" || colorBy !== mode ? sortIds(g.ids) : g.ids;
          const res = place(sorted, cx, slotW, avail);
          const cls = G > 4 ? "dots__group dots__group--sm" : "dots__group";
          layer.appendChild(h("div", { class: cls, style: `left:${cx}px;width:${Math.max(60, W / G)}px` }, `<strong>${pct(g.ids.length, n)} %</strong>${g.label}<span class="dots__count"> (${g.ids.length})</span>`));
          if (g.flag) {
            const top = g.flag === "heutiges Recht" ? 0 : 24;
            const label = g.flag === "heutiges Recht" ? "67: heutiges Recht" : `Reformplan Jg. 2008: ${nf(reform2008, 1)}`;
            layer.appendChild(h("div", { class: "dots__flag" + (g.flag === "heutiges Recht" ? "" : " dots__flag--sun"), style: `left:${cx}px;top:${top}px;height:${Math.max(16, res.top - top - 4)}px` }, `<span>${label}</span>`));
          }
        });
      }
      dots.forEach((el, i) => {
        const dd = pos[i][2];
        el.style.width = el.style.height = dd + "px";
        el.style.margin = `-${dd / 2}px 0 0 -${dd / 2}px`;
        el.style.transform = `translate(${pos[i][0]}px, ${pos[i][1]}px)`;
        el.style.backgroundColor = colorOf(rows[i]);
      });
    }

    function setMode(m) {
      mode = m;
      $$(".survey__tabs button").forEach((b) => {
        const on = b.dataset.mode === m;
        b.setAttribute("aria-selected", on);
        b.tabIndex = on ? 0 : -1;
      });
      $("#surveyQ").textContent = QUESTIONS[m];
      const ins = INSIGHT[m];
      $("#insightBig").textContent = ins.big;
      $("#insightLabel").textContent = ins.label;
      $("#insightText").textContent = ins.text;
      if (m === colorBy) { colorBy = m === "etf" ? "beschaeftigt" : "etf"; $("#colorBy").value = colorBy; legend(); }
      layout();
    }

    const tabs = $$(".survey__tabs button");
    tabs.forEach((b, i) => {
      b.addEventListener("click", () => setMode(b.dataset.mode));
      b.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          const j = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
          tabs[j].focus(); setMode(tabs[j].dataset.mode);
        }
      });
    });
    $("#colorBy").addEventListener("change", (e) => { colorBy = e.target.value; legend(); layout(); });

    // Startaufstellung: Gitter, beim Sichtbarwerden fliegen die Punkte in die erste Frage
    const W0 = wrap.clientWidth, c0 = Math.max(6, Math.floor((W0 - 20) / 26));
    dots.forEach((el, i) => {
      el.style.transform = `translate(${W0 / 2 + ((i % c0) - (c0 - 1) / 2) * 26}px, ${40 + Math.floor(i / c0) * 26}px)`;
    });
    legend();
    $("#surveyQ").textContent = QUESTIONS[mode];
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { setMode(mode); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(wrap);
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(layout, 120); });
  }

  /* ---------------- Zeitstrahl ---------------- */
  function initTimeline() {
    const data = window.ZEITSTRAHL, rail = $("#rail"), panel = $("#tlPanel");
    const stops = data.filter((d) => !d.sprung);
    const buttons = [];
    data.forEach((d) => {
      if (d.sprung) {
        rail.appendChild(h("div", { class: "tl-gap", "aria-hidden": "true" }, `<span><strong>${d.titel}</strong>${d.text}</span>`));
        return;
      }
      const idx = buttons.length;
      const b = h("button", { class: "tl-stop", role: "tab", type: "button", id: "tl-" + d.id, "aria-controls": "tlPanel", "aria-selected": "false", tabindex: "-1" },
        `<span class="tl-stop__dot"></span><span class="tl-stop__year">${d.jahr}</span><span class="tl-stop__title">${d.titel}</span>`);
      b.addEventListener("click", () => select(idx, true));
      b.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); select(Math.min(stops.length - 1, idx + 1), true, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); select(Math.max(0, idx - 1), true, true); }
      });
      rail.appendChild(b);
      buttons.push(b);
    });
    const Q = Object.fromEntries(window.QUELLEN.map((q) => [q.nr, q]));
    let cur = 0;
    function select(i, scroll, focus) {
      cur = i;
      const d = stops[i];
      buttons.forEach((b, j) => {
        b.setAttribute("aria-selected", j === i);
        b.tabIndex = j === i ? 0 : -1;
        b.classList.toggle("is-past", j < i);
      });
      if (focus) buttons[i].focus({ preventScroll: true });
      if (scroll) {
        const b = buttons[i];
        rail.scrollTo({ left: b.offsetLeft - rail.clientWidth / 2 + b.offsetWidth / 2, behavior: reduceMotion ? "auto" : "smooth" });
      }
      panel.setAttribute("aria-labelledby", "tl-" + d.id);
      const body = d.liste
        ? `<ul class="tl-list">${d.liste.map((l) => `<li><b>${l.datum}</b><span>${l.text}</span></li>`).join("")}</ul>`
        : d.text.map((p) => `<p>${p}</p>`).join("");
      const src = (d.quellen || []).map((nr) => Q[nr] && Q[nr].url ? `<a href="${Q[nr].url}" target="_blank" rel="noopener">[${nr}]</a>` : `[${nr}]`).join(" ");
      panel.innerHTML = `
        <div>
          <p class="tl-year">${d.jahr}</p>
          <h3>${d.titel}</h3>
          <p class="tl-kurz">${d.kurz}</p>
          ${body}
        </div>
        <div class="tl-side">
          <div class="tl-key"><div class="tl-key__val">${d.kennzahl.wert}</div><div class="tl-key__lbl">${d.kennzahl.label}</div></div>
          <div class="tl-you"><b>Was heißt das für dich?</b><p>${d.fuerDich}</p></div>
          <p class="tl-src">Quellen: ${src}</p>
        </div>`;
      if (!reduceMotion) { panel.classList.remove("is-entering"); void panel.offsetWidth; panel.classList.add("is-entering"); }
      $("#tlCount").textContent = `${i + 1} / ${stops.length}`;
      $("#tlPrev").disabled = i === 0;
      $("#tlNext").disabled = i === stops.length - 1;
    }
    $("#tlPrev").addEventListener("click", () => select(Math.max(0, cur - 1), true));
    $("#tlNext").addEventListener("click", () => select(Math.min(stops.length - 1, cur + 1), true));
    // Ziehen mit der Maus
    let down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; });
    addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; rail.scrollLeft = sl - dx; });
    addEventListener("pointerup", () => { down = false; });
    rail.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    const railLine = () => {
      rail.style.setProperty("--rail-w", rail.scrollWidth + "px");
      rail.classList.toggle("is-end", rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4);
    };
    rail.addEventListener("scroll", railLine, { passive: true });
    addEventListener("resize", railLine);
    railLine();
    select(0, false);
  }

  /* ---------------- Rechner ---------------- */
  function simulate(rate, start, stop, ret, infl, end = 67) {
    const rm = Math.pow(1 + ret / 100, 1 / 12) - 1;
    let bal = 0, paid = 0;
    const pts = [{ age: start, bal: 0, paid: 0 }];
    for (let age = start; age < end; age++) {
      for (let m = 0; m < 12; m++) {
        if (age < stop) { bal += rate; paid += rate; }
        bal *= 1 + rm;
      }
      const defl = infl ? Math.pow(1.02, age + 1 - start) : 1;
      pts.push({ age: age + 1, bal: bal / defl, paid });
    }
    return pts;
  }
  function niceMax(v) {
    if (v <= 0) return 100;
    const p = Math.pow(10, Math.floor(Math.log10(v)));
    const m = v / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
  }
  function initCalc() {
    const iRate = $("#iRate"), iStart = $("#iStart"), iStop = $("#iStop"), iRet = $("#iRet"), iInfl = $("#iInfl");
    const svg = $("#calcChart"), NS = "http://www.w3.org/2000/svg";
    const PRESETS = { frueh: [10, 6, 18, 7], azubi: [50, 18, 67, 5], spaet: [50, 30, 67, 5] };
    const mk = (tag, attrs, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; };

    function draw(pts) {
      svg.innerHTML = "";
      const W = 640, H = 300, L = 64, R = 12, T = 12, B = 30;
      const maxV = niceMax(Math.max(...pts.map((p) => Math.max(p.bal, p.paid))));
      const a0 = pts[0].age, a1 = pts[pts.length - 1].age;
      const x = (a) => L + ((a - a0) / Math.max(1, a1 - a0)) * (W - L - R);
      const y = (v) => H - B - (v / maxV) * (H - T - B);
      for (let k = 0; k <= 4; k++) {
        const v = (maxV / 4) * k;
        svg.appendChild(mk("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: "#DED4E8", "stroke-width": 1 }));
        svg.appendChild(mk("text", { x: L - 8, y: y(v) + 4, "text-anchor": "end" }, v >= 1000 ? nf(v / 1000, v % 1000 ? 1 : 0) + " Tsd." : nf(v)));
      }
      const step = a1 - a0 > 30 ? 10 : 5;
      for (let a = Math.ceil(a0 / step) * step; a <= a1; a += step) {
        svg.appendChild(mk("text", { x: x(a), y: H - 8, "text-anchor": "middle" }, a + " J."));
      }
      const area = (key) => `M${x(a0)},${y(0)} ` + pts.map((p) => `L${x(p.age).toFixed(1)},${y(Math.max(0, p[key])).toFixed(1)}`).join(" ") + ` L${x(a1)},${y(0)} Z`;
      svg.appendChild(mk("path", { d: area("bal"), fill: "#7452A8" }));
      svg.appendChild(mk("path", { d: area("paid"), fill: "#C6B4E5" }));
      const last = pts[pts.length - 1];
      svg.appendChild(mk("circle", { cx: x(last.age), cy: y(last.bal), r: 6, fill: "#EDC06A", stroke: "#2B2340", "stroke-width": 2 }));
    }

    function render() {
      let start = +iStart.value, stop = +iStop.value;
      iStop.min = start + 1;
      if (stop <= start) { stop = start + 1; iStop.value = stop; }
      const rate = +iRate.value, ret = +iRet.value, infl = iInfl.checked;
      $("#oRate").textContent = rate + " €";
      $("#oStart").textContent = start + " Jahren";
      $("#oStop").textContent = stop + " Jahre";
      $("#oRet").textContent = nf(ret, ret % 1 ? 1 : 0) + " %";
      const pts = simulate(rate, start, stop, ret, infl);
      const last = pts[pts.length - 1];
      $("#cTotal").textContent = euro(last.bal);
      $("#cPaid").textContent = euro(last.paid);
      $("#cGain").textContent = (last.bal - last.paid < 0 ? "−" : "") + euro(Math.abs(last.bal - last.paid));
      draw(pts);
      const dur = stop - start;
      const later = start + 10;
      let msg;
      if (later + dur <= 67 || stop === 67) {
        const lStop = stop === 67 ? 67 : later + dur;
        if (later < lStop) {
          const lp = simulate(rate, later, lStop, ret, infl);
          const ll = lp[lp.length - 1];
          msg = `Startest du <strong>10 Jahre später</strong> (mit ${later}), wären es nur <strong>${euro(ll.bal)}</strong> – obwohl du ${euro(last.paid - ll.paid)} weniger einzahlst, fehlen am Ende ${euro(last.bal - ll.bal)}.`;
        }
      }
      if (!msg) msg = `Von ${euro(last.bal)} hast du nur ${euro(last.paid)} selbst eingezahlt – der Rest sind Erträge, die über ${67 - start} Jahre gewachsen sind.`;
      $("#cCompare").innerHTML = msg;
      $$(".presets button").forEach((b) => {
        const p = PRESETS[b.dataset.preset];
        b.classList.toggle("is-on", p[0] === rate && p[1] === start && p[2] === stop && p[3] === ret);
      });
    }
    [iRate, iStart, iStop, iRet, iInfl].forEach((el) => el.addEventListener("input", render));
    $$(".presets button").forEach((b) => b.addEventListener("click", () => {
      const [r, s, st, re] = PRESETS[b.dataset.preset];
      iRate.value = r; iStart.value = s; iStop.min = s + 1; iStop.value = st; iRet.value = re;
      render();
    }));
    render();
  }

  /* ---------------- Fachdossiers ---------------- */
  function initDossiers() {
    const D = window.DOSSIERS, tabsEl = $("#dossierTabs"), panel = $("#dossierPanel");
    const HALT = { "-2": "klare Kritik", "-1": "eher kritisch", "0": "gemischt", "1": "eher dafür", "2": "klare Zustimmung" };
    let cur = 0, cleanup = null;

    const tabs = D.map((d, i) => {
      const b = h("button", { class: "dossier-tab", role: "tab", type: "button", id: "dtab-" + d.id, "aria-controls": "dossierPanel", "aria-selected": "false", tabindex: "-1" },
        `<span class="dossier-tab__no">${i + 1}</span><span class="dossier-tab__title">${d.titel}</span><span class="dossier-tab__by">${d.autorin || "Fachdossier"}</span>`);
      b.addEventListener("click", () => show(i, false));
      b.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          show((i + (e.key === "ArrowRight" ? 1 : -1) + D.length) % D.length, true);
        }
      });
      tabsEl.appendChild(b);
      return b;
    });

    function grafik(g) {
      if (!g) return "";
      let body = "";
      if (g.typ === "balken") {
        const max = Math.max(...g.eintraege.map((e) => e.wert));
        body = `<div class="bars">${g.eintraege.map((e) => `
          <div class="bar"><div class="bar__head"><b>${e.label}</b><span>${e.anzeige}</span></div>
          <div class="bar__track"><div class="bar__fill" data-w="${(e.wert / max) * 100}"></div></div><small>${e.detail}</small></div>`).join("")}</div>`;
      } else if (g.typ === "aufteilung") {
        const cells = Array.from({ length: g.arbeit + g.rente }, (_, k) => `<span class="split__cell ${k < g.arbeit ? "split__cell--work" : "split__cell--rent"}">${k + 1}</span>`).join("");
        body = `<div class="split" role="img" aria-label="${g.arbeit} Monate länger arbeiten, ${g.rente} Monate länger Rente">${cells}</div>
          <div class="split__legend"><span><i class="split__cell--work"></i>${g.arbeit} Monate länger arbeiten</span><span><i class="split__cell--rent"></i>${g.rente} Monate länger Rente</span></div>`;
      } else if (g.typ === "zulage") {
        body = `<label class="slider"><span>Eigenbeitrag pro Monat <output id="zOut">30 €</output></span><input type="range" id="zIn" min="10" max="300" step="5" value="30"></label>
          <dl class="zulage"><div><dt>Du zahlst im Jahr</dt><dd id="zEigen">–</dd></div><div><dt>Der Staat legt drauf</dt><dd id="zStaat">–</dd></div><div><dt>Zusammen</dt><dd id="zSumme">–</dd></div></dl>
          <p class="note" id="zNote"></p>`;
      }
      return `<div class="dossier__visual"><h4>${g.titel}</h4><p>${g.text}</p>${body}${g.notiz ? `<p class="note">${g.notiz}</p>` : ""}</div>`;
    }

    function urteil(u, d) {
      const cols = u.kriterien
        ? `<div class="criteria">${u.kriterien.map((k) => `<div class="criterion"><h5>${k.name}</h5><p class="criterion__rating">${k.bewertung}</p><p>${k.text}</p></div>`).join("")}</div>`
        : `<div class="verdict__cols">
            <div class="verdict__pro"><h4>Das spricht dafür</h4><ul>${u.pro.map((x) => `<li>${x}</li>`).join("")}</ul></div>
            <div class="verdict__con"><h4>Das spricht dagegen</h4><ul>${u.contra.map((x) => `<li>${x}</li>`).join("")}</ul></div>
          </div>`;
      return `<div class="verdict"><h4 class="verdict__title">Unser Urteil</h4><p class="verdict__by">${d.autorin ? "von " + d.autorin : "aus dem Fachdossier"}</p>${cols}<p class="verdict__fazit">${u.fazit}</p></div>`;
    }

    function show(i, focus) {
      cur = i;
      if (cleanup) { cleanup(); cleanup = null; }
      const d = D[i];
      tabs.forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
      if (focus) tabs[i].focus();
      panel.setAttribute("aria-labelledby", "dtab-" + d.id);
      panel.innerHTML = `
        <header class="dossier__head">
          <div>
            <p class="dossier__status">${d.status}</p>
            <h3>${d.titel}</h3>
            <p class="dossier__frage">${d.frage}</p>
            <p class="dossier__kurz">${d.kurz}</p>
          </div>
          <div class="dossier__download">
            <a class="btn btn--download" href="${d.pdf.datei}" download>Dossier als PDF herunterladen</a>
            <p>${d.autorin ? d.autorin + ", " : ""}Stand ${d.stand}<br>PDF, ${d.pdf.groesse}</p>
          </div>
        </header>
        <div class="figures figures--compact">${d.fakten.map((k) => `<div><p class="figures__val">${k.wert}</p><p class="figures__lbl">${k.label}</p></div>`).join("")}</div>
        <div class="fs-grid">
          <div><h4>So funktioniert's</h4><ol class="steps">${d.ablauf.map((t) => `<li><span>${t}</span></li>`).join("")}</ol></div>
          ${grafik(d.grafik)}
        </div>
        <div class="positions">
          <h4>Wer steht wo?</h4>
          <div class="chips" role="group" aria-label="Akteure filtern">
            ${["alle", "Politik", "Verbände", "Wissenschaft"].map((g, k) => `<button type="button" aria-pressed="${k === 0}" data-g="${g}">${g === "alle" ? "Alle" : g}</button>`).join("")}
          </div>
          <div class="posmap">
            <div class="posmap__axis" aria-hidden="true"><span>klare Kritik</span><span>gemischt</span><span>klare Zustimmung</span></div>
            <div class="posmap__field"></div>
          </div>
          <div class="posdetail" aria-live="polite"></div>
        </div>
        ${urteil(d.urteil, d)}`;

      // Balken animieren
      requestAnimationFrame(() => requestAnimationFrame(() => $$(".bar__fill", panel).forEach((f) => (f.style.width = f.dataset.w + "%"))));

      // Zulagen-Rechner (Altersvorsorgedepot)
      const zIn = $("#zIn", panel);
      if (zIn) {
        const calcZ = () => {
          const m = +zIn.value, jahr = m * 12;
          const staat = Math.min(jahr, 360) * 0.5 + Math.max(0, Math.min(jahr, 1800) - 360) * 0.25;
          $("#zOut", panel).textContent = m + " €";
          $("#zEigen", panel).textContent = euro(jahr);
          $("#zStaat", panel).textContent = "+" + euro(staat);
          $("#zSumme", panel).textContent = euro(jahr + staat);
          $("#zNote", panel).textContent = jahr >= 1800
            ? "Ab 150 € im Monat ist die volle Grundzulage von 540 € erreicht – mehr Förderung gibt es nicht."
            : `Pro eingezahltem Euro gibt der Staat im Schnitt ${nf((staat / jahr) * 100)} Cent dazu. Unter 25? Dann kommen einmalig 200 € Bonus hinzu.`;
        };
        zIn.addEventListener("input", calcZ);
        calcZ();
      }

      // Positionslandkarte
      const field = $(".posmap__field", panel), detail = $(".posdetail", panel);
      const pills = d.positionen.map((p, k) => {
        const b = h("button", { class: "pos", type: "button", "aria-pressed": "false" }, p.kurz || p.akteur);
        b.addEventListener("click", () => pick(k));
        field.appendChild(b);
        return b;
      });
      function pick(k) {
        const p = d.positionen[k];
        pills.forEach((b, j) => b.setAttribute("aria-pressed", j === k));
        detail.innerHTML = `<b>${p.akteur}</b><p><em>${p.gruppe}, ${HALT[p.haltung]}.</em> ${p.text}</p>`;
        detail.style.borderLeftColor = p.haltung > 0 ? "var(--good)" : p.haltung < 0 ? "var(--bad)" : "var(--accent-soft)";
      }
      function place() {
        const W = field.clientWidth, rowH = 42, placed = [];
        let rowsN = 1;
        d.positionen.map((p, k) => ({ p, k })).sort((a, b) => a.p.haltung - b.p.haltung).forEach(({ p, k }) => {
          const el = pills[k], w = el.offsetWidth;
          let cx = 0.06 * W + ((p.haltung + 2) / 4) * 0.88 * W;
          cx = Math.max(w / 2, Math.min(W - w / 2, cx));
          const l = cx - w / 2, r = cx + w / 2;
          let row = 0;
          while (placed.some((q) => q.row === row && !(r + 8 < q.l || l - 8 > q.r))) row++;
          placed.push({ row, l, r });
          rowsN = Math.max(rowsN, row + 1);
          el.style.left = cx + "px";
          el.style.top = row * rowH + "px";
        });
        field.style.height = rowsN * rowH + "px";
      }
      $$(".chips button", panel).forEach((b) => b.addEventListener("click", () => {
        $$(".chips button", panel).forEach((x) => x.setAttribute("aria-pressed", x === b));
        const g = b.dataset.g;
        pills.forEach((el, k) => el.classList.toggle("is-dim", g !== "alle" && d.positionen[k].gruppe !== g));
      }));
      place();
      pick(0);
      let rt;
      const onResize = () => { clearTimeout(rt); rt = setTimeout(place, 120); };
      addEventListener("resize", onResize);
      cleanup = () => removeEventListener("resize", onResize);
      if (!reduceMotion) { panel.classList.remove("is-entering"); void panel.offsetWidth; panel.classList.add("is-entering"); }
    }
    show(0, false);
    if (document.fonts) document.fonts.ready.then(() => show(cur, false));
  }

  /* ---------------- Impressionistischer Himmel im Einstieg ---------------- */
  function initPainting() {
    const cv = $("#heroPaint");
    if (!cv || !cv.getContext) return;
    // fester Zufall, damit das Bild bei jedem Besuch gleich aussieht
    const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const SKY = ["#C9B6E8", "#B9A2E0", "#E9B9CB", "#F3D9A4", "#C3D5EC", "#DCCDF2", "#F1C9D4"];
    const SUN = ["#F6DFA0", "#F3CF85", "#F7E6C0", "#EFB9C7"];
    const WATER = ["#8FBDB5", "#7EA9B8", "#9C87C9", "#7C66AE", "#B6D3CC", "#A795D3", "#6F8FB4"];
    let lastW = 0;
    function paint() {
      const box = cv.parentElement.getBoundingClientRect();
      const W = Math.round(box.width), H = Math.round(box.height);
      if (!W || !H || Math.abs(W - lastW) < 40 && cv.height) return;
      lastW = W;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      cv.width = W * dpr; cv.height = H * dpr;
      const ctx = cv.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = rng(1874);
      const pick = (arr) => arr[Math.floor(r() * arr.length)];
      const horizon = H * 0.58, sunX = W * 0.8, sunY = H * 0.24;
      // Grundton
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#E6DCF5"); g.addColorStop(0.55, "#F2E3EA"); g.addColorStop(0.63, "#C9DCD8"); g.addColorStop(1, "#B7A9DA");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const sg = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, W * 0.35);
      sg.addColorStop(0, "rgba(250,228,170,.9)"); sg.addColorStop(1, "rgba(250,228,170,0)");
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
      // weiche Farbflecken als Untermalung
      ctx.filter = "blur(18px)";
      for (let i = 0; i < 26; i++) {
        const x = r() * W, y = r() * H, water = y > horizon;
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = water ? pick(WATER) : pick(SKY);
        ctx.beginPath(); ctx.ellipse(x, y, 60 + r() * 120, 30 + r() * 60, r() * 3, 0, 7); ctx.fill();
      }
      ctx.filter = "none";
      // Pinseltupfer entlang eines ruhigen Strömungsfelds
      ctx.lineCap = "round";
      ctx.filter = "blur(0.6px)";
      const n = Math.min(7000, Math.round((W * H) / 150));
      for (let i = 0; i < n; i++) {
        const x = r() * W, y = r() * H;
        const water = y > horizon;
        const dSun = Math.hypot(x - sunX, (y - sunY) * 1.3) / W;
        let col;
        if (!water) col = dSun < 0.14 + r() * 0.06 ? pick(SUN) : pick(SKY);
        else col = Math.abs(x - sunX) < W * (0.05 + r() * 0.04) && r() < 0.6 ? pick(SUN) : pick(WATER);
        const flow = Math.sin(x / 170 + y / 260) * 0.55 + Math.cos(y / 95) * 0.25;
        const ang = water ? (r() - 0.5) * 0.18 : flow + (r() - 0.5) * 0.5;
        const len = water ? 12 + r() * 20 : 8 + r() * 12;
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.28 + r() * 0.35;
        ctx.lineWidth = water ? 3 + r() * 4 : 5 + r() * 7;
        ctx.beginPath();
        ctx.moveTo(x - Math.cos(ang) * len / 2, y - Math.sin(ang) * len / 2);
        ctx.quadraticCurveTo(x + (r() - 0.5) * 4, y + (r() - 0.5) * 4, x + Math.cos(ang) * len / 2, y + Math.sin(ang) * len / 2);
        ctx.stroke();
      }
      ctx.filter = "none";
      ctx.globalAlpha = 1;
    }
    paint();
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(paint, 200); });
  }

  /* ---------------- Fragen & Antworten ---------------- */
  function initQA() {
    const I = window.INTERVIEW, box = $("#interview");
    if (!I.fragen || !I.fragen.length) {
      box.innerHTML = `<div class="interview__card"><h3>Unser Interview</h3><p>Das Interview wird gerade aufbereitet und folgt in Kürze.</p></div>`;
    } else {
      box.innerHTML = `
        <div class="interview__card">
          <h3>Interview mit ${I.gast}</h3>
          <p>${I.intro}</p>
          <dl class="interview__meta">
            <dt>Gesprächspartner</dt><dd>${I.rolle}</dd>
            ${I.fuehrung ? `<dt>Interview</dt><dd>${I.fuehrung}</dd>` : ""}
            <dt>Stand</dt><dd>${I.datum}</dd>
            <dt>Fragen</dt><dd>${I.fragen.length}</dd>
          </dl>
          <button type="button" class="interview__toggle" id="ivToggle">Alle Antworten aufklappen</button>
          <p class="note" style="margin-top:1.25rem">${I.hinweis || ""}</p>
        </div>
        <div class="interview__list">${I.fragen.map((q, i) => `
          <details class="iv"${i === 0 ? " open" : ""}>
            <summary><span class="iv__no">${i + 1}</span><span>${q.frage}</span></summary>
            <div class="iv__a">${(Array.isArray(q.antwort) ? q.antwort : [q.antwort]).map((p) => `<p>${p}</p>`).join("")}</div>
          </details>`).join("")}
        </div>`;
      const tgl = $("#ivToggle");
      tgl.addEventListener("click", () => {
        const items = $$(".iv", box);
        const open = !items.every((d) => d.open);
        items.forEach((d) => (d.open = open));
        tgl.textContent = open ? "Alle Antworten zuklappen" : "Alle Antworten aufklappen";
      });
    }
    const list = $("#faqList");
    const items = window.FAQ.map((f) => {
      const d = h("details", { class: "faq" }, `<summary>${f.frage}</summary><p>${f.antwort}</p>`);
      list.appendChild(d);
      return { d, f };
    });
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    $("#faqSearch").addEventListener("input", (e) => {
      const q = e.target.value.trim();
      let shown = 0;
      items.forEach(({ d, f }) => {
        const hit = !q || (f.frage + " " + f.antwort).toLowerCase().includes(q.toLowerCase());
        d.hidden = !hit;
        if (hit) shown++;
        const re = q ? new RegExp(`(${esc(q)})`, "gi") : null;
        d.querySelector("summary").innerHTML = re ? f.frage.replace(re, "<mark>$1</mark>") : f.frage;
        d.querySelector("p").innerHTML = re ? f.antwort.replace(re, "<mark>$1</mark>") : f.antwort;
        if (q && hit) d.open = true;
      });
      $("#faqEmpty").hidden = shown > 0;
    });
  }

  function initQuiz() {
    const Q = window.QUIZ, body = $("#quizBody");
    let i = 0, score = 0;
    function render() {
      if (i >= Q.length) {
        $("#quizProgress").textContent = "Geschafft";
        const txt = score === Q.length ? "Alles richtig – du weißt mehr über die Rente als die meisten." : score >= 3 ? "Gut! Ein paar Details findest du oben im Zeitstrahl." : "Kein Problem – genau dafür gibt es diese Seite. Schau dir den Zeitstrahl an und versuch es nochmal.";
        body.innerHTML = `<p class="quiz__score">${score}/${Q.length}</p><p>${txt}</p><button class="btn" type="button" id="quizAgain">Quiz neu starten</button>`;
        $("#quizAgain").addEventListener("click", () => { i = 0; score = 0; render(); });
        return;
      }
      const q = Q[i];
      $("#quizProgress").textContent = `Frage ${i + 1} von ${Q.length}`;
      body.innerHTML = `<p class="quiz__q">${q.frage}</p><div class="quiz__opts">${q.optionen.map((o, k) => `<button type="button" data-k="${k}">${o}</button>`).join("")}</div><div class="quiz__fb" aria-live="polite"></div>`;
      $$(".quiz__opts button", body).forEach((b) => b.addEventListener("click", () => {
        const k = +b.dataset.k, ok = k === q.richtig;
        if (ok) score++;
        $$(".quiz__opts button", body).forEach((x) => {
          x.disabled = true;
          if (+x.dataset.k === q.richtig) x.classList.add("is-right");
          else if (x === b) x.classList.add("is-wrong");
        });
        const fb = $(".quiz__fb", body);
        fb.innerHTML = `<p><strong>${ok ? "Richtig." : "Nicht ganz."}</strong> ${q.erklaerung}</p><button class="btn" type="button">${i === Q.length - 1 ? "Ergebnis zeigen" : "Nächste Frage"}</button>`;
        const next = $(".btn", fb);
        next.addEventListener("click", () => { i++; render(); body.querySelector("button")?.focus(); });
        next.focus();
      }));
    }
    render();
  }

  function initSources() {
    const li = (q) => h("li", { value: q.nr }, q.url ? `<a href="${q.url}" target="_blank" rel="noopener">${q.titel}</a>` : q.titel);
    window.QUELLEN.forEach((q) => $(q.eigen ? "#sourcesOwn" : "#sources").appendChild(li(q)));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initPainting();
    initHero();
    initFigures("#kennzahlen", window.KENNZAHLEN);
    initSeesaw();
    initSurvey();
    initTimeline();
    initCalc();
    initDossiers();
    initQA();
    initQuiz();
    initSources();
  });
})();
