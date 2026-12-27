/* MENS: sezioni Arte, Cinema, Letteratura, Musica e approfondimenti di Scienza.
   Usa gli strumenti condivisi da index.html (window.MX) e i dati in data14.js e data15.js; gli approfondimenti sono in data16-19.js. */
{
const { D, IT, $, esc, store, tr: T, shuffle, LANG, NUMLOC, norm } = window.MX;
let AC = null, OUT = null, playing = null;
/* virgolette della lingua; quelle interne diventano semplici */
const QM = q => ((q = LANG === "de" ? q.replace(/„/g, "‚").replace(/“/g, "‘") : LANG === "en" || LANG === "zh" ? q.replace(/“/g, "‘").replace(/”/g, "’") : q), { en: ["“", "”"], de: ["„", "“"], zh: ["“", "”"], fr: ["«\u00a0", "\u00a0»"] }[LANG] || ["«", "»"]).join(q);
const RTL = document.dir === "rtl";
const ico = n => `<svg class="ico"><use href="#i-${n}"/></svg>`;
const PLAY = `<svg class="pi" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>`, STOP = `<svg class="pi" viewBox="0 0 24 24"><rect x="5.5" y="5.5" width="13" height="13" rx="2"/></svg>`;
const CHECK = `<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>`;
const rnd = a => a[Math.floor(Math.random() * a.length)];
const yearIn = s => { const m = /\d[\d.]*/.exec(String(s).replace(/^.*?(\d)/, "$1")); const n = m ? parseInt(m[0].replace(/\./g, "")) : 0; return /a\.C\./.test(s) ? -n : n; };
const chips = (list, sel, attr) => list.map(([k, n]) => `<button class="chip${k === sel ? " on" : ""}" data-${attr}="${k}">${esc(T(n))}</button>`).join("");
const TI = {
  img: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M4 16l5-5 4 4 2.5-2.5L20 17"/><circle cx="15.5" cy="9" r="1.4"/>',
  brush: '<path d="M14.5 4.5l5 5L11 18H6v-5z"/><path d="M4 20.5h16"/>', people: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.8-4.2 3.8-6 7.5-6s6.700 1.800 7.500 6"/>',
  ask: '<circle cx="12" cy="12" r="9"/><path d="M9.300 9.500a2.700 2.700 0 1 1 3.900 2.400c-.9.500-1.200 1-1.200 2M12 16.800v.1"/>',
  film: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M8 5v14M16 5v14M3.500 9.500H8M3.500 14.500H8M16 9.500h4.500M16 14.500h4.500"/>', time: '<circle cx="12" cy="12" r="8.800"/><path d="M12 7v5.200l3.300 2"/>',
  cam: '<rect x="3" y="8" width="12.500" height="10" rx="2"/><path d="M15.500 11.500l5.500-3v9l-5.500-3"/><circle cx="7" cy="5" r="2"/><circle cx="12" cy="5" r="2"/>', quote: '<path d="M4 5h16v11h-8l-4.500 4v-4H4z"/>',
  book: '<path d="M4 5.500C6.500 4 9.500 4 12 6c2.500-2 5.500-2 8-.5V19c-2.500-1.500-5.500-1.500-8 .5-2.500-2-5.500-2-8-.5zM12 6v13.500"/>', dome: '<path d="M4 20.500V13h16v7.500zM5.500 13c0-6 3-8 6.500-8s6.500 2 6.500 8M12 5V2.500M10.500 20.500V17h3v3.500"/>', cone: '<path d="M3 5h18M5.500 9.500h13M8 14h8M10.500 18.500h3"/>', wave: '<path d="M3 9c3-4 6-4 9 0s6 4 9 0M3 16c3-4 6-4 9 0s6 4 9 0"/>',
  note: '<circle cx="7" cy="17.500" r="2.800"/><circle cx="17" cy="15.500" r="2.800"/><path d="M9.800 17.500V6.500l10-2v11"/>', drum: '<ellipse cx="12" cy="8" rx="8.500" ry="3.500"/><path d="M3.500 8v7.500c0 2 3.800 3.500 8.500 3.500s8.500-1.500 8.500-3.500V8M15 7l6-4.500"/>', orch: '<path d="M3 18a9 9 0 0 1 18 0M7 18a5 5 0 0 1 10 0"/><circle cx="12" cy="18" r="1.200"/>'
};
/* le etichette lunghe (tedesco, arabo) si stringono finché entrano nella scheda */
const fitTabs = () => document.querySelectorAll(".view.on .stabs").forEach(b => { const bs = [...b.children]; b.style.setProperty("--tf", ""); let z = 12.5; while (z > 8.5 && bs.some(x => x.scrollWidth > x.clientWidth)) b.style.setProperty("--tf", (z -= 0.5) + "px"); });
addEventListener("hashchange", () => setTimeout(fitTabs)); addEventListener("resize", fitTabs); setTimeout(fitTabs); if (document.fonts) document.fonts.ready.then(fitTabs);
/* scheletro di una sezione: intestazione, schede in alto e contenuto */
function section(id, color, ink, name, intro, tabs) {
  const box = $("#" + id + "box"), view = $("#v-" + id);
  view.style.setProperty("--sc", color); view.style.setProperty("--scink", ink || "#fff");
  box.innerHTML = `<button class="back" data-go="home">${ico("left")}${esc(T("Esplora"))}</button><div class="hero" style="--c:${color};${ink ? "color:" + ink : ""}"><h1>${esc(T(name))}</h1><p>${esc(T(intro))}</p></div>` +
    `<div class="stabs k${tabs.length}" role="tablist">${tabs.map(([k, n, i]) => `<button data-tab="${k}" role="tab"><svg viewBox="0 0 24 24">${TI[i]}</svg>${esc(T(n))}</button>`).join("")}</div><div class="cxbody"></div>`;
  const body = box.querySelector(".cxbody"), bar = box.querySelector(".stabs");
  let cur = null;
  const show = (k, keep) => {
    const t = tabs.find(x => x[0] === k) || tabs[0]; stopSound(); cur = t[0]; box.classList.toggle("sub", t !== tabs[0]); store.set("tab-" + id, cur);
    bar.querySelectorAll("button").forEach(b => { b.classList.toggle("on", b.dataset.tab === cur); b.setAttribute("aria-selected", b.dataset.tab === cur); });
    const nb = document.createElement("div"); nb.className = "cxbody"; box.querySelector(".cxbody").replaceWith(nb);
    t[3](nb); if (!keep && view.scrollTop > bar.offsetTop) view.scrollTo({ top: bar.offsetTop - 8 });
  };
  bar.addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (b && b.dataset.tab !== cur) show(b.dataset.tab); });
  show(store.get("tab-" + id, tabs[0][0]), true);
  return show;
}
/* gioco veloce: next() restituisce { h (domanda in html), a: [giusta, altre 3], x (spiegazione), end } */
function game(box, next, intro) {
  let ok = 0, tot = 0;
  const ask = () => {
    const q = next(), opts = shuffle(q.a);
    box.innerHTML = `<div class="gm"><p class="gi0">${esc(T(intro))}</p>${q.h}<div class="go">${opts.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join("")}</div><p class="gx" aria-live="polite"></p><div class="gf"><span class="mut">${tot ? esc(T("Giuste {a} su {b}", { a: ok, b: tot })) : ""}</span></div></div>`;
    if (q.ready) q.ready(box);
    box.querySelector(".go").onclick = e => {
      const b = e.target.closest("[data-i]"); if (!b || box.querySelector(".go .ok")) return;
      const good = opts[+b.dataset.i] === q.a[0]; tot++; if (good) ok++; else b.classList.add("no");
      box.querySelectorAll(".go button").forEach((x, i) => { if (opts[i] === q.a[0]) x.classList.add("ok"); });
      box.querySelector(".gx").textContent = q.x;
      box.querySelector(".gf").innerHTML = `<span class="mut">${esc(T("Giuste {a} su {b}", { a: ok, b: tot }))}</span><button class="cbtn">${esc(T("Avanti"))}</button>`;
      box.querySelector(".gf button").onclick = () => { stopSound(); ask(); };
    };
  };
  ask();
}
/* mazzo mescolato: non ripete finché non ha mostrato tutto */
const deck = list => { let d = []; return () => { if (!d.length) d = shuffle(list); return d.pop(); }; };
/* tasto indietro del telefono: chiude il pannello aperto invece di uscire dalla sezione */
let onBack = null;
const openLayer = close => { onBack = close; history.pushState({ layer: 1 }, ""); };
const closeLayer = () => { if (onBack) history.back(); };
addEventListener("popstate", () => { if (onBack) { const f = onBack; onBack = null; f(); } });
addEventListener("keydown", e => { if (e.key === "Escape") closeLayer(); });
addEventListener("hashchange", () => stopSound());

