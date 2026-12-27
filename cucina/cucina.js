/* MENS: sezione Cucina e tradizioni. Testi in cucina/<lingua>.js, dati comuni in base.js, piatti disegnati in arte.js */
{
const { $, esc, store, tr: T, shuffle, LOC, landN, KT, KB, quiz } = window.MX, { section, game, deck, chips, ico, rnd, TI, CHECK, openLayer, closeLayer } = window.MXC, { art, bg } = window.MENSKA;
const COL = "#8a4b24";
const flag = a => `<img class="kfl" src="img/flags/${a.toLowerCase()}.svg" alt="" loading="lazy">`;
$("#cuart").innerHTML = ["bibimbap", "pizza", "ceviche"].map(art).join("");
Object.assign(TI, {
  plate: '<circle cx="13" cy="12" r="7"/><circle cx="13" cy="12" r="3.500"/><path d="M3 5v5M3 14v5M3 10v4"/>', boot: '<path d="M12 21s-6.500-5.600-6.500-11a6.500 6.500 0 0 1 13 0c0 5.400-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
  cal: '<rect x="3.500" y="5" width="17" height="15" rx="2"/><path d="M3.500 10h17M8 3v4M16 3v4"/><path d="M12 12.500l1 1.900 2.100.3-1.500 1.500.3 2.100-1.900-1-1.900 1 .3-2.100-1.500-1.500 2.100-.3z"/>',
  bulb: '<path d="M9 17.500c0-2-3-3.500-3-7.500a6 6 0 0 1 12 0c0 4-3 5.500-3 7.500zM9.500 20.500h5"/>'
});

/* ---- piatti ---- */
const MORE = Object.fromEntries(KT.P.map(([id, ...x]) => [id, x])), RMORE = Object.fromEntries(KT.R.map(([id, ...x]) => [id, x]));
/* kind: "do" = dolce, "be" = bevanda; lv 0 = fuori da quiz e gioco */
const DISH = KT.p.map(([id, n, g, d]) => { const [cc, ct, lv, kind] = KB.p[id], [how, tip] = MORE[id]; return { id, n, g, d, how, tip, cc, ct, lv, kind, land: landN(cc) }; });
const CONT = [["all", "Tutti"], ["new", "Da provare"], ["do", "Dolci"], ["be", "Da bere"], ["eu", "Europa"], ["as", "Asia"], ["af", "Africa"], ["am", "Americhe"], ["oc", "Oceania"]];
const had = () => store.get("tasted", []), setHad = (id, on) => store.set("tasted", had().filter(x => x !== id).concat(on ? id : []));
const SH = document.createElement("div"); SH.className = "shd"; SH.style.setProperty("--sc", COL); document.body.appendChild(SH);
SH.addEventListener("click", e => { if (e.target === SH) closeLayer(); });
let ctn = "all", drawDishes = null;
function openDish(f, again) {
  const was = SH.classList.contains("on"), on = had().includes(f.id); SH.classList.add("on");
  if (!was) openLayer(() => { SH.classList.remove("on"); if (drawDishes) drawDishes(); });
  SH.innerHTML = `<div class="shbox kbox${was ? "" : " in"}" role="dialog" aria-label="${esc(f.n)}"><div class="kbig" style="background:${bg(f.id)}">${art(f.id)}</div><div class="ktx"><h2>${esc(f.n)}</h2><div class="m">${flag(f.cc)}${esc(f.land)}</div><p class="w">${esc(f.d)}</p><p class="king">${esc(f.g)}</p><h3>${esc(T("Come si fa"))}</h3><p>${esc(f.how)}</p><h3>${esc(T("Da sapere"))}</h3><p>${esc(f.tip)}</p></div><div class="bt"><button class="cbtn${on ? "" : " alt"}" data-s aria-pressed="${on}">${esc(T(on ? "Assaggiato" : "L'ho assaggiato"))}</button>${again ? `<button class="cbtn alt" data-r>${ico("shuffle")}${esc(T("Un altro piatto"))}</button>` : ""}<button class="cbtn alt" data-x>${esc(T("Chiudi"))}</button></div></div>`;
  SH.querySelector("[data-s]").onclick = () => { setHad(f.id, !on); openDish(f, again); };
  SH.querySelector("[data-x]").onclick = closeLayer; if (again) SH.querySelector("[data-r]").onclick = again;
}
function tabDishes(box) {
  const inC = f => ctn === "all" || (ctn === "new" ? !had().includes(f.id) : f.ct === ctn || f.kind === ctn); let last = null;
  const pick = () => { const L = DISH.filter(f => inC(f) && f.id !== last), n = L.filter(f => !had().includes(f.id)); if (L.length) { const f = rnd(n.length ? n : L); last = f.id; openDish(f, pick); } };
  box.innerHTML = `<div class="tonight ktn"><h2>${esc(T("Che cosa assaggio stasera?"))}</h2><p>${esc(T("Scegli un continente qui sotto e lascia fare al caso: proponiamo prima i piatti che non hai provato."))}</p><div><button class="cbtn">${ico("shuffle")}${esc(T("Scegli per me"))}</button></div></div><div class="row"></div><p class="note"></p><div class="cxbar"><i></i></div><div class="kdishes"></div>`;
  box.querySelector(".tonight button").onclick = pick;
  const row = box.querySelector(".row");
  drawDishes = () => {
    if (!box.isConnected) return; const n = had().length, sl = row.scrollLeft;
    row.innerHTML = chips(CONT, ctn, "c"); row.scrollLeft = sl;
    box.querySelector(".note").textContent = T("Ne hai assaggiati {n} su {m}", { n, m: DISH.length }); box.querySelector(".cxbar i").style.width = n / DISH.length * 100 + "%";
    box.querySelector(".kdishes").innerHTML = DISH.filter(inC).map(f => `<button class="kd" data-d="${f.id}"><span class="kart" style="background:${bg(f.id)}">${art(f.id)}${had().includes(f.id) ? `<span class="ck">${CHECK}</span>` : ""}</span><b>${esc(f.n)}</b><small>${flag(f.cc)}${esc(f.land)}</small></button>`).join("");
  };
  row.onclick = e => { const b = e.target.closest("[data-c]"); if (b) { ctn = b.dataset.c; drawDishes(); } };
  box.querySelector(".kdishes").onclick = e => { const b = e.target.closest("[data-d]"); if (b) openDish(DISH.find(f => f.id === b.dataset.d)); };
  drawDishes();
}

/* ---- regioni: mappa e schede. Italia da KT.r + KT.R, gli altri paesi da KT.X (id "FR.bretagne") e cucina/mappe.js ---- */
const SHADE = ["#c98a4b", "#d9a05a", "#b87436", "#e0b070"], TINT = { piemonte: 0, aosta: 1, lombardia: 1, trentino: 0, veneto: 2, friuli: 1, liguria: 2, emilia: 3, toscana: 0, umbria: 1, marche: 2, lazio: 3, abruzzo: 0, molise: 1, campania: 2, puglia: 0, basilicata: 1, calabria: 3, sicilia: 0, sardegna: 2 };
/* ogni paese: mappa {w, h, m: tracciati, t: colori}, zone [id, nome, piatto, altri, testo, dolce, testo, bicchiere, testo, prodotto, testo, tradizione, altra usanza], fonte, zona iniziale */
const LANDS = { IT: { map: { w: KB.mw, h: KB.mh, m: KB.m, t: TINT }, z: KT.r.map(([id, n, sig, oth, d, tr]) => { const [use, ...m] = [...RMORE[id]].reverse(); return [id, n, sig, oth, d, ...m.reverse(), tr, use]; }), by: "ISTAT, openpolis/geojson-italy (CC BY 4.0)", sel: "emilia" } };
Object.entries(window.MENSKM).forEach(([cc, map]) => { const z = KT.X.filter(x => x[0].startsWith(cc + ".")).map(([id, ...x]) => [id.slice(3), ...x]); LANDS[cc] = { map, z, by: "Natural Earth", sel: z[0][0] }; });
let land = "IT";
function tabRegions(box) {
  box.innerHTML = `<p class="note">${esc(T("Tocca una regione per scoprire che cosa si mangia e quale tradizione la rende unica."))}</p><div class="row">${Object.keys(LANDS).map(cc => `<button class="chip" data-l="${cc}">${flag(cc)}${esc(landN(cc))}</button>`).join("")}</div><div class="kit"><svg class="kmap" role="img"></svg><div class="kreg" aria-live="polite"></div></div><p class="credits"></p>`;
  const map = box.querySelector(".kmap"), card = box.querySelector(".kreg");
  const draw = () => {
    const { map: { w, h, m, t }, z, by, sel } = LANDS[land];
    box.querySelectorAll("[data-l]").forEach(b => { const on = b.dataset.l === land; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    map.setAttribute("viewBox", `-4 -4 ${w + 8} ${h + 8}`); map.setAttribute("aria-label", landN(land) + ": " + T("Regioni")); box.querySelector(".credits").textContent = by;
    /* la regione scelta si disegna per ultima, così il bordo resta sopra le vicine */
    map.innerHTML = Object.keys(m).sort((a, b) => (a === sel) - (b === sel)).map(k => `<path data-r="${k}" d="${m[k]}" fill="${k === sel ? COL : SHADE[t[k]]}"${k === sel ? ' class="on"' : ""}/>`).join("");
    const [, n, sig, oth, d, sn, st, dn, dt, pn, pt, tr, use] = z.find(r => r[0] === sel);
    const rub = (k, h, s) => `<div class="krb"><small>${esc(T(k))}</small><b>${esc(h)}</b><p>${esc(s)}</p></div>`;
    card.innerHTML = `<div class="krh"><h2>${esc(n)}</h2><div class="pn"><button data-m="-1" aria-label="${esc(T("Precedente"))}">${ico("left")}</button><button data-m="1" aria-label="${esc(T("Successivo"))}">${ico("right")}</button></div></div><h3>${esc(sig)}</h3><p>${esc(d)}</p><p class="koth"><b>${esc(T("Da assaggiare anche"))}</b>${esc(oth)}</p>${rub("Il dolce", sn, st)}${rub("Nel bicchiere", dn, dt)}${rub("Il prodotto", pn, pt)}<h3>${esc(T("La tradizione"))}</h3><p>${esc(tr)}</p>${use ? `<h3>${esc(T("Un'altra usanza"))}</h3><p>${esc(use)}</p>` : ""}`;
  };
  box.onclick = e => {
    const L = LANDS[land], l = e.target.closest("[data-l]"), r = e.target.closest("[data-r]"), m = e.target.closest("[data-m]");
    if (l) land = l.dataset.l; else if (r) L.sel = r.dataset.r; else if (m) { const n = L.z.length; L.sel = L.z[(L.z.findIndex(x => x[0] === L.sel) + +m.dataset.m + n) % n][0]; } else return;
    draw();
  };
  draw();
}

/* ---- feste: ruota dei mesi ---- */
const MC = ["#4a7fc1", "#7d5fc4", "#d65a8f", "#7fb23f", "#2f9e5b", "#f0b429", "#f08a24", "#e2553a", "#b5702c", "#8a4b24", "#7a3f6b", "#c0322f"];
const mName = (m, l) => new Intl.DateTimeFormat(LOC, { month: l }).format(new Date(2024, m, 15)).replace(/^./, c => c.toUpperCase());
let mon = new Date().getMonth();
function tabFeasts(box) {
  const pt = (a, r) => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`, U = Math.PI / 6;
  const draw = () => {
    const seg = i => { const a = (i - .5) * U + .02, b = (i + .5) * U - .02, on = i === mon, R = on ? 146 : 136, q = 72, [tx, ty] = pt(i * U, (R + q) / 2 + 2).split(" "); return `<g data-mo="${i}" role="button" tabindex="0" aria-label="${esc(mName(i, "long"))}" aria-pressed="${on}"><path d="M${pt(a, q)}L${pt(a, R)}A${R} ${R} 0 0 1 ${pt(b, R)}L${pt(b, q)}A${q} ${q} 0 0 0 ${pt(a, q)}Z" fill="${MC[i]}" opacity="${on ? 1 : .55}"/><text x="${tx}" y="${+ty + 5}" text-anchor="middle">${esc(mName(i, "short").replace(".", ""))}</text></g>`; };
    const L = KT.f.filter(f => KB.f[f[0]][0] === mon + 1);
    box.innerHTML = `<p class="note">${esc(T("Tocca un mese per scoprire che cosa si festeggia nel mondo."))}</p><div class="kcal"><svg class="kwheel" viewBox="-150 -150 300 300">${Array.from({ length: 12 }, (_, i) => seg(i)).join("")}<text class="kmn" y="7" text-anchor="middle">${esc(mName(mon, "long"))}</text></svg><div class="kfs" style="--mc:${MC[mon]}">${L.map(([id, n, w, d, g]) => `<article class="kf"><div class="kfh"><h3>${esc(n)}</h3><span>${KB.f[id][1].map(flag).join("")}</span></div><div class="kw">${esc(w)}</div><p>${esc(d)}</p><p class="koth"><b>${esc(T("A tavola"))}</b>${esc(g)}</p></article>`).join("")}</div></div>`;
  };
  const pick = e => { const g = e.target.closest("[data-mo]"); if (!g) return false; mon = +g.dataset.mo; draw(); return true; };
  box.onclick = pick; box.onkeydown = e => { if ((e.key === "Enter" || e.key === " ") && pick(e)) { e.preventDefault(); box.querySelector(`[data-mo="${mon}"]`).focus(); } };
  draw();
}

/* ---- curiosità ---- */
let kg = "miti";
const KG = {}; { let i = 0; for (const [k, , n] of KB.k) { KG[k] = KT.k.slice(i, i + n); i += n; } }
/* altre curiosità di cucina, da curiosita/<lingua>.js */
for (const [k, L] of Object.entries((window.MENSC || {}).k || {})) KG[k].push(...L.map(x => ["", ...x]));
function tabWhy(box) {
  const item = (h, s, d) => `<details name="kcur"><summary><b>${esc(h)}</b></summary><div class="in">${s}<p>${esc(d)}</p></div></details>`;
  const from = (cc, t) => `<div class="kfrom">${cc ? flag(cc) : ico("pin")}${esc(t)}</div>`;
  const VIEW = {
    orig: () => KT.o.map(([id, n, w, d]) => item(n, from(KB.o[id][0], w), d)).join(""),
    spez: () => KT.z.map(([, n, d]) => item(n, "", d)).join(""),
    cola: () => KT.c.map(([cc, n, d]) => `<article class="kf"><div class="kfrom">${flag(cc)}${esc(landN(cc))}</div><h3>${esc(n)}</h3><p>${esc(d)}</p></article>`).join(""),
    stor: () => KT.t.map(([, w, n, d]) => `<li><span>${esc(w)}</span><h3>${esc(n)}</h3><p>${esc(d)}</p></li>`).join("")
  };
  const CH = [...KB.k.map(k => [k[0], k[1]]), ["orig", "Da dove viene?"], ["spez", "Spezie"], ["cola", "Colazioni"], ["stor", "Storia della tavola"]];
  const draw = () => {
    const h = VIEW[kg] ? VIEW[kg]() : KG[kg].map(([, q, a]) => item(q, "", a)).join("");
    box.innerHTML = `<div class="row">${chips(CH, kg, "k")}</div>${kg === "stor" ? `<ol class="ktl">${h}</ol>` : `<div class="${kg === "cola" ? "kbf" : "acc kacc"}">${h}</div>`}`;
  };
  box.onclick = e => { const b = e.target.closest("[data-k]"); if (b) { const sl = box.querySelector(".row").scrollLeft; kg = b.dataset.k; draw(); box.querySelector(".row").scrollLeft = sl; } };
  draw();
}

/* ---- gioco ---- */
function tabGame(box) {
  const L = DISH.filter(f => f.lv), next = deck(L);
  box.innerHTML = `<div></div><button class="cbtn kquiz">${ico("quiz")}${esc(T("Mettiti alla prova con il quiz"))}</button>`;
  box.querySelector(".kquiz").onclick = () => quiz("cucina");
  game(box.firstChild, () => { const f = next(), lands = [...new Set(L.map(x => x.land))].filter(x => x !== f.land), near = [...new Set(L.filter(x => x.ct === f.ct).map(x => x.land))].filter(x => x !== f.land);
    return { h: `<div class="kgm" style="background:${bg(f.id)}">${art(f.id)}</div><div class="gq">${esc(f.n)}</div>`, a: [f.land, ...[...new Set([...shuffle(near).slice(0, 2), ...shuffle(lands)])].slice(0, 3)], x: f.d }; }, "Di quale paese è questo piatto?");
}
section("cucina", COL, "", "Cucina e tradizioni", "Che cosa si mangia nel mondo, da dove arriva e che cosa si festeggia. Piatti, regioni, feste e falsi miti da sfatare.", [["piatti", "Piatti", "plate", tabDishes], ["regioni", "Regioni", "boot", tabRegions], ["feste", "Feste", "cal", tabFeasts], ["perche", "Curiosità", "bulb", tabWhy], ["gioco", "Gioco", "ask", tabGame]]);
}
