(function () {
  "use strict";
  const S = window.SITE;
  const I18N = window.I18N;
  const T = I18N.t, tr = I18N.tr; // T: interface label, tr: bilingual content from data.js
  const $ = (sel, root = document) => root.querySelector(sel);
  const MONTHS = T("months").split(" ");
  I18N.apply();
  const SVGNS = "http://www.w3.org/2000/svg";

  // ---------- helpers ----------
  function h(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "html") node.innerHTML = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat(Infinity)) if (c != null && c !== false) node.append(c);
    return node;
  }
  function s(tag, attrs = {}, ...children) {
    const node = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) node.setAttribute(k, v);
    for (const c of children.flat(Infinity)) if (c != null && c !== false) node.append(c);
    return node;
  }
  const parseYM = (d) => { const [y, m] = d.split("-").map(Number); return { y, m: m || 1 }; };
  const fmtMonth = (d) => { const { y, m } = parseYM(d); return `${MONTHS[m - 1]} ${y}`; };
  const now = new Date();
  const nowKey = now.getFullYear() * 100 + (now.getMonth() + 1);
  const ymKey = (d) => { const { y, m } = parseYM(d); return y * 100 + m; };
  const ymdKey = (d) => { const [y, m, day] = d.split("-").map(Number); return y * 10000 + (m || 1) * 100 + (day || 0); };
  // A full YYYY-MM-DD date counts as upcoming until that day; a bare YYYY-MM until that month.
  const isUpcoming = (d) => {
    const day = Number(d.split("-")[2]);
    return day ? ymKey(d) * 100 + day > nowKey * 100 + now.getDate() : ymKey(d) > nowKey;
  };
  // Lower-case without accents, for search.
  const fold = (str) => String(str).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l").toLowerCase();
  const icon = (path, vb = "0 0 24 24") => { const svg = s("svg", { viewBox: vb, "aria-hidden": "true" }); svg.innerHTML = `<path d="${path}"/>`; return svg; };
  // Root-relative paths work identically from /, /research/, /papers/, /people/, /activities/, and /cv/.
  const asset = (p) => (!p || /^(https?:|mailto:|\/)/.test(p) ? p : `/${p}`);
  const urlLang = (() => { try { return new URLSearchParams(location.search).get("lang"); } catch (e) { return null; } })();
  function pageUrl(path, hash = "", params = {}) {
    const qs = new URLSearchParams();
    if (urlLang) qs.set("lang", urlLang);
    for (const [k, v] of Object.entries(params)) if (v != null && v !== "") qs.set(k, v);
    const q = qs.toString();
    return `${path}${q ? `?${q}` : ""}${hash}`;
  }

  // Keep legacy single-page bookmarks (/#research, /#pub-UGS, /#activities, etc.) working seamlessly.
  const currentPage = (document.body && document.body.dataset.page) || "home";
  if (currentPage === "home" && location.hash) {
    const raw = location.hash;
    if (raw === "#research" || raw === "#qmap") { location.replace(pageUrl("/research/")); return; }
    if (raw === "#explained" || raw === "#projects" || raw.startsWith("#map-")) { location.replace(pageUrl("/research/", raw)); return; }
    if (raw === "#papers" || raw === "#publications") { location.replace(pageUrl("/papers/")); return; }
    if (raw.startsWith("#pub-")) { location.replace(pageUrl("/papers/", raw)); return; }
    if (raw === "#people") { location.replace(pageUrl("/people/")); return; }
    if (raw === "#activities" || raw === "#places") { location.replace(pageUrl("/activities/")); return; }
    if (raw === "#cv") { location.replace(pageUrl("/cv/")); return; }
  }

  const ICONS = {
    mail: "M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13Zm2.4.1L12 11.7l7.6-6.1a.5.5 0 0 0-.1 0h-15a.5.5 0 0 0-.1 0ZM20 7.9l-7.4 5.9a1 1 0 0 1-1.2 0L4 7.9v10.6c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V7.9Z",
    scholar: "M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm0-24L0 9.5l4.84 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.16 4.44L24 9.5 12 0Z",
    github: "M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.82 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z",
    linkedin: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
    cv: "M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V9h5.5L13 3.5ZM8 13h8v1.5H8V13Zm0 3.5h8V18H8v-1.5Z",
    doc: "M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V9h5.5L13 3.5Z",
    arrow: "M6.4 18.3 5 16.9l9.6-9.6H8v-2h10v10h-2V8.7l-9.6 9.6Z",
    target: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
    cursor: "M5 3l14 7-6 2-2 6L5 3Z",
    quote: "M4 11.5C4 7.9 6.2 5.3 9.6 4.5l.6 1.7C8.3 6.9 7.3 8.3 7.2 10H10v7H4v-5.5Zm10 0c0-3.6 2.2-6.2 5.6-7l.6 1.7c-1.9.7-2.9 2.1-3 3.8H20v7h-6v-5.5Z",
    book: "M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5a.5.5 0 0 0 0 1H20v3H6.5A2.5 2.5 0 0 1 4 19.5v-15ZM8 6v2h8V6H8Zm0 4v2h6v-2H8Z",
    search: "M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.3-1.4 1.4-4.3-4.3A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z",
    left: "M15.4 5.4 14 4l-8 8 8 8 1.4-1.4L8.8 12l6.6-6.6Z",
    right: "M8.6 18.6 10 20l8-8-8-8-1.4 1.4 6.6 6.6-6.6 6.6Z",
    up: "M12 4l8 8-1.4 1.4L13 7.8V20h-2V7.8l-5.6 5.6L4 12l8-8Z"
  };

  const P = S.person;
  const pubById = Object.fromEntries(S.publications.map((p) => [p.id, p]));
  const topicKeys = Object.keys(S.topics);
  const hubKey = topicKeys.find((k) => S.topics[k].hub);
  const sets = topicKeys.filter((k) => k !== hubKey);
  const onMap = (p) => p.topics.length > 0 && p.map !== false;
  const inTopic = (p, k) => p.topics.includes(k) || (k === hubKey && !!S.topics[k].all);
  const byMe = (a) => a === P.name;

  // Shared paper rendering helpers (used across Home, Research, Papers, and Co-authors).
  function tagsFor(p) {
    return [
      h("span", { class: `tag ${p.status}` }, T(`tag.${p.status}`)),
      p.firstAuthor ? h("span", { class: "tag" }, T("tag.first")) : null,
      ...p.topics.map((t) => h("span", { class: `tag topic topic-${t}` }, tr(S.topics[t].name)))
    ];
  }
  function linkButtons(p) {
    const out = [];
    if (p.links.journal) out.push(h("a", { class: "link-btn", href: p.links.journal, target: "_blank", rel: "noopener" }, icon(ICONS.doc), T("pubs.journal")));
    if (p.links.arxiv) out.push(h("a", { class: "link-btn", href: p.links.arxiv, target: "_blank", rel: "noopener" }, icon(ICONS.doc), "arXiv"));
    if (p.links.code) out.push(h("a", { class: "link-btn", href: p.links.code, target: "_blank", rel: "noopener" }, icon(ICONS.github), T("pubs.code")));
    return out;
  }
  const authorLine = (p) => p.authors.map((a, i) => [i ? ", " : "", byMe(a) ? h("strong", {}, a) : a]);
  const snippet = (text, n = 260) => text.length > n ? text.slice(0, text.lastIndexOf(" ", n)) + "…" : text;
  const ILL = window.ILLUSTRATIONS || {};
  const art = (p, eager = false) => p.cover
    ? `<img class="paper-cover" src="${asset(p.cover)}?v=52" alt="" width="960" height="640" loading="${eager ? "eager" : "lazy"}" decoding="async">`
    : (ILL[p.id] || ILL._default || (() => ""))(p);

  // Forward declarations for cross-section actions
  let selectVenn = () => {};
  let setPubFilter = (k) => { location.href = pageUrl("/papers/", "", { topic: k }); };
  let setPubQuery = (q) => { location.href = pageUrl("/papers/", "", { q }); };
  let focusPub = (id) => { location.href = pageUrl("/papers/", `#pub-${id}`); };
  let openCite = () => {};
  let openStory = (id) => { location.href = pageUrl("/papers/", `#story-${id}`); };

  // ---------- hero (Home) ----------
  if ($(".hero")) {
    $("#photo").src = asset(P.photo);
    $("#name").textContent = P.name;
    $("#role").textContent = tr(P.role);
    $("#tagline").textContent = tr(P.tagline);
    $("#affiliations").replaceChildren(...P.affiliations.map((a) =>
      h("li", {}, h("a", { href: a.url, target: "_blank", rel: "noopener" }, a.name, h("span", {}, tr(a.detail))))
    ));
    const social = (href, label, path, cls = "") =>
      h("a", { class: `social ${cls}`, href, target: href.startsWith("mailto:") ? null : "_blank", rel: "noopener" }, icon(path), label);
    $("#socials").replaceChildren(
      social(`mailto:${P.email}`, T("social.email"), ICONS.mail, "primary"),
      social(P.links.scholar, "Scholar", ICONS.scholar),
      social(P.links.github, "GitHub", ICONS.github),
      social(P.links.linkedin, "LinkedIn", ICONS.linkedin),
      social(asset(P.links.cv), "CV", ICONS.cv)
    );
  }

  // ---------- news & about (Home) ----------
  if ($("#news")) {
    // Only the three newest updates are shown; older ones stay in data.js.
    // The bubble repeats the paper's map bubble, coloured by the kind of update.
    $("#news").replaceChildren(...S.news.slice(0, 3).map((n) => {
      const p = n.paper && pubById[n.paper];
      const kind = n.kind || (p ? p.status : "");
      return h("li", { class: "news-item" },
        h("span", { class: `news-bubble ${kind}${p && p.firstAuthor ? " first" : ""}`, "aria-hidden": "true" }, p ? p.id : ""),
        h("div", {},
          h("p", { class: "news-date" }, fmtMonth(n.date)),
          h("p", { class: "news-text", html: tr(n.text) }),
          p ? h("a", { class: "paper-link", href: pageUrl("/papers/", `#story-${p.id}`), onclick: (e) => { e.preventDefault(); openStory(p.id); } }, T("news.read")) : null));
    }));
    const newsAll = $(".news-all");
    if (newsAll) newsAll.href = pageUrl("/papers/");
  }
  if ($("#about")) {
    $("#about").replaceChildren(...tr(S.about).map((t) => h("p", { html: t })));
  }

  // ---------- research map (Research page) ----------
  if ($("#research-text")) $("#research-text").innerHTML = tr(S.research);

  const map = $("#map");
  if (map) {
    // A Venn diagram computed from data.js: one circle per topic, its centre at `angle` degrees from the
    // middle. The `hub` topic is the label where all circles meet (with all: true it stands for every
    // paper). Each paper sits in the region of exactly the topics it lists, at the deepest free spot.
    const BR = 34;                                   // paper radius
    const rad = (deg) => (deg * Math.PI) / 180;
    const RC = 265, D = 158;                         // circle radius; distance of each centre from the middle
    const CEN = Object.fromEntries(sets.map((k, i) => {
      const a = rad(S.topics[k].angle ?? (-90 + (360 * i) / sets.length));
      return [k, [Math.cos(a) * D, Math.sin(a) * D, a]];
    }));
    const lines = (k, x, y, size) => {
      const words = tr(S.topics[k].mapLabel) || tr(S.topics[k].name).split(" ");
      return words.map((w, i) => s("tspan", { x, y: y + (i - (words.length - 1) / 2) * size * 1.25 }, w));
    };
    // Topic names: inside the circle near its rim, towards `labelAngle` (default: away from the middle),
    // pulled in until the whole name, as rendered, fits inside its own circle.
    const LABEL = {};
    for (const k of sets) {
      const probe = s("text", { class: "m-set-label", visibility: "hidden" }, lines(k, 0, 8, 24));
      map.append(probe);
      const b = probe.getBBox();
      probe.remove();
      const a = S.topics[k].labelAngle != null ? rad(S.topics[k].labelAngle) : CEN[k][2], [cx, cy] = CEN[k];
      const corners = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]];
      let t = RC - 30, lx, ly;
      do { lx = cx + Math.cos(a) * t; ly = cy + Math.sin(a) * t; t -= 2; }
      while (t > 0 && corners.some(([dx, dy]) => Math.hypot(lx + dx - cx, ly + dy - cy) > RC - 16));
      LABEL[k] = { at: [lx, ly], zone: [lx + b.x + b.width / 2, ly + b.y + b.height / 2, Math.max(b.width, b.height) / 2 - 4] };
    }
    const keepOut = [[0, 0, hubKey ? 88 : 0], ...sets.map((k) => LABEL[k].zone)]; // [x, y, r] papers avoid

    // How far (x, y) is from leaving the region of exactly the topics `ts` (negative: outside it).
    function depth(x, y, ts) {
      let m = Infinity;
      for (const k of sets) {
        const d = Math.hypot(x - CEN[k][0], y - CEN[k][1]);
        m = Math.min(m, ts.includes(k) ? RC - d : d - RC);
      }
      for (const [zx, zy, zr] of keepOut) m = Math.min(m, Math.hypot(x - zx, y - zy) - zr);
      return m;
    }
    // Papers grouped by region, oldest first so positions stay put as papers are added.
    const groups = new Map();
    S.publications.filter(onMap).sort((a, b) => (a.date > b.date ? 1 : -1)).forEach((p) => {
      const ts = sets.filter((t) => p.topics.includes(t));
      const k = ts.join("+");
      if (!groups.has(k)) groups.set(k, { topics: ts, papers: [] });
      groups.get(k).papers.push(p);
    });
    const placed = [];                               // {p, at}
    const EXT = D + RC, STEP = 5, GAP = 2 * BR + 14;
    for (const g of groups.values()) {
      const cand = [];
      for (let x = -EXT; x <= EXT; x += STEP) for (let y = -EXT; y <= EXT; y += STEP) {
        const d = depth(x, y, g.topics);
        if (d >= BR + 6) cand.push([x, y, d]);
      }
      cand.sort((a, b) => b[2] - a[2]);
      const chosen = [];
      for (const p of g.papers) {
        // The deepest spot that keeps clear of the papers already in this region.
        const c = cand.find(([x, y]) => chosen.every(([cx, cy]) => Math.hypot(x - cx, y - cy) >= GAP)) || cand[0] || [0, 0];
        chosen.push(c);
        placed.push({ p, at: [c[0], c[1]] });
      }
    }

    const litables = []; // {node, keys:Set}
    const reg = (node, keys) => { litables.push({ node, keys: new Set(keys) }); return node; };
    const gSets = s("g"), gNames = s("g"), gLinks = s("g", { class: "m-links", "aria-hidden": "true" }), gPapers = s("g");
    const hookTopic = (g, k) => {
      g.addEventListener("mouseenter", () => preview({ topic: k }));
      g.addEventListener("mouseleave", restore);
      g.addEventListener("click", (e) => { e.stopPropagation(); select({ topic: k }); });
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select({ topic: k }); } });
      return g;
    };
    sets.forEach((k, i) => {
      const [cx, cy] = CEN[k], [lx, ly] = LABEL[k].at;
      gSets.append(reg(hookTopic(s("g", {
        class: "m-set", tabindex: 0, role: "button", "data-topic": k, style: `--c:${S.topics[k].color || "var(--blue)"};--d:${i * 0.14}s`,
        "aria-label": T("map.topicAria", { name: tr(S.topics[k].name) })
      }, s("circle", { cx, cy, r: RC })), k), [`t:${k}`]));
      gNames.append(reg(s("text", { class: "m-set-label", "data-topic": k, style: `--c:${S.topics[k].color || "var(--blue)"}` }, lines(k, lx, ly + 8, 24)), [`t:${k}`]));
    });
    if (hubKey) {
      gNames.append(reg(hookTopic(s("g", {
        class: "m-hub", tabindex: 0, role: "button", "data-topic": hubKey, "aria-label": T("map.topicAria", { name: tr(S.topics[hubKey].name) })
      }, s("circle", { cx: 0, cy: 0, r: 78 }), s("text", {}, lines(hubKey, 0, 7, 21))), hubKey), [`t:${hubKey}`]));
    }
    // Subtle cross-paper connection curves that illuminate when a paper is hovered or pinned.
    const placedById = Object.fromEntries(placed.map((x) => [x.p.id, x.at]));
    const vennLinks = [];
    for (const lk of (S.researchMap && S.researchMap.links) || []) {
      const a = placedById[lk.from], b = placedById[lk.to];
      if (!a || !b) continue;
      const dx = b[0] - a[0], dy = b[1] - a[1], dist = Math.hypot(dx, dy);
      if (dist < BR * 2.1) continue;
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const nx = -dy / dist, ny = dx / dist;
      const bend = Math.min(64, dist * 0.24);
      // Pick the bend side with better clearance from other paper bubbles and the central hub text.
      const clearance = (cx, cy) => {
        const qx = 0.25 * a[0] + 0.5 * cx + 0.25 * b[0], qy = 0.25 * a[1] + 0.5 * cy + 0.25 * b[1];
        let minD = Math.hypot(qx, qy) - 62;
        for (const { p, at: [px, py] } of placed) {
          if (p.id === lk.from || p.id === lk.to) continue;
          minD = Math.min(minD, Math.hypot(qx - px, qy - py) - BR);
        }
        return minD;
      };
      const p1 = [mx + nx * bend, my + ny * bend], p2 = [mx - nx * bend, my - ny * bend];
      const [cpx, cpy] = clearance(p1[0], p1[1]) >= clearance(p2[0], p2[1]) ? p1 : p2;
      const sa = Math.atan2(cpy - a[1], cpx - a[0]);
      const ea = Math.atan2(b[1] - cpy, b[0] - cpx);
      const sx = a[0] + Math.cos(sa) * (BR + 4), sy = a[1] + Math.sin(sa) * (BR + 4);
      const ex = b[0] - Math.cos(ea) * (BR + 6), ey = b[1] - Math.sin(ea) * (BR + 6);
      const lg = s("g", { class: `m-link ${lk.kind}` },
        s("path", { d: `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${cpx.toFixed(1)} ${cpy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}` }));
      if (lk.kind === "extends") {
        const sz = 9;
        const tip = [ex + Math.cos(ea) * 2, ey + Math.sin(ea) * 2];
        const h1 = [tip[0] - sz * Math.cos(ea - 0.45), tip[1] - sz * Math.sin(ea - 0.45)];
        const h2 = [tip[0] - sz * Math.cos(ea + 0.45), tip[1] - sz * Math.sin(ea + 0.45)];
        lg.append(s("polygon", { class: "m-link-head", points: `${tip[0].toFixed(1)},${tip[1].toFixed(1)} ${h1[0].toFixed(1)},${h1[1].toFixed(1)} ${h2[0].toFixed(1)},${h2[1].toFixed(1)}` }));
      }
      gLinks.append(lg);
      vennLinks.push({ node: lg, from: lk.from, to: lk.to });
    }
    for (const { p, at: [cx, cy] } of placed) {
      const g = reg(s("g", {
        class: `m-paper ${p.status}${p.firstAuthor ? " first" : ""}`, tabindex: 0, role: "button",
        "aria-label": `${p.id}: ${p.title} (${T(`tag.${p.status}`)}${p.firstAuthor ? `, ${T("tag.first")}` : ""})`, "data-id": p.id
      }, s("g", { class: "bubble" }, s("circle", { cx, cy, r: BR }), s("text", { x: cx, y: cy, class: p.id.length >= 6 ? "long" : null }, p.id))), [`p:${p.id}`]);
      g.addEventListener("mouseenter", () => preview({ paper: p.id }));
      g.addEventListener("mouseleave", restore);
      g.addEventListener("click", (e) => { e.stopPropagation(); select({ paper: p.id }); });
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select({ paper: p.id }); } });
      gPapers.append(g);
    }
    map.append(gSets, gNames, gLinks, gPapers);
    {
      const M = 8, xs = sets.map((k) => CEN[k][0]), ys = sets.map((k) => CEN[k][1]);
      const x0 = Math.min(...xs) - RC - M, x1 = Math.max(...xs) + RC + M, y0 = Math.min(...ys) - RC - M, y1 = Math.max(...ys) + RC + M;
      map.setAttribute("viewBox", [x0, y0, x1 - x0, y1 - y0].map((v) => Math.round(v)).join(" "));
    }

    let selected = null; // {paper} | {topic} | null
    function highlight(state) {
      litables.forEach(({ node }) => node.classList.remove("lit", "active", "neighbor"));
      vennLinks.forEach(({ node }) => node.classList.remove("lit"));
      if (!state) { map.classList.remove("dimmed"); return; }
      map.classList.add("dimmed");
      const want = new Set();
      const neighbors = new Set();
      if (state.paper) {
        const p = pubById[state.paper];
        want.add(`p:${p.id}`);
        p.topics.forEach((t) => want.add(`t:${t}`));
        if (hubKey && S.topics[hubKey].all) want.add(`t:${hubKey}`);
        vennLinks.forEach((l) => {
          if (l.from === p.id || l.to === p.id) {
            l.node.classList.add("lit");
            neighbors.add(`p:${l.from === p.id ? l.to : l.from}`);
          }
        });
      } else {
        want.add(`t:${state.topic}`);
        S.publications.filter((p) => onMap(p) && inTopic(p, state.topic)).forEach((p) => want.add(`p:${p.id}`));
      }
      litables.forEach(({ node, keys }) => {
        if ([...keys].some((k) => want.has(k))) {
          node.classList.add("lit");
          if (state.paper ? node.dataset.id === state.paper : node.dataset.topic === state.topic) node.classList.add("active");
        } else if ([...keys].some((k) => neighbors.has(k))) {
          node.classList.add("neighbor");
        }
      });
    }

    const panel = $("#map-panel");
    function panelDefault() {
      panel.replaceChildren(
        h("p", { class: "panel-hint" }, icon(ICONS.cursor), T("map.hint")),
        h("ul", { class: "panel-topics" }, ...topicKeys.map((k) => {
          const n = S.publications.filter((p) => onMap(p) && inTopic(p, k)).length;
          const color = S.topics[k].color || "var(--ink-soft)";
          return h("li", {}, h("button", {
            type: "button", class: k === hubKey ? "is-hub" : null, style: `--c:${color}`,
            onclick: () => select({ topic: k }), onmouseenter: () => highlight({ topic: k }), onmouseleave: () => highlight(selected)
          },
            h("h3", {}, tr(S.topics[k].name)),
            h("p", {}, tr(S.topics[k].blurb)),
            h("p", { class: "count" }, T("map.papers", { n }))));
        }))
      );
    }
    function panelPaper(p) {
      const rm = S.researchMap;
      const summary = rm && rm.paperSummary && rm.paperSummary[p.id];
      const conns = rm && rm.links ? rm.links.filter((l) => l.from === p.id || l.to === p.id) : [];
      panel.replaceChildren(
        h("button", { class: "panel-back", type: "button", onclick: () => select(null) }, T("map.back")),
        h("div", { class: "panel-paper" },
          h("div", { class: "tagrow" }, tagsFor(p)),
          h("h3", {}, p.title),
          h("p", { class: "authors" }, authorLine(p)),
          h("p", { class: "venue" }, `${tr(p.venue)} · ${fmtMonth(p.date)}`),
          summary
            ? h("div", { class: "panel-qa" },
                h("p", { class: "panel-q" }, h("span", { class: "panel-qa-label" }, T("map.question")), tr(summary.question)),
                h("p", { class: "panel-a" }, tr(summary.answer)))
            : h("p", { class: "snippet" }, p.plain ? tr(p.plain.hook) : h("span", { lang: "en" }, snippet(p.abstract))),
          conns.length
            ? h("div", { class: "panel-conns" },
                h("p", { class: "panel-qa-label" }, T("map.connects")),
                h("ul", {}, ...conns.map((l) => {
                  const otherId = l.from === p.id ? l.to : l.from;
                  const arrow = l.kind === "extends" ? (l.from === p.id ? "→" : "←") : "↔";
                  return h("li", {}, h("button", {
                    type: "button",
                    onclick: () => select({ paper: otherId }),
                    onmouseenter: () => highlight({ paper: otherId }),
                    onmouseleave: () => highlight(selected)
                  },
                    h("span", { class: "pc-arrow", "aria-hidden": "true" }, arrow),
                    h("strong", {}, otherId),
                    h("span", { class: "pc-short" }, tr(l.short))));
                })))
            : null),
        h("div", { class: "links" },
          p.plain ? h("button", { class: "link-btn accent", type: "button", onclick: () => openStory(p.id) }, icon(ICONS.book), T("story.short")) : null,
          ...linkButtons(p),
          h("a", { class: "link-btn", href: pageUrl("/papers/", `#pub-${p.id}`), onclick: (e) => { if (document.getElementById(`pub-${p.id}`)) { e.preventDefault(); focusPub(p.id); } } }, icon(ICONS.arrow), T("map.inList")))
      );
    }
    function panelTopic(k) {
      const papers = S.publications.filter((p) => onMap(p) && inTopic(p, k));
      const filterKey = k === hubKey && S.topics[k].all ? "all" : k;
      panel.replaceChildren(
        h("button", { class: "panel-back", type: "button", onclick: () => select(null) }, T("map.back")),
        h("div", { class: "panel-paper" },
          h("p", { class: "kicker" }, T("map.topic")),
          h("h3", {}, tr(S.topics[k].name)),
          h("p", { class: "snippet", style: "margin-top:10px" }, tr(S.topics[k].blurb))),
        h("ul", { class: "panel-topics", style: "gap:4px;margin-bottom:16px" }, ...papers.map((p) =>
          h("li", {}, h("button", { type: "button", onclick: () => select({ paper: p.id }), onmouseenter: () => highlight({ paper: p.id }), onmouseleave: () => highlight(selected) },
            h("p", { style: "margin:0;font-size:14px" }, h("strong", {}, p.id), " · ", p.title))))),
        h("div", { class: "links" },
          window.SITE.explainers && window.SITE.explainers[k] ? h("a", { class: "link-btn", href: "#explained", onclick: (e) => { e.preventDefault(); if (window.Explainer) window.Explainer.open(k); } }, icon(ICONS.cursor), T("map.explain")) : null,
          h("a", { class: "link-btn", href: pageUrl("/papers/", "", filterKey === "all" ? {} : { topic: filterKey }), onclick: (e) => { if ($("#publications")) { e.preventDefault(); setPubFilter(filterKey); $("#publications").scrollIntoView(); } } }, icon(ICONS.arrow), T("map.filter")))
      );
    }
    function render(state) {
      if (!state) panelDefault();
      else if (state.paper) panelPaper(pubById[state.paper]);
      else panelTopic(state.topic);
    }
    function preview(state) { highlight(state); render(state); }
    function restore() { highlight(selected); render(selected); }
    function select(state) { selected = state; restore(); }
    selectVenn = select;
    map.addEventListener("click", (e) => { if (e.target === map) select(null); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && selected && !document.querySelector("dialog[open]")) select(null);
    });
    panelDefault();

    // Entrance: topics grow, edges draw, papers pop in, the first time the map is seen.
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      map.querySelectorAll(".m-paper .bubble").forEach((b, i) => b.style.setProperty("--d", `${0.75 + i * 0.07}s`));
      map.classList.add("pre");
      const mio = new IntersectionObserver((entries) => {
        if (!entries.some((en) => en.isIntersecting)) return;
        mio.disconnect();
        map.classList.add("play");
        setTimeout(() => map.classList.remove("pre", "play"), 2200);
      }, { threshold: 0.25 });
      mio.observe(map);
    }
  }

  // ---------- publications (Papers page) ----------
  const pubList = $("#stories");
  if (pubList) {
    const pubFilters = [
      { key: "all", label: T("pubs.all"), test: () => true },
      ...topicKeys.filter((k) => !(k === hubKey && S.topics[k].all)).map((k) => ({ key: k, label: tr(S.topics[k].name), test: (p) => p.topics.includes(k) })),
      { key: "first", label: T("pubs.first"), test: (p) => p.firstAuthor },
      { key: "published", label: T("pubs.published"), test: (p) => p.status === "published" || p.status === "accepted" }
    ];
    let pubFilter = "all", pubQuery = "";
    const pubEmpty = $("#pubs-empty");
    const pubFilterBar = $("#pub-filters");
    pubFilterBar.append(...pubFilters.map((f) =>
      h("button", { class: "chip", type: "button", "data-key": f.key, "aria-pressed": String(f.key === pubFilter), onclick: () => setPubFilter(f.key) },
        f.label, h("span", { class: "n" }, String(S.publications.filter(f.test).length)))
    ));
    const pubSearch = h("input", {
      class: "pub-search-input", type: "search", placeholder: T("pubs.search"), "aria-label": T("pubs.search"),
      oninput: (e) => { pubQuery = e.target.value; renderPubs(); }
    });
    pubFilterBar.append(h("label", { class: "pub-search" }, icon(ICONS.search), pubSearch));
    const haystack = (p) => fold([p.id, p.title, p.authors.join(" "), tr(p.venue), p.date.slice(0, 4), p.abstract, p.plain ? tr(p.plain.hook) : ""].join(" "));
    setPubFilter = (key) => {
      if (!pubFilters.some((x) => x.key === key)) key = "all";
      pubFilter = key;
      pubFilterBar.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.key === key)));
      renderPubs();
    };
    setPubQuery = (q) => { pubQuery = q; pubSearch.value = q; renderPubs(); };
    // One 3D flip card per paper (newest first, as in data.js): pure MIT Press illustration
    // on the front; hovering (or tapping on touch devices) flips smoothly to reveal the title,
    // metadata, hook, and quick links. Clicking the back opens the full plain-words story modal.
    let flippedCard = null;
    function setFlipped(card) {
      if (flippedCard && flippedCard !== card) flippedCard.classList.remove("is-flipped");
      flippedCard = card;
      if (card) card.classList.add("is-flipped");
    }
    function pubCard(p, i) {
      const card = h("article", { class: "story-card flip-card" });
      const front = h("div", {
        class: "flip-face flip-front",
        "aria-hidden": "true",
        html: art(p, i < 6),
        onclick: (e) => { e.stopPropagation(); setFlipped(card); }
      });
      const back = h("div", { class: "flip-face flip-back" },
        h("a", {
          class: "story-open",
          href: `#story-${p.id}`,
          onclick: (e) => { e.preventDefault(); openStory(p.id); }
        },
          h("p", { class: "story-meta" },
            h("span", { class: `mini-badge ${p.status}${p.firstAuthor ? " first" : ""}`, "aria-hidden": "true" }, p.id),
            `${p.date.slice(0, 4)} · ${T(`tag.${p.status}`)}`),
          h("h3", {}, p.title),
          h("p", { class: "story-authors" }, authorLine(p)),
          h("p", { class: "story-venue" }, tr(p.venue)),
          p.plain ? h("p", { class: "story-hook" }, tr(p.plain.hook)) : null),
        h("div", { class: "story-actions links" },
          p.plain ? h("button", { class: "link-btn accent", type: "button", onclick: () => openStory(p.id) }, icon(ICONS.book), T("story.short")) : null,
          ...linkButtons(p),
          h("button", { class: "link-btn", type: "button", onclick: () => openCite(p.id) }, icon(ICONS.quote), T("pubs.cite"))));

      card.append(h("div", { class: "flip-inner" }, front, back));
      card.addEventListener("mouseleave", () => { if (flippedCard === card) setFlipped(null); });
      return h("li", { id: `pub-${p.id}` }, card);
    }
    document.addEventListener("click", (e) => {
      if (flippedCard && !e.target.closest(".flip-card")) setFlipped(null);
    });
    function renderPubs() {
      flippedCard = null;
      const f = pubFilters.find((x) => x.key === pubFilter);
      const words = fold(pubQuery).split(/\s+/).filter(Boolean);
      const items = S.publications.filter((p) => f.test(p) && words.every((w) => haystack(p).includes(w)));
      pubList.replaceChildren(...items.map((p, i) => pubCard(p, i)));
      pubEmpty.hidden = items.length > 0;
      pubEmpty.textContent = T("pubs.empty");
    }
    focusPub = (id, instant = false) => {
      if (!document.getElementById(`pub-${id}`)) { pubQuery = ""; pubSearch.value = ""; setPubFilter("all"); }
      const li = document.getElementById(`pub-${id}`);
      if (!li) return;
      const card = li.querySelector(".story-card");
      li.scrollIntoView({ block: "center", behavior: instant ? "instant" : "smooth" });
      setFlipped(card);
      card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
      setTimeout(() => card.classList.remove("flash"), 1800);
      history.replaceState(null, "", `#pub-${id}`);
    };
    // Support pre-filtered arrivals like /papers/?topic=qc or /papers/?q=Jakub
    try {
      const qs = new URLSearchParams(location.search);
      const initTopic = qs.get("topic");
      const initQ = qs.get("q");
      if (initTopic && pubFilters.some((x) => x.key === initTopic)) pubFilter = initTopic;
      if (initQ) { pubQuery = initQ; pubSearch.value = initQ; }
      pubFilterBar.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.key === pubFilter)));
    } catch (e) {}
    renderPubs();
  }

  // ---------- citations ----------
  const citeDialog = $("#cite-dialog");
  if (citeDialog) {
    const TEX = {
      "ç": "{\\c{c}}", "č": "{\\v{c}}", "ě": "{\\v{e}}", "ř": "{\\v{r}}", "š": "{\\v{s}}", "Š": "{\\v{S}}", "ž": "{\\v{z}}",
      "á": "{\\'a}", "é": "{\\'e}", "í": "{\\'i}", "ó": "{\\'o}", "ú": "{\\'u}", "è": "{\\`e}", "à": "{\\`a}",
      "ä": "{\\\"a}", "ö": "{\\\"o}", "ü": "{\\\"u}", "ñ": "{\\~n}", "ł": "{\\l}"
    };
    const tex = (str) => str.replace(/[^\x00-\x7F]/g, (c) => TEX[c] || c);
    const ascii = (str) => str.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");
    // Compound surnames that the "last word is the surname" rule would get wrong.
    const SURNAMES = { "Llorenç Balada Gaggioli": ["Balada Gaggioli", "Llorenç"] };
    const splitName = (n) => SURNAMES[n] || [n.split(" ").slice(-1)[0], n.split(" ").slice(0, -1).join(" ")];
    const STOP = new Set(["a", "an", "the", "of", "on", "and", "for", "via", "with", "in"]);
    function bibtex(p) {
      const [last] = splitName(p.authors[0]);
      const year = p.date.slice(0, 4);
      const word = p.title.split(/\s+/).find((w) => !STOP.has(w.toLowerCase())) || "paper";
      const key = ascii(last).toLowerCase().replace(/[^a-z]/g, "") + year + ascii(word).toLowerCase().replace(/[^a-z]/g, "");
      // Brace words with capitals (after the first) so bibliography styles keep their case.
      const title = p.title.split(" ").map((w, i) => (i && /[A-Z]/.test(w) ? `{${tex(w)}}` : tex(w))).join(" ");
      const authors = p.authors.map((a) => { const [l, f] = splitName(a); return tex(f ? `${l}, ${f}` : l); }).join(" and ");
      const arxiv = p.links.arxiv && p.links.arxiv.match(/abs\/(.+)$/);
      const fields = p.cite
        ? [
            ["title", title],
            ["author", authors],
            ["journal", p.cite.journal],
            ...(p.cite.volume ? [["volume", p.cite.volume]] : []),
            ...(p.cite.number ? [["pages", p.cite.number]] : []),
            ["year", year],
            ...(p.cite.doi ? [["doi", p.cite.doi]] : []),
            ...(p.cite.note ? [["note", p.cite.note]] : []),
            ...(!p.cite.doi && arxiv ? [["eprint", arxiv[1]], ["archivePrefix", "arXiv"], ["url", p.links.arxiv]] : [])
          ]
        : [["title", title], ["author", authors], ["year", year], ...(arxiv ? [["eprint", arxiv[1]], ["archivePrefix", "arXiv"], ["url", p.links.arxiv]] : [])];
      const pad = Math.max(...fields.map(([k]) => k.length));
      return `@${p.cite ? "article" : "misc"}{${key},\n${fields.map(([k, v]) => `  ${k.padEnd(pad)} = {${v}}`).join(",\n")}\n}`;
    }
    let citing = null;
    async function copyText(text, btn, done) {
      try { await navigator.clipboard.writeText(text); }
      catch (e) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
        document.body.append(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const old = btn.textContent; btn.textContent = done;
      setTimeout(() => { btn.textContent = old; }, 1600);
    }
    openCite = (id) => {
      citing = pubById[id];
      if (!citing) return;
      $("#cite-paper").textContent = citing.title;
      $("#cite-bib").textContent = bibtex(citing);
      citeDialog.showModal();
    };
    $("#cite-copy").addEventListener("click", (e) => copyText($("#cite-bib").textContent, e.currentTarget, T("cite.copied")));
    $("#cite-link").addEventListener("click", (e) => copyText(`${location.origin}/papers/${I18N.lang === "en" ? "" : `?lang=${I18N.lang}`}#pub-${citing.id}`, e.currentTarget, T("cite.linkCopied")));
    citeDialog.addEventListener("click", (e) => { if (e.target === citeDialog) citeDialog.close(); });
  }

  // ---------- papers in plain words ----------
  // The story reader behind each card. Text lives in data.js (`plain` on each publication).
  const storyDialog = $("#story-dialog");
  if (storyDialog) {
    const storyPubs = S.publications.filter((p) => p.plain);
    let storyIdx = 0;
    openStory = (id) => {
      const p = pubById[id];
      if (!p || !p.plain) { focusPub(id); return; }
      storyIdx = storyPubs.indexOf(p);
      renderStory();
      if (!storyDialog.open) storyDialog.showModal();
      history.replaceState(null, "", `#story-${id}`);
    };
    function renderStory() {
      const p = storyPubs[storyIdx];
      const go = (fn) => () => { storyDialog.close(); fn(); };
      const storyFig = $("#story-art");
      storyFig.classList.toggle("has-cover", !!p.cover);
      storyFig.innerHTML = art(p, true);
      $("#story-count").textContent = T("story.count", { i: storyIdx + 1, n: storyPubs.length });
      $("#story-body").replaceChildren(
        h("p", { class: "kicker" }, T("story.kicker")),
        h("h2", { id: "story-title" }, p.title),
        h("p", { class: "authors" }, authorLine(p)),
        h("p", { class: "venue" }, `${tr(p.venue)} · ${fmtMonth(p.date)}`),
        h("div", { class: "tagrow" }, tagsFor(p)),
        h("p", { class: "story-lead" }, tr(p.plain.hook)),
        ...tr(p.plain.text).map((t) => h("p", {}, t)),
        h("div", { class: "links" },
          ...linkButtons(p),
          onMap(p) ? h("button", { class: "link-btn", type: "button", onclick: go(() => {
            if ($("#map")) {
              selectVenn({ paper: p.id });
              $("#research").scrollIntoView({ behavior: "smooth" });
            } else {
              location.href = pageUrl("/research/", `#map-${p.id}`);
            }
          }) }, icon(ICONS.target), T("pubs.onMap")) : null,
          citeDialog ? h("button", { class: "link-btn", type: "button", onclick: () => openCite(p.id) }, icon(ICONS.quote), T("pubs.cite")) : null),
        h("details", { class: "story-abstract" }, h("summary", {}, T("story.abstract")), h("p", { lang: "en" }, p.abstract)));
      $(".story-scroll").scrollTop = 0;
    }
    function stepStory(d) {
      storyIdx = (storyIdx + d + storyPubs.length) % storyPubs.length;
      renderStory();
      history.replaceState(null, "", `#story-${storyPubs[storyIdx].id}`);
    }
    $("#story-prev").append(icon(ICONS.left));
    $("#story-next").append(icon(ICONS.right));
    $("#story-prev").addEventListener("click", () => stepStory(-1));
    $("#story-next").addEventListener("click", () => stepStory(1));
    storyDialog.addEventListener("keydown", (e) => {
      if ((citeDialog && citeDialog.open) || e.target.closest("summary, a, input")) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); stepStory(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); stepStory(1); }
    });
    storyDialog.addEventListener("click", (e) => { if (e.target === storyDialog) storyDialog.close(); });
    storyDialog.addEventListener("close", () => {
      if (location.hash.startsWith("#story-")) history.replaceState(null, "", location.pathname + location.search);
    });
  }

  // ---------- co-authors (People page) ----------
  const graph = $("#people-graph");
  if (graph) {
    // Built from the author lists and grouped by S.coauthorGroups.
    const PC = [400, 300], PR = 226, ME_R = 46;
    const people = new Map();
    [...S.publications].reverse().forEach((p) => p.authors.forEach((a) => {
      if (byMe(a)) return;
      if (!people.has(a)) people.set(a, { name: a, papers: [] });
      people.get(a).papers.unshift(p.id); // newest first
    }));

    const groups = (S.coauthorGroups && S.coauthorGroups.length
      ? S.coauthorGroups
      : [{ id: "other", name: T("people.kicker"), sub: null, color: "var(--blue)", ink: "var(--accent-ink)", members: [] }]
    ).map((g) => ({ ...g, people: [] }));
    const groupById = Object.fromEntries(groups.map((g) => [g.id, g]));
    const fallbackGroup = groupById.other || groups[groups.length - 1];
    const memberGroup = new Map();
    groups.forEach((g) => (g.members || []).forEach((m) => memberGroup.set(m, g)));

    for (const q of people.values()) {
      const g = memberGroup.get(q.name) || fallbackGroup;
      q.group = g;
      g.people.push(q);
    }
    const activeGroups = groups.filter((g) => g.people.length > 0);
    // Keep most-frequent collaborators first inside each group.
    activeGroups.forEach((g) => g.people.sort((a, b) => b.papers.length - a.papers.length || a.name.localeCompare(b.name)));

    // Place groups around the circle with a small gap between adjacent groups.
    const GAP_SLOTS = activeGroups.length > 1 ? 0.55 : 0;
    const totalPeople = [...people.values()].length;
    const totalSlots = totalPeople + activeGroups.length * GAP_SLOTS;
    const step = (2 * Math.PI) / totalSlots;
    const crew = [];
    let cursor = -Math.PI / 2;
    activeGroups.forEach((g) => {
      g.startAngle = cursor;
      g.people.forEach((q, idx) => {
        q.angle = cursor + idx * step;
        q.x = PC[0] + PR * Math.cos(q.angle);
        q.y = PC[1] + PR * Math.sin(q.angle);
        q.r = Math.min(32, 13 + 5 * (q.papers.length - 1));
        const w = q.name.split(" ");
        q.initials = (w[0][0] + w[w.length - 1][0]).toUpperCase();
        crew.push(q);
      });
      g.endAngle = cursor + (g.people.length - 1) * step;
      cursor += (g.people.length + GAP_SLOTS) * step;
    });

    const pairs = new Map(); // "a|b" -> shared paper ids
    S.publications.forEach((p) => {
      const others = p.authors.filter((a) => !byMe(a));
      others.forEach((a, i) => others.slice(i + 1).forEach((b) => {
        const key = [a, b].sort().join("|");
        if (!pairs.has(key)) pairs.set(key, []);
        pairs.get(key).push(p.id);
      }));
    });

    const pplNodes = []; // {node, names:Set, groups:Set}
    const regP = (node, names, gIds) => {
      pplNodes.push({ node, names: new Set(names), groups: new Set(gIds || names.map((n) => people.get(n) && people.get(n).group.id).filter(Boolean)) });
      return node;
    };
    const gArcs = s("g"), gChords = s("g"), gSpokes = s("g"), gPeople = s("g"), gLabels = s("g");

    // Subtle colored arc band tying each group's nodes together along the ring.
    const arcPath = (r, a0, a1) => {
      const sx = PC[0] + r * Math.cos(a0), sy = PC[1] + r * Math.sin(a0);
      const ex = PC[0] + r * Math.cos(a1), ey = PC[1] + r * Math.sin(a1);
      const large = a1 - a0 > Math.PI ? 1 : 0;
      return `M${sx.toFixed(1)} ${sy.toFixed(1)} A${r} ${r} 0 ${large} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    };
    activeGroups.forEach((g) => {
      const pad = 0.085;
      const arc = s("path", {
        class: "pp-group-arc",
        d: arcPath(PR, g.startAngle - pad, g.endAngle + pad),
        style: `--g-color:${g.color}`
      });
      gArcs.append(regP(arc, g.people.map((q) => q.name), [g.id]));
    });

    for (const [key, ids] of pairs) {
      const [a, b] = key.split("|").map((n) => people.get(n));
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      const cx = PC[0] + (mx - PC[0]) * 0.35, cy = PC[1] + (my - PC[1]) * 0.35;
      gChords.append(regP(s("path", { class: "pp-chord", d: `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`, "stroke-width": 1 + (ids.length - 1) }), [a.name, b.name]));
    }
    crew.forEach((q) => {
      const ux = Math.cos(q.angle), uy = Math.sin(q.angle), n = q.papers.length;
      const gStyle = `--g-color:${q.group.color};--g-ink:${q.group.ink}`;
      gSpokes.append(regP(s("line", {
        class: "pp-spoke", style: gStyle,
        x1: PC[0] + ux * ME_R, y1: PC[1] + uy * ME_R, x2: q.x - ux * q.r, y2: q.y - uy * q.r, "stroke-width": 1.4 + 1.8 * (n - 1)
      }), [q.name], [q.group.id]));
      const g = regP(s("g", {
        class: "pp-node", style: gStyle, tabindex: 0, role: "button",
        "data-name": q.name, "data-group": q.group.id,
        "aria-label": `${q.name} (${tr(q.group.name)}): ${n === 1 ? T("people.one") : T("people.count", { n })}`
      },
        s("circle", { cx: q.x, cy: q.y, r: q.r }),
        s("text", { class: "pp-initials", x: q.x, y: q.y }, q.initials)), [q.name], [q.group.id]);
      g.addEventListener("mouseenter", () => previewP({ person: q.name }));
      g.addEventListener("mouseleave", restoreP);
      g.addEventListener("click", (e) => { e.stopPropagation(); selectP({ person: q.name }); });
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectP({ person: q.name }); } });
      gPeople.append(g);
      const lr = PR + q.r + 10, lx = PC[0] + lr * ux, ly = PC[1] + lr * uy;
      const anchor = ux > 0.08 ? "start" : ux < -0.08 ? "end" : "middle";
      const dy = Math.abs(ux) <= 0.08 ? (uy < 0 ? -4 : 14) : Math.abs(ux) < 0.5 ? (uy < 0 ? -2 : 10) : 5;
      gLabels.append(regP(s("text", { class: "pp-label", x: lx, y: ly + dy, "text-anchor": anchor }, q.name), [q.name], [q.group.id]));
    });
    const meClip = s("clipPath", { id: "pp-me-clip" }, s("circle", { cx: PC[0], cy: PC[1], r: ME_R - 3 }));
    const meNode = s("g", { class: "pp-me" },
      s("circle", { cx: PC[0], cy: PC[1], r: ME_R }),
      s("image", { href: asset(P.photo), x: PC[0] - ME_R, y: PC[1] - ME_R, width: ME_R * 2, height: ME_R * 2, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#pp-me-clip)" }));
    graph.append(s("defs", {}, meClip), gChords, gSpokes, gArcs, gPeople, gLabels, meNode);
    // Phones hide the names (the list beside the graph has them), so crop the empty margin around the ring.
    const narrow = window.matchMedia("(max-width: 560px)");
    const fitGraph = () => graph.setAttribute("viewBox", narrow.matches ? "136 36 528 528" : "0 0 800 600");
    narrow.addEventListener("change", fitGraph);
    fitGraph();

    let pSelected = null; // null | { person: name } | { group: id }
    function highlightP(sel) {
      graph.classList.toggle("dimmed", !!sel);
      pplNodes.forEach(({ node, names, groups: gIds }) => {
        node.classList.remove("near");
        let lit = false, active = false;
        if (sel && sel.person) {
          lit = names.has(sel.person);
          active = node.dataset && node.dataset.name === sel.person;
        } else if (sel && sel.group) {
          lit = gIds.has(sel.group);
          active = node.classList.contains("pp-group-arc") && lit;
        }
        node.classList.toggle("lit", lit);
        node.classList.toggle("active", active);
      });
      // Light the co-authors who share a paper with the selected person too.
      if (sel && sel.person) for (const [key] of pairs) {
        const [a, b] = key.split("|");
        if (a !== sel.person && b !== sel.person) continue;
        const other = a === sel.person ? b : a;
        pplNodes.forEach(({ node, names }) => {
          if (names.size === 1 && names.has(other) && !node.classList.contains("pp-spoke") && !node.classList.contains("pp-group-arc")) {
            node.classList.add("lit", "near");
          }
        });
      }
    }
    const pPanel = $("#people-panel");
    const paperRow = (id) => {
      const p = pubById[id];
      return h("li", {}, h("button", { type: "button", onclick: () => openStory(id) },
        h("span", { class: `mini-badge ${p.status}${p.firstAuthor ? " first" : ""}`, "aria-hidden": "true" }, p.id),
        h("span", {}, p.title)));
    };
    function pPanelDefault(activeGroupId = null) {
      const joint = S.publications.filter((p) => p.authors.length > 1).length;
      const shownGroups = activeGroupId ? activeGroups.filter((g) => g.id === activeGroupId) : activeGroups;
      pPanel.replaceChildren(
        h("p", { class: "people-summary" }, T("people.summary", { p: crew.length, n: joint })),
        h("p", { class: "panel-hint" }, icon(ICONS.cursor), T("people.hint")),
        h("div", { class: "people-group-filter", role: "group", "aria-label": T("people.allGroups") },
          h("button", {
            class: "chip", type: "button", "aria-pressed": String(!activeGroupId),
            onclick: () => selectP(null)
          }, T("people.allGroups")),
          ...activeGroups.map((g) => h("button", {
            class: "chip people-group-chip", type: "button", style: `--g-color:${g.color};--g-ink:${g.ink}`,
            "aria-pressed": String(activeGroupId === g.id),
            onclick: () => selectP(pSelected && pSelected.group === g.id ? null : { group: g.id }),
            onmouseenter: () => highlightP({ group: g.id }),
            onmouseleave: () => highlightP(pSelected)
          }, h("span", { class: "people-group-dot", "aria-hidden": "true" }), tr(g.name), h("span", { class: "n" }, String(g.people.length))))),
        h("div", { class: "people-groups" }, ...shownGroups.map((g) =>
          h("section", { class: "people-group", style: `--g-color:${g.color};--g-ink:${g.ink}` },
            h("button", {
              class: "people-group-head", type: "button",
              onclick: () => selectP(pSelected && pSelected.group === g.id ? null : { group: g.id }),
              onmouseenter: () => highlightP({ group: g.id }),
              onmouseleave: () => highlightP(pSelected)
            },
              h("span", { class: "people-group-dot", "aria-hidden": "true" }),
              h("span", { class: "people-group-name" }, tr(g.name)),
              g.sub ? h("span", { class: "people-group-sub" }, tr(g.sub)) : null),
            h("ul", { class: "people-chips" }, ...g.people.map((q) =>
              h("li", {}, h("button", {
                class: "chip", type: "button",
                onclick: () => selectP({ person: q.name }),
                onmouseenter: () => highlightP({ person: q.name }),
                onmouseleave: () => highlightP(pSelected)
              }, q.name, h("span", { class: "n" }, String(q.papers.length)))))))))
      );
    }
    function pPanelPerson(name) {
      const q = people.get(name), n = q.papers.length, g = q.group;
      pPanel.replaceChildren(
        h("button", { class: "panel-back", type: "button", onclick: () => selectP(null) }, T("people.back")),
        h("div", { class: "panel-paper" },
          h("p", { class: "people-group-tag", style: `--g-color:${g.color};--g-ink:${g.ink}` },
            h("span", { class: "people-group-dot", "aria-hidden": "true" }),
            tr(g.name), g.sub ? ` · ${tr(g.sub)}` : ""),
          h("h3", {}, name),
          h("p", { class: "venue", style: "margin-top:6px" }, n === 1 ? T("people.one") : T("people.count", { n }))),
        h("ul", { class: "people-papers" }, ...q.papers.map(paperRow)),
        h("div", { class: "links" },
          h("a", { class: "link-btn", href: pageUrl("/papers/", "", { q: name }), onclick: (e) => { if ($("#publications")) { e.preventDefault(); setPubFilter("all"); setPubQuery(name); $("#publications").scrollIntoView(); } } }, icon(ICONS.arrow), T("people.inList"))));
    }
    function renderP(sel) {
      if (sel && sel.person) pPanelPerson(sel.person);
      else pPanelDefault(sel && sel.group ? sel.group : null);
    }
    function previewP(sel) { highlightP(sel); if (sel && sel.person) pPanelPerson(sel.person); }
    function restoreP() { highlightP(pSelected); renderP(pSelected); }
    function selectP(sel) { pSelected = sel; restoreP(); }
    graph.addEventListener("click", (e) => { if (!e.target.closest(".pp-node")) selectP(null); });
    pPanelDefault();
  }

  // ---------- projects (Research page) ----------
  const projectsList = $("#projects-list");
  if (projectsList) {
    (S.projects || []).forEach((pr) => {
      const logo = h("div", { class: "project-logo", "aria-hidden": "true" }, h("span", { class: "project-logo-text" }, pr.name));
      const stat = h("p", { class: "project-stat", hidden: true });
      projectsList.append(h("article", { class: "project card", id: `project-${pr.id}` },
        h("div", { class: "project-glow", "aria-hidden": "true" }),
        h("a", { class: "project-visual", href: pr.url, target: "_blank", rel: "noopener", tabindex: "-1", "aria-hidden": "true" }, logo),
        h("div", { class: "project-body" },
          h("p", { class: "kicker" }, tr(pr.kicker)),
          h("h2", { class: "section-title" }, h("a", { href: pr.url, target: "_blank", rel: "noopener" }, `${pr.name}: ${tr(pr.title)}`)),
          h("p", { class: "lead" }, tr(pr.blurb)),
          stat,
          h("div", { class: "project-links" },
            h("a", { class: "btn", href: pr.url, target: "_blank", rel: "noopener" }, tr(pr.cta), icon(ICONS.arrow)),
            ...(pr.links || []).map((l) => h("a", { class: "chip", href: l.href, target: "_blank", rel: "noopener" }, tr(l.label)))))));

      // The logo is inlined (not an <img>) so its letters follow this site's light/dark theme.
      if (pr.logo) fetch(asset(pr.logo)).then((r) => (r.ok ? r.text() : Promise.reject())).then((svg) => {
        logo.innerHTML = svg.replace(/<title[^>]*>.*?<\/title>/s, "").replace(/\saria-labelledby="[^"]*"/, "");
      }).catch(() => {});
      // Optional live number, read from the project's own homepage (same site, so no CORS issue).
      if (pr.stat) fetch(pr.url).then((r) => (r.ok ? r.text() : Promise.reject())).then((html) => {
        const text = new DOMParser().parseFromString(html, "text/html").body.textContent.replace(/\s+/g, " ");
        const m = text.match(new RegExp(pr.stat.pattern));
        if (!m) return;
        const n = Number(m[1].replace(/[^\d]/g, ""));
        if (!n) return;
        stat.hidden = false;
        stat.append(h("strong", {}, n.toLocaleString(I18N.locale)), " ", tr(pr.stat.label), h("span", { class: "project-live" }, T("projects.stat")));
      }).catch(() => {});
    });
  }

  // ---------- activities (Activities page) ----------
  const actBar = $("#act-filters");
  if (actBar && $("#acts")) {
    const KIND_COLOR = { conference: "var(--blue)", workshop: "var(--green)", school: "var(--yellow)", visit: "#c77d9b", course: "var(--ink-faint)" };
    const actFilters = [
      { key: "all", label: T("acts.all"), test: () => true },
      { key: "upcoming", label: T("acts.upcoming"), test: (a) => isUpcoming(a.date) },
      { key: "talk", label: T("acts.talks"), test: (a) => a.role === "talk" },
      { key: "poster", label: T("acts.posters"), test: (a) => a.role === "poster" },
      ...Object.keys(KIND_COLOR).map((k) => ({ key: k, label: T(`kinds.${k}`), test: (a) => a.kind === k }))
    ].filter((f) => S.activities.some(f.test));
    let actFilter = "all";
    actBar.append(...actFilters.map((f) =>
      h("button", { class: "chip", type: "button", "data-key": f.key, "aria-pressed": String(f.key === actFilter), onclick: () => { actFilter = f.key; actBar.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.key === f.key))); renderActs(); } },
        f.label, h("span", { class: "n" }, String(S.activities.filter(f.test).length)))
    ));
    function renderActs() {
      const f = actFilters.find((x) => x.key === actFilter);
      const items = S.activities.filter(f.test).sort((a, b) => ymdKey(b.date) - ymdKey(a.date));
      const years = [...new Set(items.map((a) => parseYM(a.date).y))];
      $("#acts").replaceChildren(...years.map((y) =>
        h("div", { class: "act-year" },
          h("h3", {}, String(y)),
          h("ul", { class: "act-list" }, ...items.filter((a) => parseYM(a.date).y === y).map((a) => {
            const upcoming = isUpcoming(a.date);
            return h("li", { class: `act${upcoming ? " is-upcoming" : ""}` },
              h("span", { class: "act-month" }, MONTHS[parseYM(a.date).m - 1]),
              h("div", {},
                h("div", { class: "act-title" }, a.title),
                h("div", { class: "act-place" }, h("span", { class: "kind-dot", style: `background:${KIND_COLOR[a.kind]}` }), `${T(`kind.${a.kind}`)} · ${tr(a.place)}`)),
              h("div", { class: "act-tags" },
                upcoming ? h("span", { class: "tag upcoming" }, T("tag.upcoming")) : null,
                a.role ? h("span", { class: `tag ${a.role}` }, T(`tag.${a.role}`)) : null));
          })))
      ));
    }
    renderActs();
  }

  // Deep links: /papers/#pub-UGS, /papers/#story-UGS, and /research/#map-UGS.
  const deep = location.hash.match(/^#(pub|story|map)-(.+)$/);
  if (deep && pubById[deep[2]]) {
    setTimeout(() => {
      if (deep[1] === "story" && storyDialog) openStory(deep[2]);
      else if (deep[1] === "pub" && pubList) focusPub(deep[2], true);
      else if (deep[1] === "map" && map) {
        selectVenn({ paper: deep[2] });
      }
    }, 220);
  }

  // ---------- CV (CV page) ----------
  if ($("#timeline")) {
    if ($("#cv-link")) $("#cv-link").href = asset(P.links.cv);
    if (P.cvUpdated && $("#cv-updated")) $("#cv-updated").textContent = T("cv.updated", { date: fmtMonth(P.cvUpdated) });
    $("#timeline").append(...S.cv.map((e) =>
      h("li", { class: `tl ${e.kind}${e.end ? "" : " current"}` },
        h("div", { class: "tl-date" }, `${fmtMonth(e.start)} – ${e.end ? fmtMonth(e.end) : T("cv.present")}`),
        h("div", {},
          h("h3", {}, tr(e.title), h("span", { class: `tag tl-kind ${e.kind}` }, T(`cv.${e.kind}`))),
          h("p", {},
            h("a", { href: e.orgUrl, target: "_blank", rel: "noopener" }, tr(e.org)),
            e.group ? [" · ", h("a", { href: e.groupUrl, target: "_blank", rel: "noopener" }, tr(e.group))] : null)))
    ));
  }

  // ---------- footer (all pages) ----------
  const mail = $("#footer-email");
  if (mail) {
    mail.href = `mailto:${P.email}`;
    mail.textContent = P.email;
  }
  if ($("#address")) $("#address").replaceChildren(...tr(P.address).flatMap((l, i) => (i ? [h("br"), l] : [l])));
  if ($("#year")) $("#year").textContent = String(now.getFullYear());
  if ($("#eu-stars")) {
    const star = (cx, cy, r) => {
      let d = "";
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.4 : r;
        d += `${i ? "L" : "M"}${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)}`;
      }
      return s("path", { d: d + "Z" });
    };
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      $("#eu-stars").append(star(30 + 12 * Math.sin(a), 20 - 12 * Math.cos(a), 2.2));
    }
  }

  // ---------- language switch ----------
  document.querySelectorAll(".lang-switch a[data-lang]").forEach((a) => {
    const on = a.dataset.lang === I18N.lang;
    if (on) a.setAttribute("aria-current", "true");
    a.setAttribute("aria-label", I18N.langs[a.dataset.lang]);
    a.addEventListener("click", (e) => { e.preventDefault(); I18N.set(a.dataset.lang); });
  });

  // Keep ?lang= propagated across page links when present in URL, and mark the current page active.
  document.querySelectorAll(".topbar a[data-page]").forEach((a) => {
    const isCurrent = a.dataset.page === currentPage;
    if (a.closest(".nav-links")) {
      a.classList.toggle("active", isCurrent);
      if (isCurrent) a.setAttribute("aria-current", "page");
    }
    if (urlLang && a.getAttribute("href").startsWith("/")) {
      a.setAttribute("href", pageUrl(a.getAttribute("href")));
    }
  });

  // ---------- chrome: nav, theme, reveal ----------
  const topbar = $(".topbar");
  const toTop = $("#to-top");
  if (toTop) toTop.append(icon(ICONS.up));
  const onScroll = () => {
    if (topbar) topbar.classList.toggle("scrolled", window.scrollY > 8);
    if (toTop) toTop.classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = $(".menu-toggle"), links = $("#nav-links");
  if (menuBtn && links) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") !== "true";
      menuBtn.setAttribute("aria-expanded", String(open));
      links.classList.toggle("open", open);
    });
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) { menuBtn.setAttribute("aria-expanded", "false"); links.classList.remove("open"); }
    });
  }

  const root = document.documentElement;
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : mq.matches;
  const syncTheme = () => root.classList.toggle("is-dark", isDark());
  const themeBtn = $(".theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      root.dataset.theme = isDark() ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      syncTheme();
    });
  }
  mq.addEventListener("change", syncTheme);
  syncTheme();

  window.ResearchMap = {
    selectPaper(id, scroll = false) {
      selectVenn(id ? { paper: id } : null);
      if (scroll) {
        const el = $(".map-wrap");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    },
    selectTopic(k) { selectVenn(k ? { topic: k } : null); },
    openStory,
    focusPub,
    pageUrl,
    linkButtons,
    tagsFor,
    authorLine,
    fmtMonth,
    icon,
    ICONS
  };

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const els = document.querySelectorAll(".section-head, .map-wrap, .people-wrap, .intro-grid > *, .project, .stories > li, .act-year, .tl");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }

  requestAnimationFrame(() => I18N.restoreScroll());
})();