/* ================= ARTE ================= */
const PAL = [["#7d4dff", "#241056"], ["#b5532c", "#3a140a"], ["#1f6f78", "#08262b"], ["#a8782a", "#38240a"], ["#8c1c2c", "#2b070d"], ["#3a5bb5", "#101c42"]];
const ALLW = [...D.works.map((w, i) => ({ ...w, yi: yearIn(IT.works[i].y), cr: i >= 17 && i <= 19 })), ...D.museum.map((w, i) => ({ ...w, yi: yearIn(IT.museum[i].y) }))].sort((a, b) => a.yi - b.yi).map((w, i) => ({ ...w, i, pal: PAL[i % PAL.length] }));
const small = src => src.includes("/m/") ? src.replace(/\.jpg$/, "-s.jpg") : src;
const PERI = [["all", "Tutte", -1e5, 1e5], ["ant", "Antichità e Medioevo", -1e5, 1400], ["rin", "Rinascimento", 1400, 1590], ["bar", "Dal Seicento al Settecento", 1590, 1800], ["ott", "Ottocento", 1800, 1900], ["nov", "Novecento", 1900, 1e5]];
let artP = "all";
const vars = w => `--p1:${w.pal[0]};--p2:${w.pal[1]}`;
/* visore: trascina, pizzica o tocca un dettaglio per avvicinarti */
const VW = document.createElement("div"); VW.className = "vw"; VW.setAttribute("role", "dialog"); VW.setAttribute("aria-label", T("Opera")); document.body.appendChild(VW);
let vwList = [], vwPos = 0;
function openWork(list, pos) { vwList = list; vwPos = pos; const was = VW.classList.contains("on"); VW.classList.add("on"); if (!was) openLayer(() => { VW.classList.remove("on"); VW.innerHTML = ""; }); drawWork(); }
function drawWork() {
  const w = vwList[vwPos]; VW.classList.toggle("noimg", !w.img); VW.style.cssText = vars(w);
  VW.innerHTML = `<div class="vwst"><div class="vwtop"><button data-x aria-label="${esc(T("Chiudi"))}">${ico("x")}</button><span class="nx"><button data-n="-1" aria-label="${esc(T("Opera precedente"))}">${ico("left")}</button><button data-n="1" aria-label="${esc(T("Opera successiva"))}">${ico("right")}</button></span></div>` +
    (w.img ? `<div class="vwim" style="visibility:hidden"><img src="${w.img}" alt="${esc(w.t)}">${w.p.map((p, i) => p[0] == null ? "" : `<button class="vwpin" data-d="${i}" style="left:${p[0]}%;top:${p[1]}%" aria-label="${esc(T("Dettaglio {n}", { n: i + 1 }))}">${i + 1}</button>`).join("")}</div>` : `<div><b>${esc(w.t)}</b>${w.cr ? `<small>${esc(T("Opera protetta da diritti d'autore: qui la raccontiamo senza immagine."))}</small>` : ""}</div>`) +
    `</div><div class="vwinfo"><h2>${esc(w.t)}</h2><div class="m">${esc(w.a)} · ${esc(w.y)}</div><div class="m">${esc(w.w)}</div><p>${esc(w.d)}</p><h3>${esc(T("Guarda bene"))}</h3>${w.p.map((p, i) => `<button class="vwd" data-d="${i}"><i>${i + 1}</i><span>${esc(p[2])}</span></button>`).join("")}</div>`;
  if (w.img) zoomer(VW.querySelector(".vwst"), VW.querySelector(".vwim"), w);
}
VW.addEventListener("click", e => {
  if (e.target.closest("[data-x]")) return closeLayer();
  const n = e.target.closest("[data-n]"); if (n) { vwPos = (vwPos + +n.dataset.n + vwList.length) % vwList.length; return drawWork(); }
  const d = e.target.closest("[data-d]"); if (!d) return;
  const i = +d.dataset.d, was = d.classList.contains("on");
  VW.querySelectorAll("[data-d]").forEach(x => x.classList.toggle("on", !was && +x.dataset.d === i));
  if (VW.zoomTo && vwList[vwPos].img) was ? VW.zoomTo() : VW.zoomTo(vwList[vwPos].p[i][0] == null ? null : vwList[vwPos].p[i]);
});
function zoomer(st, im, w) {
  const img = im.querySelector("img"), pt = new Map(); let W, H, k = 1, x = 0, y = 0, moved = 0, last = 0, d0 = 0;
  const put = an => { im.classList.toggle("an", !!an); const r = st.getBoundingClientRect(), iw = W * k, ih = H * k;
    x = iw <= r.width ? (r.width - iw) / 2 : Math.min(0, Math.max(r.width - iw, x)); y = ih <= r.height ? (r.height - ih) / 2 : Math.min(0, Math.max(r.height - ih, y));
    im.style.transform = `translate(${x}px,${y}px) scale(${k})`; im.style.setProperty("--k", 1 / k); };
  const at = (nk, cx, cy, an) => { nk = Math.max(1, Math.min(7, nk)); x = cx - (cx - x) * nk / k; y = cy - (cy - y) * nk / k; k = nk; put(an); };
  const fit = () => { const r = st.getBoundingClientRect(); if (!r.width || !img.naturalWidth) return; const s = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight); W = img.naturalWidth * s; H = img.naturalHeight * s; im.style.width = W + "px"; im.style.height = H + "px"; k = 1; put(); im.style.visibility = ""; };
  img.complete && img.naturalWidth ? fit() : img.onload = fit;
  if (VW.ro) VW.ro.disconnect(); VW.ro = new ResizeObserver(fit); VW.ro.observe(st);
  VW.zoomTo = p => { const r = st.getBoundingClientRect(); if (!W) return; if (!p) { k = 1; return put(true); } k = Math.max(2.4, Math.min(4, r.width * 2.2 / W)); x = r.width / 2 - W * k * p[0] / 100; y = r.height / 2 - H * k * p[1] / 100; put(true); };
  st.onpointerdown = e => { if (e.target.closest("button")) return; pt.set(e.pointerId, [e.clientX, e.clientY]); st.setPointerCapture(e.pointerId); moved = 0; d0 = 0; };
  st.onpointermove = e => { const o = pt.get(e.pointerId); if (!o) return; const n = [e.clientX, e.clientY], r = st.getBoundingClientRect(); pt.set(e.pointerId, n); moved += Math.abs(n[0] - o[0]) + Math.abs(n[1] - o[1]);
    if (pt.size === 1) { x += n[0] - o[0]; y += n[1] - o[1]; put(); } else { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) at(k * d / d0, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); d0 = d; } };
  st.onpointerup = st.onpointercancel = e => { if (!pt.delete(e.pointerId)) return; d0 = 0; if (e.type === "pointerup" && moved < 8 && !pt.size) { const now = Date.now(), r = st.getBoundingClientRect(); if (now - last < 320) { k > 1.2 ? (k = 1, put(true)) : at(2.8, e.clientX - r.left, e.clientY - r.top, true); last = 0; } else last = now; } };
  st.onwheel = e => { e.preventDefault(); const r = st.getBoundingClientRect(); at(k * Math.exp(-e.deltaY / 400), e.clientX - r.left, e.clientY - r.top); };
}
/* quadretto astratto per gli stili senza immagine */
function painting(i, a, b) {
  let s = (i + 3) * 7919; const r = () => (s = s * 16807 % 2147483647) / 2147483647; let g = `<rect width="100" height="100" fill="${b}"/>`;
  for (let j = 0; j < 6; j++) { const x = r() * 100, y = r() * 100, z = 14 + r() * 32, c = j % 2 ? a : j % 3 ? "#ffffff" : b, o = (.35 + r() * .6).toFixed(2), K = i % 4;
    g += K === 0 ? `<ellipse cx="${x}" cy="${y}" rx="${z}" ry="${z / 2.4}" fill="${c}" opacity="${o}"/>` : K === 1 ? `<rect x="${x - z / 2}" y="${y - z / 2}" width="${z}" height="${z}" fill="${c}" opacity="${o}" transform="rotate(${r() * 40 - 20} ${x} ${y})"/>` : K === 2 ? `<path d="M${x - z / 2} 100L${x} ${y / 1.5}L${x + z / 2} 100Z" fill="${c}" opacity="${o}"/>` : `<circle cx="${x}" cy="${y}" r="${z / 1.8}" fill="${c}" opacity="${o}"/>`; }
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
}
function artMuseum(box) {
  const im = ALLW.filter(w => w.img), day = im[Math.floor(Date.now() / 864e5) * 7 % im.length];
  box.innerHTML = `<button class="featured"><img src="${day.img}" alt=""><span><small>${esc(T("L'opera di oggi"))}</small><b>${esc(day.t)}</b><em>${esc(day.a)} · ${esc(day.y)}</em></span></button><div class="row pf"></div><div class="museum"></div>`;
  box.querySelector(".featured").onclick = () => openWork(ALLW, day.i);
  const draw = () => {
    const P = PERI.find(p => p[0] === artP), L = ALLW.filter(w => w.yi >= P[2] && w.yi < P[3]);
    box.querySelector(".pf").innerHTML = chips(PERI, artP, "p");
    box.querySelector(".museum").innerHTML = L.map((w, i) => `<button class="mcard" data-w="${i}">${w.img ? `<img src="${small(w.img)}" alt="" loading="lazy">` : `<span class="ph" style="${vars(w)}">${esc(w.t)}</span>`}<b>${esc(w.t)}</b><small>${esc(w.a)} · ${esc(w.y)}</small></button>`).join("");
    box.querySelector(".museum").onclick = e => { const b = e.target.closest("[data-w]"); if (b) openWork(L, +b.dataset.w); };
  };
  box.querySelector(".pf").onclick = e => { const b = e.target.closest("[data-p]"); if (b) { artP = b.dataset.p; const l = box.querySelector(".pf").scrollLeft; draw(); box.querySelector(".pf").scrollLeft = l; } };
  draw();
}
function artStyles(box) {
  box.innerHTML = `<p class="note">${esc(T("In ordine di tempo. Tocca uno stile per scoprire da che cosa si riconosce."))}</p><div class="acc">` + D.art.map((m, i) => `<details name="stili"><summary>${m.mi || m.img ? `<img class="athm" src="${m.mi || m.img}" alt="" loading="lazy">` : `<span class="athm">${painting(i, m.c[0], m.c[1])}</span>`}<span><span class="y">${esc(m.y)}</span><b>${esc(m.n)}</b><small>${esc(m.who)}</small></span></summary><div class="in"><p>${esc(m.d)}</p>${para(m.x)}<div class="hint"><b>${esc(T("Come riconoscerlo"))}</b>${esc(m.h)}</div></div></details>`).join("") + `</div>` + terms("Le tecniche", D.artTech);
}
/* edifici famosi: un piccolo disegno per ogni tipo di costruzione */
const BD = { gr: '<path d="M4 17h24M5 14h22M4 11l12-7 12 7zM8 14v-3M8 17v7M13 17v7M19 17v7M24 17v7M4 27h24M6 24h20"/>', ar: '<path d="M4 27V12c0-3 5-6 12-6s12 3 12 6v15zM4 17h24M4 12h24M8 27v-5a2 2 0 0 1 4 0v5M14 27v-5a2 2 0 0 1 4 0v5M20 27v-5a2 2 0 0 1 4 0v5"/>', do: '<path d="M4 27V17h24v10zM6 17C6 9 10 6 16 6s10 3 10 11M16 6V3M11 17c0-6 2-9 5-11M21 17c0-6-2-9-5-11M14 27v-5h4v5"/>', is: '<path d="M5 27V5l1.500-2L8 5v22M24 27V5l1.500-2L27 5v22M10 27V16h12v11M10 16c0-5 4-5 6-9 2 4 6 4 6 9M14 27v-4c0-2 2-2 2-3 0 1 2 1 2 3v4M3 27h26"/>', go: '<path d="M5 27V9l3-6 3 6v18M21 27V9l3-6 3 6v18M11 14l5-5 5 5M11 27h10M14 27v-6c0-2 2-2 2-4 0 2 2 2 2 4v6M16 12.500v.1M8 13v4M24 13v4"/>', pa: '<path d="M3 27V13h26v14zM12 13l4-6 4 6M3 20h26M7 27v-4M7 18v-2M12 18v-2M20 18v-2M25 18v-2M25 27v-4M14 27v-5h4v5"/>', fe: '<path d="M16 2v5M14.500 7h3M15 7c0 9-3 15-8 20M17 7c0 9 3 15 8 20M12.500 18h7M10.500 22h11M12 27c0-5 8-5 8 0"/>', mo: '<path d="M3 11h20v5H3zM9 16h20v6H9zM6 22h14v5H6zM7 11v5M12 11v5M17 11v5M14 16v6M19 16v6M24 16v6"/>', ve: '<path d="M3 26h26M5 23c0-8 3-13 9-16 1 6-1 12-5 16M13 23c0-7 3-11 8-14 1 6 0 10-4 14M21 23c0-5 2-8 6-10 1 5 0 8-3 10M3 23h26"/>' };
const artBuild = box => { box.innerHTML = `<p class="note">${esc(T("Dal Partenone ai musei di titanio: tocca un edificio per scoprire come è stato costruito e perché conta."))}</p><div class="acc">${D.buildings.map(b => `<details name="edifici"><summary><span class="athm bd"><svg viewBox="0 0 32 32">${BD[b.k]}</svg></span><span><span class="y">${esc(b.y)}</span><b>${esc(b.n)}</b><small>${esc(b.p)}</small></span></summary><div class="in"><small>${esc(b.a)}</small><p>${esc(b.d)}</p></div></details>`).join("")}</div>`; };
let artWho = "all";
const initials = n => n.replace(/\(.*?\)/g, "").split(/[\s·]+/).filter(x => /^\p{Lu}/u.test(x)).slice(0, 2).map(x => x[0]).join("") || n.slice(0, 1);
const moreX = x => x ? `<details class="mo"><summary>${esc(T("Leggi di più"))}</summary><p>${esc(x)}</p></details>` : "";
const para = x => x ? `<p>${esc(x)}</p>` : "";
const terms = (title, L) => L ? `<h2 class="cxh">${esc(T(title))}</h2><div class="figs">${L.map(([n, d]) => `<div class="fig"><h3>${esc(n)}</h3><p>${esc(d)}</p></div>`).join("")}</div>` : "";
const person = (p, i, av) => `<div class="pp"><${av ? "button" : "span"} class="av"${av || ""}>${p.img ? `<img src="${small(p.img)}" alt="" loading="lazy">` : esc(initials(p.n))}</${av ? "button" : "span"}><div><span class="y">${esc(p.y)}</span><h3>${esc(p.n)}</h3>${p.k ? `<span class="k">${esc(p.k)}</span>` : ""}<p>${esc(p.d)}</p>${moreX(p.x)}</div></div>`;
function artPeople(box) {
  const key = s => norm(String(s).split(" ")[0]);
  const L = D.artists.map((a, i) => { const K = key(IT.artists[i].n), w = ALLW.find(w => w.img && key(w.ita) === K); return { ...a, wk: w, img: w && w.img, yi: yearIn(IT.artists[i].y) }; }).sort((a, b) => a.yi - b.yi);
  const draw = () => { box.innerHTML = `<div class="row">${chips([["all", "Tutti"], ["it", "Italiani"], ["w", "Dal mondo"]], artWho, "a")}</div><div class="ppl">${L.filter(a => artWho === "all" || (artWho === "w") === !!a.w).map((a, i) => person(a, i, a.wk ? ` data-w="${a.wk.i}" aria-label="${esc(a.wk.t)}"` : "")).join("")}</div>`; };
  box.onclick = e => { const c = e.target.closest("[data-a]"), w = e.target.closest("[data-w]"); if (c) { artWho = c.dataset.a; draw(); } else if (w) openWork(ALLW, +w.dataset.w); };
  draw();
}
function artGame(box) {
  const P = ALLW.filter(w => w.img && w.yi >= 1280), next = deck(P);
  game(box, () => { const w = next(), oth = [...new Set(P.slice().sort((a, b) => Math.abs(a.yi - w.yi) - Math.abs(b.yi - w.yi)).map(x => x.a))].filter(a => a !== w.a).slice(0, 7);
    return { h: `<img class="gim" src="${w.img}" alt=""><div class="gq">${esc(T("Di chi è quest'opera?"))}</div>`, a: [w.a, ...shuffle(oth).slice(0, 3)], x: w.t + " · " + w.y + ". " + w.d }; }, "Guarda lo stile, i colori e la luce prima di rispondere.");
}
{ const itN = new Map(); D.works.forEach((w, i) => itN.set(w.a, IT.works[i].a)); D.museum.forEach((w, i) => itN.set(w.a, IT.museum[i].a)); ALLW.forEach(w => w.ita = itN.get(w.a)); }
section("arte", "#7d4dff", "", "Arte", "Un piccolo museo da guardare da vicino: tocca un'opera, avvicinati e scopri i dettagli che di solito sfuggono.", [["museo", "Museo", "img", artMuseum], ["stili", "Stili", "brush", artStyles], ["artisti", "Artisti", "people", artPeople], ...(D.buildings ? [["edifici", "Edifici", "dome", artBuild]] : []), ["gioco", "Di chi è?", "ask", artGame]]);

/* ================= CINEMA ================= */
const GC = { d: ["#5b3a8c", "#1f1238"], c: ["#d98a1e", "#6b3505"], r: ["#d63a7a", "#5e0f35"], g: ["#37474f", "#0d1417"], a: ["#1f8a5b", "#07321f"], f: ["#2f6bf0", "#0a1a4d"], w: ["#c0622d", "#4a1d08"], s: ["#6b6b3a", "#232310"], m: ["#12a3a8", "#06393d"] };
const GI = { d: '<path d="M5 5h14v7a7 7 0 0 1-14 0zM9 9.500h.1M15 9.500h.1M9 15c2-1.500 4-1.500 6 0"/>', c: '<path d="M5 5h14v7a7 7 0 0 1-14 0zM9 9.500h.1M15 9.500h.1M9 13.500c2 1.800 4 1.800 6 0"/>', r: '<path d="M12 20S4 15 4 9.500A4 4 0 0 1 12 8a4 4 0 0 1 8 1.500C20 15 12 20 12 20z"/>', g: '<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5.500 5.500"/>', a: '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>', f: '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10.500" ry="3.600" transform="rotate(-20 12 12)"/>', w: '<path d="M2.500 15c3 2.500 16 2.500 19 0M6.500 15c0-6 1.500-8.500 3-8.500S11 8 12 8s1-1.500 2.500-1.500 3 2.500 3 8.500"/>', s: '<path d="M12 3l7.500 3v6c0 4.500-3.500 7.500-7.500 9-4-1.500-7.500-4.500-7.500-9V6z"/>', m: '<path d="M12 3.500l2.500 5.500 6 .700-4.500 4 1.300 6L12 16.700 6.700 19.700l1.300-6-4.500-4 6-.700z"/>' };
const FILMS = D.mustWatch.map(([t, y, dir, g, d, x], i) => ({ t, y, dir, g: IT.mustWatch[i][3], d, x, i }));
const seenF = () => store.get("seen", []);
const setSeen = (i, on) => { const s = seenF().filter(x => x !== i); if (on) s.push(i); store.set("seen", s); };
const posterStyle = f => `--g1:${GC[f.g][0]};--g2:${GC[f.g][1]}`;
const poster = (f, tag = "button", at = "") => `<${tag} class="poster${tag === "button" && seenF().includes(f.i) ? " seen" : ""}" style="${posterStyle(f)}"${at}><svg class="gi" viewBox="0 0 24 24">${GI[f.g]}</svg><b>${esc(f.t)}</b><small>${f.y}</small>${tag === "button" && seenF().includes(f.i) ? `<span class="ck">${CHECK}</span>` : ""}</${tag}>`;
const SH = document.createElement("div"); SH.className = "shd"; SH.style.setProperty("--sc", "#ef427c"); document.body.appendChild(SH);
SH.addEventListener("click", e => { if (e.target === SH) closeLayer(); });
function openFilm(f, again) {
  const was = SH.classList.contains("on"); SH.classList.add("on");
  if (!was) openLayer(() => { SH.classList.remove("on"); if (cinDraw) cinDraw(); });
  const s = seenF().includes(f.i);
  SH.innerHTML = `<div class="shbox${was ? "" : " in"}" role="dialog" aria-label="${esc(f.t)}">${poster(f, "div")}<div><h2>${esc(f.t)}</h2><div class="m">${f.y} · ${esc(f.dir)}</div><div class="m">${esc(D.genres[f.g])}</div></div><p class="w">${esc(f.d)}</p>${f.x ? `<p class="w">${esc(f.x)}</p>` : ""}<div class="bt"><button class="cbtn" data-s>${esc(T(s ? "Visto" : "Segna come visto"))}</button>${again ? `<button class="cbtn alt" data-r>${ico("shuffle")}${esc(T("Un altro"))}</button>` : ""}<button class="cbtn alt" data-x>${esc(T("Chiudi"))}</button></div></div>`;
  SH.querySelector("[data-s]").onclick = () => { setSeen(f.i, !s); openFilm(f, again); };
  SH.querySelector("[data-x]").onclick = closeLayer; if (again) SH.querySelector("[data-r]").onclick = again;
}
let cinG = "all", cinDraw = null;
function cinFilms(box) {
  const inG = f => cinG === "all" || (cinG === "new" ? !seenF().includes(f.i) : f.g === cinG);
  const pick = () => { const L = FILMS.filter(f => inG(f)), n = L.filter(f => !seenF().includes(f.i)); if (L.length) openFilm(rnd(n.length ? n : L), pick); };
  box.innerHTML = `<div class="tonight"><h2>${esc(T("Che film guardo stasera?"))}</h2><p>${esc(T("Scegli un genere qui sotto e lascia fare al caso: proponiamo prima quelli che non hai visto."))}</p><div><button class="cbtn">${ico("shuffle")}${esc(T("Scegli per me"))}</button></div></div><div class="row"></div><p class="note"></p><div class="cxbar"><i></i></div><div class="posters"></div>`;
  box.querySelector(".tonight button").onclick = pick;
  const row = box.querySelector(".row");
  cinDraw = () => {
    if (!box.isConnected) return; const L = FILMS.filter(inG).sort((a, b) => a.y - b.y), n = seenF().length, sl = row.scrollLeft;
    row.innerHTML = chips([["all", "Tutti"], ["new", "Da vedere"]], cinG, "g") + Object.keys(D.genres).map(k => `<button class="chip${k === cinG ? " on" : ""}" data-g="${k}">${esc(D.genres[k])}</button>`).join(""); row.scrollLeft = sl;
    box.querySelector(".note").textContent = T("Ne hai visti {n} su {m}", { n, m: FILMS.length }); box.querySelector(".cxbar i").style.width = n / FILMS.length * 100 + "%";
    box.querySelector(".posters").innerHTML = L.map(f => poster(f, "button", ` data-f="${f.i}"`)).join("");
  };
  row.onclick = e => { const b = e.target.closest("[data-g]"); if (b) { cinG = b.dataset.g; cinDraw(); } };
  box.querySelector(".posters").onclick = e => { const b = e.target.closest("[data-f]"); if (b) openFilm(FILMS[+b.dataset.f]); };
  cinDraw();
}
function cinStory(box) {
  box.innerHTML = `<div class="reel">${D.cinema.map(c => `<article class="frame"><span class="y">${esc(c.y)}</span><h2>${esc(c.n)}</h2><p>${esc(c.d)}</p>${para(c.x)}<div class="ks">${c.k.map(x => `<span>${esc(x)}</span>`).join("")}</div></article>`).join("")}</div><div class="pn"><button data-s="-1" aria-label="${esc(T("Precedente"))}">${ico("left")}</button><button data-s="1" aria-label="${esc(T("Successivo"))}">${ico("right")}</button></div><h2 class="cxh">${esc(T("Il cinema italiano"))}</h2><div class="disc cin">${D.italianCinema.map(d => `<div><span class="y">${esc(d.y)}</span><h3>${esc(d.n)}</h3><p>${esc(d.d)}</p></div>`).join("")}</div>`;
  const r = box.querySelector(".reel"); box.querySelector(".pn").onclick = e => { const b = e.target.closest("[data-s]"); if (b) r.scrollBy({ left: +b.dataset.s * (RTL ? -1 : 1) * (r.firstElementChild.getBoundingClientRect().width + 14), behavior: "smooth" }); };
}
const cinDirs = box => { box.innerHTML = `<div class="ppl">${D.directors.map((p, i) => ({ ...p, yi: yearIn(IT.directors[i].y) })).sort((a, b) => a.yi - b.yi).map(p => person(p)).join("")}</div>`; };
/* scena disegnata per spiegare le inquadrature: il riquadro si stringe sullo stesso personaggio */
const COWBOY = `<g stroke-linecap="round" stroke-linejoin="round"><ellipse cx="214" cy="162.500" rx="17" ry="2.200" fill="#5a2c10" opacity=".5"/>
<path d="M208.500 124l-3.500 36M219.500 124l3.500 36" stroke="#2f4468" stroke-width="7.500" fill="none"/><path d="M205.200 153l-.7 7.500h-4M222.800 153l.7 7.500h4" stroke="#3b2010" stroke-width="5" fill="none"/>
<path d="M205 99c5-2.500 13-2.500 18 0l2.500 26h-23z" fill="#8c2f22"/><path d="M205.500 99.500l-5.500 12 2.500 11M222.500 99.500l6 12.500-1.500 11" stroke="#8c2f22" stroke-width="5.200" fill="none"/>
<path d="M209.500 98l4.500 27 4.500-27z" fill="#e8dcc4"/><path d="M208 97.500c3 4 9 4 12 0l-6 7z" fill="#d9a441"/>
<path d="M202.500 122.500h23v3.800h-23z" fill="#3b2010"/><rect x="212" y="122.600" width="4" height="3.500" rx=".6" fill="#d9b65a"/>
<path d="M203.800 124.500h5l-.9 9.500h-3.200z" fill="#5a3218"/><path d="M204.700 125.700h3.200l-.6 6h-2z" fill="none" stroke="#c99a5a" stroke-width=".25" stroke-dasharray=".5 .4"/><path d="M205.200 125l-.5-3.800c0-.9 2.800-1 3-.1l.3 3.900z" fill="#e6d3ad"/><circle cx="206.300" cy="122.700" r=".45" fill="#8a6a3a"/><path d="M208 123.800h2.200v1h-2z" fill="#7d8794"/>
<circle cx="202.600" cy="123" r="2.200" fill="#d79a6b"/><circle cx="227" cy="123.500" r="2.300" fill="#d79a6b"/>
<rect x="211.500" y="94" width="5" height="5" fill="#c4875a"/><ellipse cx="214" cy="90.500" rx="5.600" ry="6.700" fill="#dca273"/>
<path d="M210.300 88.200c1-.7 2.200-.6 3 0M214.800 88.200c.9-.6 2.100-.7 3 0" stroke="#3a2412" stroke-width=".7" fill="none"/><ellipse cx="211.800" cy="89.800" rx="1" ry=".62" fill="#fff"/><ellipse cx="216.300" cy="89.800" rx="1" ry=".62" fill="#fff"/><circle cx="212" cy="89.800" r=".5" fill="#2b4a63"/><circle cx="216.500" cy="89.800" r=".5" fill="#2b4a63"/>
<path d="M214 90.200l-.6 2.300h1.200" stroke="#b9764a" stroke-width=".4" fill="none"/><path d="M211 93.900c1.500-1.100 4.500-1.100 6 0" stroke="#3a2412" stroke-width="1" fill="none"/><path d="M212.600 95.200h2.800" stroke="#9c5a3a" stroke-width=".4"/><path d="M209.300 91.500l.8 1.300M218.700 91.500l-.8 1.300" stroke="#b9764a" stroke-width=".25"/>
<path d="M201 85.500c4 2.600 22 2.600 26 0-3-.3-5.500-1-6.500-1.700l-1.300-5.300c-1.700-1.500-3.300.4-5.200.4s-3.500-1.900-5.200-.4l-1.300 5.300c-1 .700-3.500 1.400-6.500 1.700z" fill="#5a3218"/><path d="M207.600 83.300c3.500 1.100 9.300 1.100 12.800 0" stroke="#2b170a" stroke-width="1.200" fill="none"/></g>`;
const SCENE = `<defs><linearGradient id="cxsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5c8fc0"/><stop offset="1" stop-color="#fbd9a0"/></linearGradient></defs><rect width="320" height="180" fill="url(#cxsky)"/><circle cx="70" cy="58" r="13" fill="#fff3cf"/>
<path d="M0 112V72h12l4-14h26l5 20h22l5 34zM112 112l6-44h7l2-16h22l3 22h9l5 38zM252 112l4-30h20l3-16h28l5 24h8v22z" fill="#c26a3d"/><path d="M0 112V72h12l4-14h8l-4 54zM112 112l6-44h7l2-16h8l-6 60zM252 112l4-30h20l3-16h9l-7 46z" fill="#a4502b"/>
<path d="M0 108q80-9 160 0t160 0v72H0z" fill="#e0a562"/><path d="M0 128q90-10 180 0t140-2v54H0z" fill="#cf8d4b"/><path d="M96 180q60-46 92-70h10q-24 30-30 70z" fill="#e8bd84" opacity=".7"/>
<g stroke="#4c7a45" stroke-width="5" stroke-linecap="round" fill="none"><path d="M38 150v-32M38 136h-9v-9M38 130h8v-8"/><path d="M292 134v-18M292 126h-6v-5" stroke-width="3.400"/></g>
<g><path d="M238 116v-18h34v18z" fill="#8a5a34"/><path d="M234 99l21-10 21 10z" fill="#5a3218"/><path d="M251 116v-10h7v10z" fill="#2b170a"/><path d="M242 103h5v5h-5zM262 103h5v5h-5z" fill="#ffd98a"/></g>${COWBOY}`;
let shotI = 0;
function cinCraft(box) {
  const mini = `<rect width="260" height="40" fill="#bfe0f2"/><rect y="38" width="260" height="30" fill="#8fbf7a"/><path d="M20 38l18-20 18 20zM70 38l12-14 12 14zM190 38l20-24 20 24z" fill="#7a8fb0"/><rect x="118" y="22" width="24" height="18" fill="#d9764a"/><path d="M115 23l15-11 15 11z" fill="#8c3a22"/><circle cx="168" cy="30" r="8" fill="#4c8a45"/><rect x="167" y="34" width="2.500" height="8" fill="#6b4a2a"/>`;
  const man = x => `<g transform="translate(${x} 0)"><circle cx="0" cy="28" r="4.500" fill="#dca273"/><path d="M-4.500 34h9l1.500 12h-12z" fill="#2f4468"/><path d="M-3 46v9M3 46v9" stroke="#222" stroke-width="3"/></g>`;
  const art = { pan: `<g class="pan">${mini}${man(100)}</g>`, dolly: `<g class="dolly">${mini}<g transform="translate(80 0)"></g><g transform="translate(192 0)"><rect y="38" width="100" height="30" fill="#8fbf7a"/><rect width="100" height="40" fill="#bfe0f2"/></g></g>${man(56)}`, zoom: `<g class="zoom">${mini.replace(/M190.*?z/, "")}${man(56)}</g>`, cut: `<rect width="112" height="66" fill="#d9c9a8"/><ellipse cx="56" cy="42" rx="34" ry="11" fill="#fff"/><ellipse cx="56" cy="40" rx="26" ry="7" fill="#d9764a"/><path d="M44 22q4-6 0-11M56 22q4-6 0-11M68 22q4-6 0-11" stroke="#fff" stroke-width="2" fill="none"/><g class="cut"><rect width="112" height="66" fill="#6f7f92"/><circle cx="56" cy="36" r="21" fill="#dca273"/><path d="M36 30q20-26 40 0l-4-14q-16-10-32 0z" fill="#3a2412"/><circle cx="49" cy="35" r="2" fill="#222"/><circle cx="63" cy="35" r="2" fill="#222"/><path d="M50 47h12" stroke="#7a3a22" stroke-width="2"/></g>`, long: `<g class="long">${mini}${man(80)}${man(152)}</g>` };
  box.innerHTML = `<h2 class="cxh" style="margin-top:4px">${esc(T("Le inquadrature"))}</h2><p class="note">${esc(T("Stessa scena, stesso personaggio: cambia solo quanto ci avviciniamo. Trascina la barra."))}</p><div class="setv"><svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(T("Un cowboy davanti a una fattoria"))}">${SCENE}</svg><span></span></div><input class="cxr" type="range" min="0" max="${D.shots.length - 1}" step="1" aria-label="${esc(T("Distanza dell'inquadratura"))}"><div class="setd"></div><h2 class="cxh">${esc(T("I movimenti e il montaggio"))}</h2><div class="mvs">${D.moves.map(([k, n, d]) => `<div class="mv"><svg viewBox="0 0 112 66" aria-hidden="true">${art[k]}</svg><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div></div>`).join("")}</div>${terms("Chi fa un film", D.crew)}`;
  const sv = box.querySelector(".setv svg"), rg = box.querySelector(".cxr"); let cur = D.shots[shotI].z.slice(), raf = 0;
  const vb = z => sv.setAttribute("viewBox", `${z[0]} ${z[1]} ${z[2]} ${z[2] * 9 / 16}`);
  const set = an => { const s = D.shots[shotI], from = cur.slice(), to = s.z, t0 = performance.now(); box.querySelector(".setv span").textContent = s.n;
    box.querySelector(".setd").innerHTML = `<h3>${esc(s.n)}</h3><p>${esc(s.d)}</p><small>${esc(T("Per esempio: {x}", { x: s.e }))}</small>`; cancelAnimationFrame(raf); if (!an) { cur = to.slice(); return vb(cur); }
    const step = t => { const p = Math.min(1, (t - t0) / 650), e = 1 - (1 - p) ** 3, w = from[2] * (to[2] / from[2]) ** e, q = from[2] === to[2] ? e : (from[2] - w) / (from[2] - to[2]); cur = [from[0] + (to[0] - from[0]) * q, from[1] + (to[1] - from[1]) * q, w]; vb(cur); if (p < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  rg.value = shotI; rg.oninput = () => { shotI = +rg.value; set(true); }; set();
}
function cinQuotes(box) {
  const next = deck(D.quotes);
  game(box, () => { const [q, i] = next(), f = FILMS[i], oth = shuffle([...new Set(D.quotes.map(x => FILMS[x[1]]))].filter(x => x !== f)).slice(0, 3);
    return { h: `<div class="gq">${QM(esc(q))}</div>`, a: [f.t, ...oth.map(x => x.t)], x: f.t + " · " + f.y + " · " + f.dir + ". " + f.d }; }, "Da quale film viene questa battuta?");
}
section("cinema", "#ef427c", "", "Cinema", "I film da vedere almeno una volta, chi li ha fatti e i trucchi del mestiere per guardarli con occhi nuovi.", [["film", "Film", "film", cinFilms], ["storia", "Storia", "time", cinStory], ["registi", "Registi", "people", cinDirs], ["set", "Sul set", "cam", cinCraft], ["frasi", "Battute", "quote", cinQuotes]]);

/* ================= LETTERATURA ================= */
let bkF = "all", bkS = null;
const BK = D.books.map((b, i) => ({ ...b, id: IT.books[i].t }));
function litShelf(box) {
  const read = () => store.get("read", []); let L = [];
  box.innerHTML = `<div class="row"></div><div class="shelf"></div><div class="bcard"></div><p class="note" style="margin-top:14px"></p><div class="cxbar"><i></i></div>`;
  const sh = box.querySelector(".shelf"), bc = box.querySelector(".bcard");
  const card = () => {
    const b = L.find(x => x.id === bkS) || L[0]; if (!b) { bc.style.display = "none"; return; } bc.style.display = ""; bkS = b.id; const on = read().includes(b.id), i = L.indexOf(b);
    sh.querySelectorAll(".spine").forEach((s, j) => s.classList.toggle("on", j === i)); bc.style.setProperty("--bc", b.c);
    bc.innerHTML = `<span class="y">${esc(b.y)} · ${esc(b.a)}</span><h2>${esc(b.t)}</h2><p>${esc(b.d)}</p>${para(b.x)}<div class="pn" style="justify-content:flex-start;align-items:center;margin:8px 0 0"><button data-m="-1" aria-label="${esc(T("Libro precedente"))}">${ico("left")}</button><button data-m="1" aria-label="${esc(T("Libro successivo"))}">${ico("right")}</button></div><div><button class="cbtn${on ? "" : " alt"}" data-r style="${on ? "" : "background:var(--bg)"}">${esc(T(on ? "Letto" : "L'ho letto"))}</button></div>`;
    const n = read().length; box.querySelector(".note").textContent = T("Ne hai letti {n} su {m}", { n, m: BK.length }); box.querySelector(".cxbar i").style.width = n / BK.length * 100 + "%";
  };
  const draw = () => {
    L = BK.filter(b => bkF === "all" || (bkF === "it" ? b.it : bkF === "w" ? !b.it : !read().includes(b.id)));
    box.querySelector(".row").innerHTML = chips([["all", "Tutti"], ["it", "Italiani"], ["w", "Dal mondo"], ["new", "Da leggere"]], bkF, "b");
    sh.innerHTML = L.map((b, i) => `<button class="spine" data-i="${i}" style="--bc:${b.c};height:${196 + (b.id.length * 37) % 54}px" aria-label="${esc(b.t)}, ${esc(b.a)}"><span>${esc(LANG === "zh" ? b.t.replace(/[《》·]/g, "") : b.t)}</span><small>${esc(LANG === "zh" ? b.a.split("·").slice(-1)[0] : b.a.split(" ").slice(-1)[0])}</small></button>`).join(""); card();
  };
  const reveal = () => { const on = sh.querySelector(".on"); if (on) sh.scrollTo({ left: on.offsetLeft - sh.offsetLeft - sh.clientWidth / 2 + 26, behavior: "smooth" }); };
  box.querySelector(".row").onclick = e => { const b = e.target.closest("[data-b]"); if (b) { bkF = b.dataset.b; bkS = null; draw(); sh.scrollLeft = 0; } };
  sh.onclick = e => { const b = e.target.closest("[data-i]"); if (b) { bkS = L[+b.dataset.i].id; card(); } };
  bc.onclick = e => { const m = e.target.closest("[data-m]"); if (m) { const i = L.findIndex(x => x.id === bkS) + +m.dataset.m; if (L[i]) { bkS = L[i].id; card(); reveal(); } } else if (e.target.closest("[data-r]")) { const r = read(); store.set("read", r.includes(bkS) ? r.filter(x => x !== bkS) : [...r, bkS]); card(); } };
  if (bkS == null) bkS = "Divina Commedia"; draw(); requestAnimationFrame(reveal);
}
function litIncipit(box) {
  const next = deck(D.incipit.map((q, i) => ({ q: q[0], b: BK.find(b => b.id === IT.incipit[i][1]) })).filter(x => x.b));
  game(box, () => { const { q, b } = next(), oth = shuffle(BK.filter(x => x !== b).sort((x, y) => Math.abs(x.n - b.n) - Math.abs(y.n - b.n)).slice(0, 12)).slice(0, 3);
    return { h: `<div class="gq">${QM(esc(q))}</div>`, a: [b.t, ...oth.map(x => x.t)], x: b.t + " · " + b.a + " · " + b.y + ". " + b.d }; }, "Da quale libro viene questo inizio?");
}
let danR = "inf", danL = { inf: 0, purg: 0, par: 0 };
function litDante(box) {
  const draw = () => {
    const R = D.dante.find(r => r.id === danR), n = R.l.length, s = danL[danR]; let g = "", W = 340, H = 270;
    const shade = i => `color-mix(in srgb,${R.c} ${danR === "par" ? 34 + i * 7 : danR === "inf" ? 92 - i * 7 : 92 - i * 7}%,${danR === "inf" ? "#150406" : danR === "purg" ? "#dff0e2" : "#fff6d6"})`;
    const lab = (x, y, i, t, dark) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${dark ? "#1b1608" : "#fff"}">${esc(t)}</text>`;
    if (danR === "inf") { const h = H / n; R.l.forEach(([a, b], i) => { const w0 = 168 - i * 14.500, w1 = w0 - 11; g += `<path data-dl="${i}" d="M${170 - w0} ${i * h + 1}H${170 + w0}L${170 + w1} ${(i + 1) * h - 1}H${170 - w1}Z" fill="${shade(i)}" stroke="${i === s ? "var(--ink)" : "none"}" stroke-width="3" stroke-linejoin="round"/>` + lab(170, i * h + h / 2 + 4, i, i === n - 1 ? b : b); }); }
    else if (danR === "purg") { const h = H / n; R.l.forEach(([a, b], i) => { const y = H - (i + 1) * h, w0 = 168 - i * 13, w1 = w0 - 9; g += `<path data-dl="${i}" d="M${170 - w1} ${y + 1}H${170 + w1}L${170 + w0} ${y + h - 1}H${170 - w0}Z" fill="${i === n - 1 ? "#4c9a4a" : shade(i)}" stroke="${i === s ? "var(--ink)" : "none"}" stroke-width="3" stroke-linejoin="round"/>` + lab(170, y + h / 2 + 4, i, b, i > 4 && i < n - 1); }); }
    else { for (let i = n - 1; i >= 0; i--) { const r = 46 + i * 24.500; g += `<path data-dl="${i}" d="M${170 - Math.min(r, 400)} ${H}A${r} ${r} 0 0 1 ${170 + r} ${H}Z" fill="${shade(i)}" stroke="${i === s ? "var(--ink)" : "#b98c1a66"}" stroke-width="${i === s ? 3 : 1}"/>`; } R.l.forEach(([a, b], i) => g += lab(170, H - (46 + i * 24.500) + 17, i, b, 1)); g += `<circle cx="170" cy="${H}" r="18" fill="#2f6bf0" pointer-events="none"/><text x="170" y="${H - 4}" text-anchor="middle" fill="#fff" style="font-size:9px">${esc(T("Terra"))}</text>`; }
    const [a, b, d] = R.l[s];
    box.innerHTML = `<div class="row">${D.dante.map(r => `<button class="chip${r.id === danR ? " on" : ""}" data-dr="${r.id}">${esc(r.n)}</button>`).join("")}</div><p style="margin-bottom:14px">${esc(R.d)}</p><svg class="dsvg" viewBox="-3 -3 ${W + 6} ${H + 6}" role="img" aria-label="${esc(R.n)}">${g}</svg><div class="dcard" style="--dc:${R.c}"><span class="y">${esc(a)}</span><h3>${esc(b)}</h3><p>${esc(d)}</p></div><div class="pn" style="justify-content:center;margin-top:12px"><button data-dm="-1" aria-label="${esc(T("Precedente"))}">${ico("left")}</button><button data-dm="1" aria-label="${esc(T("Successivo"))}">${ico("right")}</button></div>`;
  };
  box.onclick = e => { const r = e.target.closest("[data-dr]"), l = e.target.closest("[data-dl]"), m = e.target.closest("[data-dm]"); if (r) danR = r.dataset.dr; else if (l) danL[danR] = +l.dataset.dl; else if (m) { const ids = ["inf", "purg", "par"], n = D.dante.find(x => x.id === danR).l.length, v = danL[danR] + +m.dataset.dm; if (v >= 0 && v < n) danL[danR] = v; else { const j = ids.indexOf(danR) + (v < 0 ? -1 : 1); if (!ids[j]) return; danR = ids[j]; danL[danR] = v < 0 ? D.dante[j].l.length - 1 : 0; } } else return; draw(); };
  draw();
}
const litMov = box => { box.innerHTML = `<div class="acc">${D.movements.map(m => `<details name="correnti"><summary><span class="bar"></span><span><span class="y">${esc(m.y)}</span><b>${esc(m.n)}</b><small>${esc(m.who)}</small></span></summary><div class="in"><p>${esc(m.d)}</p>${para(m.x)}</div></details>`).join("")}</div>${terms("I generi", D.genres2)}<h2 class="cxh">${esc(T("I Nobel italiani per la letteratura"))}</h2><div class="ppl">${D.nobelIt.map(p => person({ ...p, y: T("Nobel {y}", { y: p.y }) })).join("")}</div>`; };
const litFig = box => { box.innerHTML = `<p class="note">${esc(T("Le usiamo ogni giorno, spesso senza saperlo. Ecco come si chiamano."))}</p><div class="figs">${D.figures.map(([n, d, x]) => `<div class="fig"><h3>${esc(n)}</h3><p>${esc(d)}</p><q>${esc(x)}</q></div>`).join("")}</div>`; };
section("letteratura", "#0f8f8a", "", "Letteratura", "Quattromila anni di storie: i libri che tutti citano, i loro inizi famosi e un viaggio nella Divina Commedia.", [["libri", "Scaffale", "book", litShelf], ["incipit", "Incipit", "quote", litIncipit], ["dante", "Dante", "cone", litDante], ["correnti", "Correnti", "wave", litMov], ["figure", "Figure", "ask", litFig]]);

/* ================= MUSICA ================= */
const audio = () => { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); const c = AC.createDynamicsCompressor(); OUT = AC.createGain(); OUT.gain.value = .8; OUT.connect(c); c.connect(AC.destination); } if (AC.state !== "running") AC.resume(); return AC; };
function stopSound() { if (playing) { const p = playing; playing = null; p.stop(); } }
const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = n => { const m = /^([A-G])([#b]?)(\d)$/.exec(n); return SEMI[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + 12 * (+m[3] + 1); };
const hz = m => 440 * 2 ** ((m - 69) / 12);
/* suono di pianoforte semplificato (o organo): poche armoniche con uno smorzamento naturale */
function tone(bus, m, t, dur, vol, organ) {
  const f = hz(m), g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = organ ? 5200 : Math.min(7000, f * 7);
  (organ ? [[1, .5], [2, .4], [4, .25], [.5, .3]] : [[1, .7], [2, .24], [3, .1], [4, .05]]).forEach(([k, a]) => { const o = AC.createOscillator(), og = AC.createGain(); o.type = organ ? "sine" : k === 1 ? "triangle" : "sine"; o.frequency.value = f * k * (organ ? 1 : 1 + k * k * .0002); og.gain.value = a; o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + .7); });
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + (organ ? .03 : .006));
  if (organ) { g.gain.setValueAtTime(vol, t + dur * .95); g.gain.linearRampToValueAtTime(.0001, t + dur + .25); } else { g.gain.setTargetAtTime(vol * .32, t + .01, .28); g.gain.setTargetAtTime(.0001, t + dur * .95, .09); }
  lp.connect(g); g.connect(bus);
}
const parse = s => { let t = 0; const out = []; for (const x of s.trim().split(/\s+/)) { const [n, d] = x.split(":"); if (n !== "R") out.push({ m: midi(n), t, d: +d }); t += +d; } return { n: out, len: t }; };
function playTune(tn, onEnd, cv) {
  stopSound(); audio(); const bus = AC.createGain(); bus.connect(OUT); const q = 60 / tn.bpm, M = parse(tn.m), B = parse(tn.b), t0 = AC.currentTime + .08, len = Math.max(M.len, B.len);
  M.n.forEach(n => tone(bus, n.m, t0 + n.t * q, n.d * q, .42, tn.o)); B.n.forEach(n => tone(bus, n.m, t0 + n.t * q, n.d * q, .26, tn.o));
  let raf = 0; const all = [...M.n.map(n => ({ ...n, h: 1 })), ...B.n], lo = Math.min(...all.map(n => n.m)) - 1, hi = Math.max(...all.map(n => n.m)) + 1;
  const draw = () => { if (!cv || !cv.isConnected) return; const c = cv.getContext("2d"), r = cv.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(r.width * dp)) { cv.width = Math.round(r.width * dp); cv.height = Math.round(r.height * dp); }
    const W = cv.width, H = cv.height, now = (AC.currentTime - t0) / q, px = W / 9, x0 = W * .22; c.clearRect(0, 0, W, H); c.fillStyle = "#ffffff30"; c.fillRect(x0, 0, 1.5 * dp, H);
    for (const n of all) { const x = x0 + (n.t - now) * px, w = n.d * px - 3 * dp; if (x > W || x + w < 0) continue; const on = now >= n.t && now < n.t + n.d; c.fillStyle = on ? "#fff" : n.h ? "#ff8a3d" : "#ff8a3d66"; const h = Math.max(3 * dp, H / (hi - lo + 1) - dp); c.beginPath(); c.roundRect ? c.roundRect(x, H - (n.m - lo + 1) / (hi - lo + 1) * H, w, h + dp, 3 * dp) : c.rect(x, H - (n.m - lo + 1) / (hi - lo + 1) * H, w, h); c.fill(); } raf = requestAnimationFrame(draw); }; draw();
  const to = setTimeout(() => { if (playing === me) stopSound(); }, (len * q + .7) * 1000);
  const me = playing = { stop() { clearTimeout(to); cancelAnimationFrame(raf); bus.gain.setTargetAtTime(0, AC.currentTime, .04); setTimeout(() => bus.disconnect(), 300); onEnd && onEnd(); } };
}
function musListen(box) {
  box.innerHTML = `<p class="note">${esc(T("I temi più famosi della musica classica in pochi secondi. L'esecuzione è semplificata, suonata dal telefono."))}</p><div class="tunes">${D.tunes.map((t, i) => `<div class="tune" data-t="${i}" style="--vc:${t.c}"><button class="hd" aria-label="${esc(T("Ascolta: {t}", { t: t.t }))}"><span class="vinyl" aria-hidden="true"></span><span><b>${esc(t.t)}</b><small>${esc(t.a)} · ${esc(t.y)}</small></span><span class="pl">${PLAY}</span></button><div class="in"><canvas class="roll"></canvas><p>${esc(t.d)}</p></div></div>`).join("")}</div>`;
  box.onclick = e => { const h = e.target.closest(".hd"); if (!h) return; const el = h.parentElement, was = el.classList.contains("on"); stopSound(); if (was) return;
    box.querySelectorAll(".tune.op").forEach(x => x.classList.remove("op")); el.classList.add("op", "on"); el.querySelector(".pl").innerHTML = STOP;
    playTune(D.tunes[+el.dataset.t], () => { el.classList.remove("on"); el.querySelector(".pl").innerHTML = PLAY; }, el.querySelector("canvas")); };
}
function musGame(box) {
  const next = deck(D.tunes);
  game(box, () => { const t = next(), oth = shuffle(D.tunes.filter(x => x !== t)).slice(0, 3);
    return { h: `<div class="gq">${esc(T("Che brano è?"))}</div><canvas class="roll idle" style="margin:0"></canvas><div><button class="cbtn">${PLAY}${esc(T("Ascolta"))}</button></div>`, a: [t, ...oth].map(x => x.t + " · " + x.a), x: t.d,
      ready: b => { b.querySelector(".cbtn").onclick = () => playTune(t, null, b.querySelector("canvas")); } }; }, "Ascolta e scegli il titolo.");
}
/* batteria: cassa, rullante e piatto sintetizzati */
let noiseB = null;
const drum = (bus, k, t) => {
  if (k === "k") { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + .11); g.gain.setValueAtTime(.95, t); g.gain.exponentialRampToValueAtTime(.001, t + .32); o.connect(g); g.connect(bus); o.start(t); o.stop(t + .34); return; }
  if (!noiseB) { noiseB = AC.createBuffer(1, AC.sampleRate * .4, AC.sampleRate); const d = noiseB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(), sn = k === "s"; s.buffer = noiseB; f.type = "highpass"; f.frequency.value = sn ? 1400 : 7500; g.gain.setValueAtTime(sn ? .5 : .17, t); g.gain.exponentialRampToValueAtTime(.001, t + (sn ? .17 : .05)); s.connect(f); f.connect(g); g.connect(bus); s.start(t); s.stop(t + .2);
  if (sn) { const o = AC.createOscillator(), og = AC.createGain(); o.type = "triangle"; o.frequency.value = 190; og.gain.setValueAtTime(.35, t); og.gain.exponentialRampToValueAtTime(.001, t + .1); o.connect(og); og.connect(bus); o.start(t); o.stop(t + .12); }
};
let beatI = 3;
const BT = D.beats.map(b => ({ ...b, g: { k: [...b.k].map(c => c === "x"), s: [...b.s].map(c => c === "x"), h: [...b.h].map(c => c === "x") }, bs: Object.fromEntries(b.b.split(" ").map(x => { const [n, p] = x.split(":"); return [p, midi(n)]; })), v: b.bpm }));
function playBeat(b, box, onEnd) {
  stopSound(); audio(); const bus = AC.createGain(); bus.connect(OUT); let step = 0, next = AC.currentTime + .08, q = [], raf = 0; const N = b.g.k.length;
  const tick = () => { if (document.hidden) return stopSound(); while (next < AC.currentTime + .14) { const d = 60 / b.v / 4, i = step % N;
      for (const k of "ksh") if (b.g[k][i]) drum(bus, k, next); const bn = b.bs[i]; if (bn) tone(bus, bn, next, d * 1.8, .4); if (b.ch && i % 4 === 2) [57, 60, 64].forEach(m => tone(bus, m, next, d * .5, .16));
      q.push([i, next]); next += b.sw && N === 16 ? d * (i % 4 < 2 ? 4 / 3 : 2 / 3) : d; step++; } };
  const show = () => { while (q.length && q[0][1] <= AC.currentTime) { const i = q.shift()[0]; box.querySelectorAll(".bgrid button").forEach(x => x.classList.toggle("now", +x.dataset.i === i)); } raf = requestAnimationFrame(show); };
  tick(); const iv = setInterval(tick, 30); raf = requestAnimationFrame(show);
  playing = { stop() { clearInterval(iv); cancelAnimationFrame(raf); bus.gain.setTargetAtTime(0, AC.currentTime, .02); setTimeout(() => bus.disconnect(), 200); box.querySelectorAll(".now").forEach(x => x.classList.remove("now")); onEnd(); } };
}
function musBeats(box) {
  const draw = () => {
    const b = BT[beatI], N = b.g.k.length;
    box.innerHTML = `<p class="note">${esc(T("Ogni genere si riconosce da dove cadono i colpi. Ascolta, poi tocca le caselle e cambia il ritmo."))}</p><div class="row">${BT.map((x, i) => `<button class="chip${i === beatI ? " on" : ""}" data-b="${i}">${esc(x.n)}</button>`).join("")}</div><div class="beat" style="--bc:${b.c}"><span class="mut small">${esc(b.y)}</span><h2>${esc(b.n)}</h2><p>${esc(b.d)}</p><div class="bgrid" style="grid-template-columns:minmax(58px,auto) repeat(${N},minmax(0,1fr))">${[["h", "Piatto"], ["s", "Rullante"], ["k", "Cassa"]].map(([k, n]) => `<span>${esc(T(n))}</span>` + b.g[k].map((on, i) => `<button class="${on ? "x" : i % 4 === 0 ? "q" : ""}" data-k="${k}" data-i="${i}" aria-pressed="${on}" aria-label="${esc(T(n))} ${i + 1}"></button>`).join("")).join("")}</div><div class="bctl"><button class="cbtn" data-p>${PLAY}${esc(T("Ascolta"))}</button><label>${esc(T("Velocità"))}: <b>${b.v}</b><input class="cxr" type="range" min="50" max="180" value="${b.v}"></label></div></div>`;
    box.querySelector(".cxr").oninput = e => { b.v = +e.target.value; box.querySelector(".bctl b").textContent = b.v; };
  };
  const start = () => { const p = box.querySelector("[data-p]"); playBeat(BT[beatI], box, () => { const x = box.querySelector("[data-p]"); if (x) x.innerHTML = PLAY + esc(T("Ascolta")); }); p.innerHTML = STOP + esc(T("Ferma")); };
  box.onclick = e => { const c = e.target.closest("[data-b]"), k = e.target.closest("[data-k]"); if (c) { const was = !!playing; stopSound(); beatI = +c.dataset.b; const l = box.querySelector(".row").scrollLeft; draw(); box.querySelector(".row").scrollLeft = l; if (was) start(); }
    else if (k) { const g = BT[beatI].g[k.dataset.k], i = +k.dataset.i; g[i] = !g[i]; k.className = g[i] ? "x" : i % 4 === 0 ? "q" : ""; k.setAttribute("aria-pressed", g[i]); }
    else if (e.target.closest("[data-p]")) playing ? stopSound() : start(); };
  draw();
}
let orcI = 0;
function musStory(box) {
  const seats = { ar: [[52, 100, 14, 166], [104, 0, 0, 0]], le: 1, ot: 1, pe: 1 }, O = D.orchestra;
  const ring = (r0, r1, a0, a1) => { const p = (r, a) => [170 + r * Math.cos(a * Math.PI / 180), 172 - r * Math.sin(a * Math.PI / 180)].map(v => v.toFixed(1)).join(" "); return `M${p(r0, a0)}A${r0} ${r0} 0 0 0 ${p(r0, a1)}L${p(r1, a1)}A${r1} ${r1} 0 0 1 ${p(r1, a0)}Z`; };
  const G = { ar: [ring(34, 88, 4, 176)], le: [ring(92, 116, 38, 142)], ot: [ring(120, 143, 34, 146)], pe: [ring(147, 166, 48, 132)] }, L = { ar: 112, le: 68, ot: 40, pe: 15 };
  const draw = () => {
    const o = O[orcI];
    box.innerHTML = `<div class="acc">${D.music.map(m => `<details name="musica" style="--vc:${m.c}"><summary><span class="vinyl" style="width:52px;height:52px;background:radial-gradient(circle,#fff 0 2.500px,var(--vc) 3.500px 13px,#111 14px)" aria-hidden="true"></span><span><span class="y">${esc(m.y)}</span><b>${esc(m.n)}</b><small>${esc(m.who)}</small></span></summary><div class="in"><p>${esc(m.d)}</p>${para(m.x)}</div></details>`).join("")}</div><h2 class="cxh">${esc(T("Com'è fatta un'orchestra"))}</h2><p class="note">${esc(T("Tocca una famiglia di strumenti."))}</p><svg class="osvg" viewBox="0 0 340 196">${O.map((x, i) => `<path data-o="${i}" d="${G[x.id][0]}" fill="${x.c}" opacity="${i === orcI ? 1 : .55}"/><text x="170" y="${L[x.id]}" text-anchor="middle" dominant-baseline="middle">${esc(x.n)}</text>`).join("")}<circle cx="170" cy="172" r="9" fill="var(--ink)"/><text x="170" y="191" text-anchor="middle" style="fill:var(--mut)">${esc(T("Direttore"))}</text></svg><div class="dcard" style="--dc:${o.c}"><span class="y">${esc(o.k)}</span><h3>${esc(o.n)}</h3><p>${esc(o.d)}</p></div>${terms("Le parole della musica", D.musTerms)}`;
  };
  box.onclick = e => { const o = e.target.closest("[data-o]"); if (!o) return; orcI = +o.dataset.o; const v = $("#v-musica"), t = v.scrollTop, op = [...box.querySelectorAll("details")].findIndex(d => d.open); draw(); if (op >= 0) box.querySelectorAll("details")[op].open = true; v.scrollTop = t; };
  draw();
}
let musW = "cl";
const musPeople = box => { const draw = () => { box.innerHTML = `<div class="row">${chips([["cl", "Classica"], ["mo", "Moderna"], ...(D.operas ? [["op", "Opere liriche"]] : [])], musW, "m")}</div>${musW === "op" ? `<div class="acc">${D.operas.map(o => `<details name="opere"><summary><span class="athm bd"><svg viewBox="0 0 32 32"><path d="M4 4h24M5 4c0 9 0 16-1 23 6-3 8-11 8-23M27 4c0 9 0 16 1 23-6-3-8-11-8-23M12 4c1 4 3 6 4 6s3-2 4-6M4 27h24"/></svg></span><span><span class="y">${esc(o.y)}</span><b>${esc(o.n)}</b><small>${esc(o.a)}</small></span></summary><div class="in"><p>${esc(o.d)}</p><div class="hint"><b>${esc(T("Da ascoltare"))}</b>${esc(o.e)}</div></div></details>`).join("")}</div>` : `<div class="ppl">${D.musicians.filter(p => p.c === musW).map(p => person(p)).join("")}</div>`}`; }; box.onclick = e => { const b = e.target.closest("[data-m]"); if (b) { musW = b.dataset.m; draw(); } }; draw(); };
section("musica", "#ff6a1a", "#2a1000", "Musica", "Qui la musica si ascolta: temi celebri, ritmi da smontare e le persone che hanno cambiato il modo di suonare.", [["ascolta", "Ascolta", "note", musListen], ["ritmi", "Ritmi", "drum", musBeats], ["gioco", "Che brano è?", "ask", musGame], ["storia", "Storia", "time", musStory], ["musicisti", "Musicisti", "people", musPeople]]);

/* ================= SCIENZA ================= */
/* scala dell'universo: ogni oggetto disegnato in un cerchio di raggio 1, ingrandito in base alla potenza di dieci */
const ball = (id, a, b) => `<radialGradient id="sc${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const SD = {
  p: '<circle r="1" fill="url(#scp)"/><circle cx="-.35" cy=".25" r=".2" fill="#fff6"/><circle cx=".38" cy=".2" r=".2" fill="#fff6"/><circle cx="0" cy="-.38" r=".2" fill="#fff6"/>', a: '<g fill="none" stroke="#7fb0ff" stroke-width=".05"><ellipse rx="1" ry=".38"/><ellipse rx="1" ry=".38" transform="rotate(60)"/><ellipse rx="1" ry=".38" transform="rotate(120)"/></g><circle r=".13" fill="#ff8a5c"/>',
  d: '<g fill="none" stroke-width=".1" stroke-linecap="round"><path d="M-.4-1C-.4-.5.4-.5.4 0S-.4.500-.4 1" stroke="#4dd0b4"/><path d="M.4-1C.4-.5-.4-.5-.4 0S.4.500.4 1" stroke="#ffb74d"/><path d="M-.3-.8h.6M-.3.8h.6M-.25-.2h.5M-.25.2h.5" stroke="#fff8" stroke-width=".05"/></g>', v: '<g stroke="#e0607a" stroke-width=".09"><path d="M0-1V1M-1 0H1M-.7-.7L.7.7M-.7.7L.7-.7"/></g><circle r=".68" fill="url(#scv)"/>',
  b: '<rect x="-1" y="-.38" width="2" height=".76" rx=".38" fill="url(#scb)"/><path d="M-.5 0q.25-.2.5 0t.5 0" stroke="#0a4a2a" stroke-width=".07" fill="none"/>', g: '<ellipse rx="1" ry=".78" fill="url(#scg)"/><ellipse rx=".45" ry=".32" fill="#8f1a1a"/>', h: '<path d="M-1 .8Q-.2-.2.2-1" stroke="#a8743c" stroke-width=".3" fill="none"/>',
  f: '<g fill="#8a3d1f"><circle cx="-.7" r=".22"/><ellipse cx="-.25" rx=".26" ry=".16"/><ellipse cx=".5" rx=".46" ry=".28"/></g><path d="M-.35 0L-.6.550M-.2 0v.6M-.05 0l.3.550M-.85-.15l-.12-.35M-.7-.2l.05-.35" stroke="#8a3d1f" stroke-width=".06"/>', u: '<g fill="#ffd9b8"><circle cy="-.8" r=".2"/></g><path d="M-.28-.52h.56l-.06.75h-.44z" fill="#3b82f6"/><path d="M-.13.2V.95M.13.2V.95" stroke="#22314f" stroke-width=".2"/><path d="M-.32-.45L-.42.2M.32-.45L.42.2" stroke="#ffd9b8" stroke-width=".11"/>',
  w: '<path d="M-1 0C-.9-.35-.1-.4.45-.05L.78-.03 1-.25.95.05 1 .3.75.1C.2.4-.9.4-1 0z" fill="#4a7fb5"/><circle cx="-.72" cy="0" r=".04" fill="#fff"/><path d="M-1 .05Q-.7.150-.4.1" stroke="#a9cbe6" stroke-width=".04" fill="none"/>', t: '<path d="M-.5 1Q-.12.300-.06-1h.12Q.12.300.5 1h-.22Q.1.600 0 .6T-.28 1z" fill="#b08a5a"/><path d="M-.3.45h.6v.1h-.6zM-.16-.05h.32v.08h-.32z" fill="#7a5a34"/>', e: '<path d="M-1 .75L-.35-.3-.1.05.15-.75 1 .75z" fill="#6f7f99"/><path d="M-.02-.2L.15-.75l.3.550-.15-.05-.12.120-.1-.12z" fill="#fff"/>',
  i: '<path transform="translate(-.95 -1) scale(.0190)" d="M12 14l16-8 18-4 14 8-4 10 6 14 14 14 10 12 14 8-4 8-10-6 0 12-8 10-2-14-12-14-14-12-10-18-14-6-10 4zM56 88l18 0-4 12-14-6zM20 56l8-2 2 18-8 2z" fill="#5fb36a"/>', m: '<circle r="1" fill="url(#scm)"/><g fill="#8a909c" opacity=".6"><circle cx="-.3" cy="-.2" r=".22"/><circle cx=".35" cy=".25" r=".16"/><circle cx="-.1" cy=".5" r=".12"/></g>', T: '<circle r="1" fill="url(#scT)"/><path d="M-.6-.5q.4-.3.700 0t-.2.5-.3.400-.4-.4zM.2.1q.4-.1.450.200t-.4.4z" fill="#4c9a4a"/>', S: '<circle r="1" fill="url(#scS)"/>',
  o: '<circle r=".98" fill="none" stroke="#7fb0ff" stroke-width=".03"/><circle r=".12" fill="#ffc94d"/><circle cx=".98" r=".05" fill="#5aa0ff"/>', O: '<g fill="none" stroke="#7fb0ff88" stroke-width=".02"><circle r="1"/><circle r=".64"/><circle r=".33"/><circle r=".18"/></g><circle r=".05" fill="#ffc94d"/><circle cx=".7" cy="-.7" r=".045" fill="#4f7dff"/><circle cx="-.33" r=".05" fill="#d9a066"/>', s: '<circle cx="-.9" r=".1" fill="#ffc94d"/><circle cx=".9" r=".08" fill="#ff7a5c"/><path d="M-.72 0H.74" stroke="#fff8" stroke-width=".02" stroke-dasharray=".06 .05"/>',
  G: '<g fill="none" stroke-linecap="round"><path d="M0 0C.4-.4.9-.1.7.300S-.1.900-.6.500" stroke="#b9c8ff" stroke-width=".14"/><path d="M0 0C-.4.4-.9.1-.7-.3S.1-.9.6-.5" stroke="#b9c8ff" stroke-width=".14"/></g><circle r=".2" fill="#ffe6ad"/>', A: '<g transform="rotate(-25)"><ellipse rx="1" ry=".32" fill="#8ea2ff55"/><ellipse rx=".7" ry=".2" fill="#c9d3ff88"/><ellipse rx=".22" ry=".12" fill="#fff0c9"/></g>', U: '<circle r="1" fill="url(#scU)"/>' + Array.from({ length: 60 }, (_, i) => { const a = i * 2.4, r = Math.sqrt(i / 62) * .95; return `<circle cx="${(Math.cos(a) * r).toFixed(2)}" cy="${(Math.sin(a) * r).toFixed(2)}" r="${i % 5 ? .015 : .03}" fill="#fff"/>`; }).join("")
};
let scI = 8;
function sciScale() {
  const S = D.scale, box = $("#sscale");
  box.innerHTML = `<div class="sec"><h2>${esc(T("Dal protone all'universo"))}</h2></div><p class="note">${esc(T("Trascina la barra: ogni passo ti porta a cose sempre più grandi."))}</p><div class="scl"><svg viewBox="-150 -120 300 270" aria-hidden="true"><defs>${ball("p", "#ff9d8a", "#8c1c2c")}${ball("v", "#ff9db0", "#8c2f4a")}${ball("b", "#8fe3a8", "#1f8a4b")}${ball("g", "#ff7a6b", "#a01c1c")}${ball("m", "#f2f3f5", "#8b919d")}${ball("T", "#7cc0ff", "#174a9c")}${ball("S", "#fff3b0", "#ff8a1a")}${ball("U", "#4a3f8c", "#0c0a24")}</defs><g></g></svg><div class="lb"><b></b><span></span></div></div><div class="sclc"><button data-s="-1" aria-label="${esc(T("Più piccolo"))}">${ico("left")}</button><input class="cxr" type="range" min="0" max="${S.length - 1}" step="any" value="${scI}" style="--sc:var(--sci)" aria-label="${esc(T("Grandezza"))}"><button data-s="1" aria-label="${esc(T("Più grande"))}">${ico("right")}</button></div><p class="scld"></p>`;
  const g = box.querySelector("svg g"), rg = box.querySelector("input"); g.innerHTML = S.map(s => `<g>${SD[s[4]]}</g>`).join(""); const els = [...g.children]; let v = scI, raf = 0, lab = -1;
  const draw = () => { const i0 = Math.floor(v), f = v - i0, E = S[i0][0] + ((S[i0 + 1] || S[i0])[0] - S[i0][0]) * f;
    els.forEach((el, i) => { const k = 78 * 10 ** ((S[i][0] - E) * .8), far = k > 420 || k < .8; el.style.display = far ? "none" : ""; if (far) return; const side = i < v ? -1 : 1, off = Math.abs(i - v) < 1 ? Math.abs(i - v) : 1; el.setAttribute("transform", `translate(${(side * off * (i > v ? Math.min(210, 60 + k) : 78 + (v - i) * 9)).toFixed(1)} ${(i > v ? 0 : off * 46).toFixed(1)}) scale(${k.toFixed(3)})`); el.style.opacity = i > v ? Math.max(.12, 1 - off * .75) : 1; });
    const n = Math.round(v); if (n !== lab) { lab = n; box.querySelector(".lb b").textContent = S[n][1]; box.querySelector(".lb span").textContent = S[n][2]; box.querySelector(".scld").textContent = S[n][3]; } };
  const go = to => { cancelAnimationFrame(raf); const from = v, t0 = performance.now(); scI = to; const st = t => { const p = Math.min(1, (t - t0) / 500), e = 1 - (1 - p) ** 3; v = from + (to - from) * e; rg.value = v; draw(); if (p < 1) raf = requestAnimationFrame(st); }; raf = requestAnimationFrame(st); };
  rg.oninput = () => { cancelAnimationFrame(raf); v = +rg.value; draw(); }; rg.onchange = () => go(Math.round(+rg.value));
  box.querySelector(".sclc").onclick = e => { const b = e.target.closest("[data-s]"); if (b) go(Math.max(0, Math.min(S.length - 1, Math.round(v) + +b.dataset.s))); };
  draw();
}
let edI = 0;
function sciDay() {
  const E = D.earthDay, box = $("#eday"), sec = m => (4540 - m) / 4540 * 86400;
  const clock = m => { const s = Math.floor(sec(m)), p = n => String(n).padStart(2, "0"); return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`; };
  const pt = (s, r) => { const a = s / 86400 * 2 * Math.PI - Math.PI / 2; return [(Math.cos(a) * r).toFixed(1), (Math.sin(a) * r).toFixed(1)]; };
  const ago = m => LANG === "zh" && m >= 1 ? (m >= 100 ? +(m / 100).toFixed(2) + "亿年前" : +(m * 100).toFixed(1) + "万年前") : m >= 1000 ? T("{n} miliardi di anni fa", { n: (m / 1000).toLocaleString(NUMLOC, { maximumFractionDigits: 2 }) }) : m >= 1 ? T("{n} milioni di anni fa", { n: m.toLocaleString(NUMLOC) }) : T("{n} anni fa", { n: Math.round(m * 1e6).toLocaleString(NUMLOC) });
  const draw = () => {
    const [m, t, d, c] = E[edI], s = sec(m), [x, y] = pt(s, 84), arc = s > 86000 ? "M0-84A84 84 0 1 1-.1-84" : s > 1 ? `M0-84A84 84 0 ${s > 43200 ? 1 : 0} 1 ${x} ${y}` : "";
    box.innerHTML = `<div class="sec" style="margin-top:22px"><h2>${esc(T("La storia della Terra in 24 ore"))}</h2></div><p class="note">${esc(T("Se tutta la storia del pianeta durasse un giorno solo, a che ora sarebbe successo che cosa?"))}</p><div class="day"><svg viewBox="-112 -112 224 224" role="img" aria-label="${clock(m)}"><circle r="84" fill="none" stroke="var(--card2)" stroke-width="22"/><path d="${arc}" fill="none" stroke="${c === "#14161b" ? "var(--ink)" : c}" stroke-width="22" opacity=".85"/>${E.map((e, i) => { const [a, b] = pt(sec(e[0]), 84); return `<g data-ed="${i}"><circle cx="${a}" cy="${b}" r="14" fill="transparent"/><circle cx="${a}" cy="${b}" r="${i === edI ? 9 : 5}" fill="${e[3] === "#14161b" ? "var(--ink)" : e[3]}" stroke="var(--bg)" stroke-width="2.500"/></g>`; }).join("")}${[0, 6, 12, 18].map(h => { const [a, b] = pt(h * 3600, 60); return `<text x="${a}" y="${+b + 4}" text-anchor="middle" fill="var(--mut)" style="font:600 12px Inter,sans-serif">${h}</text>`; }).join("")}<text y="6" text-anchor="middle" fill="var(--ink)" style="font:800 17px Sora,Inter,sans-serif">${clock(m)}</text></svg><div class="tx" style="--dc:${c === "#14161b" ? "var(--ink)" : c}"><div class="t">${clock(m)}</div><h3>${esc(t)}</h3><div class="m">${esc(ago(m))}</div><p>${esc(d)}</p><div class="nv"><button data-en="-1" aria-label="${esc(T("Precedente"))}">${ico("left")}</button><button data-en="1" aria-label="${esc(T("Successivo"))}">${ico("right")}</button></div></div></div>`;
  };
  box.onclick = e => { const p = e.target.closest("[data-ed]"), n = e.target.closest("[data-en]"); if (p) edI = +p.dataset.ed; else if (n) edI = (edI + +n.dataset.en + E.length) % E.length; else return; draw(); };
  draw();
}
const sciWhy = t => { const L = D.why.filter(w => w[0] === t); $("#swhy").innerHTML = L.length ? `<div class="sec" style="margin-top:24px"><h2>${esc(T("Domande di tutti i giorni"))}</h2></div><div class="acc">${L.map(([, q, a]) => `<details name="why"><summary style="padding-inline-start:16px;grid-template-columns:minmax(0,1fr) auto"><b style="font-size:16px">${esc(q)}</b></summary><div class="in"><p>${esc(a)}</p></div></details>`).join("")}</div>` : "";
  const W = (D.laws || []).filter(l => l[0] === t); if (W.length) $("#swhy").innerHTML += `<div class="sec" style="margin-top:24px"><h2>${esc(T("Le grandi idee"))}</h2></div><div class="acc">${W.map(([, n, who, d, e]) => `<details name="idee"><summary style="padding-inline-start:16px"><span class="bar"></span><span><b>${esc(n)}</b><small>${esc(who)}</small></span></summary><div class="in"><p>${esc(d)}</p><div class="hint"><b>${esc(T("Per capirlo"))}</b>${esc(e)}</div></div></details>`).join("")}</div>`; };
$("#v-scienza").style.setProperty("--sc", "#12a36c");
addEventListener("mens-sci", e => sciWhy(e.detail)); sciWhy(window.MX.sth()); sciScale(); sciDay();
/* strumenti condivisi con cucina/cucina.js */
window.MXC = { section, game, deck, chips, ico, rnd, TI, CHECK, openLayer, closeLayer };
}
