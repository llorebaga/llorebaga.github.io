/*
 * Structured PhD research map: Topics -> Research Questions -> Papers -> How they link.
 * Reads `window.SITE.researchMap`, `window.SITE.topics`, and `window.SITE.publications`.
 * Draws smooth SVG flow ribbons and a right-hand connection arc diagram synced with the DOM.
 */
(function () {
  "use strict";
  const S = window.SITE;
  const RM = S && S.researchMap;
  const I18N = window.I18N;
  const RMAPI = window.ResearchMap;
  const root = document.getElementById("qmap");
  if (!root || !RM || !I18N) return;

  const T = I18N.t;
  const tr = I18N.tr;
  const SVGNS = "http://www.w3.org/2000/svg";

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

  const pubById = Object.fromEntries(S.publications.map((p) => [p.id, p]));
  const topicColor = (k) => (S.topics[k] && S.topics[k].color) || "var(--blue)";
  const topicInk = (k) => k === "po" ? "var(--green-ink)" : k === "qcomp" ? "var(--coral-ink)" : "var(--accent-ink)";

  // Index questions, paper ordering, and paper-to-paper links.
  const paperOrder = [];
  const questionById = {};
  const questionByPaper = {};
  RM.questions.forEach((q, qi) => {
    questionById[q.id] = { ...q, row: qi };
    q.papers.forEach((pid) => {
      paperOrder.push(pid);
      questionByPaper[pid] = q;
    });
  });
  const paperIdx = Object.fromEntries(paperOrder.map((id, i) => [id, i]));
  const linksByPaper = Object.fromEntries(paperOrder.map((id) => [id, []]));
  RM.links.forEach((lk, idx) => {
    if (linksByPaper[lk.from]) linksByPaper[lk.from].push({ link: lk, idx, other: lk.to, dir: lk.kind === "extends" ? "out" : "both" });
    if (linksByPaper[lk.to]) linksByPaper[lk.to].push({ link: lk, idx, other: lk.from, dir: lk.kind === "extends" ? "in" : "both" });
  });

  // Compute grid-row spans for each topic card based on its dedicated (single-topic) questions.
  const topicRowSpan = {};
  RM.topicOrder.forEach((k) => {
    const solo = RM.questions.map((q, i) => (q.topics.length === 1 && q.topics[0] === k ? i : -1)).filter((i) => i >= 0);
    const any = RM.questions.map((q, i) => (q.topics.includes(k) ? i : -1)).filter((i) => i >= 0);
    const rows = solo.length ? solo : any;
    topicRowSpan[k] = rows.length ? [Math.min(...rows) + 1, Math.max(...rows) + 2] : [1, 2];
  });

  // ---------- state ----------
  // state: null | { type: "topic"|"question"|"paper"|"link", id }
  let pinned = null;
  let hovered = null;

  const sameState = (a, b) => !!a && !!b && a.type === b.type && a.id === b.id;

  // ---------- build header ----------
  const filterChips = new Map();
  const filterBar = h("div", { class: "qmap-filters", role: "group", "aria-label": T("qmap.filterAria") });
  const allChip = h("button", {
    class: "chip", type: "button", "aria-pressed": "true",
    onclick: () => pin(null)
  }, T("qmap.all"));
  filterChips.set("all", allChip);
  filterBar.append(allChip);

  RM.topicOrder.forEach((k) => {
    const chip = h("button", {
      class: "chip qm-topic-chip", type: "button", style: `--c:${topicColor(k)}`, "aria-pressed": "false",
      onclick: () => togglePin({ type: "topic", id: k }),
      onmouseenter: () => preview({ type: "topic", id: k }),
      onmouseleave: () => preview(null)
    }, h("span", { class: "qm-dot", "aria-hidden": "true" }), tr(S.topics[k].name));
    filterChips.set(k, chip);
    filterBar.append(chip);
  });

  const head = h("div", { class: "qmap-head" },
    h("div", { class: "qmap-central" },
      h("p", { class: "kicker" }, T("qmap.kicker")),
      h("h3", { class: "qmap-central-q" }, tr(RM.central.question)),
      h("p", { class: "qmap-central-sub" }, tr(RM.central.subtitle))),
    filterBar);

  // ---------- build board ----------
  const svg = s("svg", { class: "qmap-svg", "aria-hidden": "true" });
  const arcTip = h("div", { class: "qm-arc-tip", hidden: true, "aria-hidden": "true" });

  const colHeads = h("div", { class: "qmap-cols", "aria-hidden": "true" },
    h("span", { class: "qmc-topics" }, T("qmap.colTopics")),
    h("span", { class: "qmc-questions" }, T("qmap.colQuestions")),
    h("span", { class: "qmc-papers" }, T("qmap.colPapers")),
    h("span", { class: "qmc-links" }, T("qmap.colLinks")));

  const grid = h("div", { class: "qmap-grid" });
  const topicEls = new Map();
  const questionEls = new Map();
  const paperEls = new Map();

  // Topic cards (Col 1)
  RM.topicOrder.forEach((k) => {
    const [rStart, rEnd] = topicRowSpan[k];
    const count = S.publications.filter((p) => p.topics.includes(k) && p.map !== false).length;
    const btn = h("button", {
      type: "button",
      class: "qm-topic",
      "data-topic": k,
      style: `--c:${topicColor(k)};--c-ink:${topicInk(k)};--r-start:${rStart};--r-end:${rEnd}`,
      "aria-pressed": "false",
      onclick: (e) => { e.stopPropagation(); togglePin({ type: "topic", id: k }); },
      onmouseenter: () => preview({ type: "topic", id: k }),
      onmouseleave: () => preview(null)
    },
      h("span", { class: "qm-topic-bar", "aria-hidden": "true" }),
      h("span", { class: "qm-topic-name" }, tr(S.topics[k].name)),
      h("span", { class: "qm-topic-sub" }, tr(RM.topicSub[k])),
      h("span", { class: "qm-topic-count" }, T("map.papers", { n: count })));
    topicEls.set(k, btn);
    grid.append(btn);
  });

  // Questions (Col 3) & Papers (Col 5), row by row
  RM.questions.forEach((q, qi) => {
    const primary = q.topics[q.topics.length - 1];
    const isBridge = q.topics.length > 1;
    const qRowStyle = `--r:${qi + 1};--c:${topicColor(primary)};--c-ink:${topicInk(primary)}`;

    const qBtn = h("button", {
      type: "button",
      class: `qm-q${isBridge ? " is-bridge" : ""}`,
      "data-qid": q.id,
      style: qRowStyle,
      "aria-pressed": "false",
      onclick: (e) => { e.stopPropagation(); togglePin({ type: "question", id: q.id }); },
      onmouseenter: () => preview({ type: "question", id: q.id }),
      onmouseleave: () => preview(null)
    },
      h("span", { class: "qm-q-tags" },
        ...q.topics.map((tk) => h("span", { class: "qm-q-pill", style: `--c:${topicColor(tk)};--c-ink:${topicInk(tk)}` },
          h("span", { class: "qm-dot", "aria-hidden": "true" }),
          tr(S.topics[tk].name)))),
      h("span", { class: "qm-q-text" }, tr(q.question)));
    questionEls.set(q.id, qBtn);
    grid.append(qBtn);

    const pStack = h("div", { class: "qm-papers", style: `--r:${qi + 1}` });
    q.papers.forEach((pid) => {
      const p = pubById[pid];
      if (!p) return;
      const sum = RM.paperSummary[pid];
      const conns = linksByPaper[pid] || [];
      const mobileLinks = conns.length
        ? h("span", { class: "qm-mobile-links" },
            ...conns.map(({ link, other, dir }) => {
              const arr = dir === "out" ? "→" : dir === "in" ? "←" : "↔";
              return h("span", { class: `qm-mlink ${link.kind}` }, `${arr} ${other}`);
            }))
        : null;

      const pBtn = h("button", {
        type: "button",
        class: `qm-paper ${p.status}${p.firstAuthor ? " first" : ""}`,
        "data-id": pid,
        "aria-pressed": "false",
        "aria-label": `${pid}: ${sum ? tr(sum.question) : p.title}`,
        onclick: (e) => { e.stopPropagation(); togglePin({ type: "paper", id: pid }); },
        onmouseenter: () => preview({ type: "paper", id: pid }),
        onmouseleave: () => preview(null)
      },
        h("span", { class: `qm-badge ${p.status}${p.firstAuthor ? " first" : ""}`, "aria-hidden": "true" }, pid),
        h("span", { class: "qm-paper-body" },
          h("span", { class: "qm-paper-q" }, sum ? tr(sum.question) : tr(p.plain.hook)),
          sum ? h("span", { class: "qm-paper-a" }, tr(sum.answer)) : null,
          mobileLinks));
      paperEls.set(pid, pBtn);
      pStack.append(pBtn);
    });
    grid.append(pStack);
  });

  const board = h("div", { class: "qmap-board" }, colHeads, svg, grid, arcTip);
  board.addEventListener("click", (e) => {
    if (!e.target.closest(".qm-topic, .qm-q, .qm-paper, .qm-arc-g")) pin(null);
  });

  const inspector = h("div", { class: "qmap-inspector", "aria-live": "polite" });
  root.replaceChildren(head, board, inspector);

  // ---------- SVG curve geometry ----------
  let tqCurves = []; // { node, topic, qid }
  let qpCurves = []; // { node, qid, pid }
  let arcNodes = []; // { node, idx, from, to, kind, tipX, tipY }

  function drawCurves() {
    if (getComputedStyle(svg).display === "none") {
      svg.replaceChildren();
      tqCurves = [];
      qpCurves = [];
      arcNodes = [];
      return;
    }
    const br = board.getBoundingClientRect();
    if (br.width < 100 || br.height < 40) return;
    const W = Math.round(br.width), H = Math.round(br.height);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("width", W);
    svg.setAttribute("height", H);

    const rel = (el) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - br.left, r: r.right - br.left, t: r.top - br.top, b: r.bottom - br.top, cy: (r.top + r.bottom) / 2 - br.top, h: r.height };
    };

    const tBox = Object.fromEntries([...topicEls].map(([k, el]) => [k, rel(el)]));
    const qBox = Object.fromEntries([...questionEls].map(([id, el]) => [id, rel(el)]));
    const pBox = Object.fromEntries([...paperEls].map(([id, el]) => [id, rel(el)]));

    const gTQ = s("g", { class: "qm-tq-layer" });
    const gQP = s("g", { class: "qm-qp-layer" });
    const gArcs = s("g", { class: "qm-arc-layer" });
    tqCurves = [];
    qpCurves = [];
    arcNodes = [];

    // 1) Topic -> Question flow ribbons
    const qsByTopic = Object.fromEntries(RM.topicOrder.map((k) => [k, []]));
    RM.questions.forEach((q) => q.topics.forEach((k) => qsByTopic[k] && qsByTopic[k].push(q)));
    RM.topicOrder.forEach((k) => {
      const tb = tBox[k];
      const list = qsByTopic[k];
      if (!tb || !list.length) return;
      list.forEach((q, i) => {
        const qb = qBox[q.id];
        if (!qb) return;
        const spread = Math.min(14, (tb.h - 24) / Math.max(1, list.length));
        const y1 = tb.cy + (i - (list.length - 1) / 2) * spread;
        const tPos = q.topics.indexOf(k);
        const y2 = qb.cy + (q.topics.length > 1 ? (tPos === 0 ? -9 : 9) : 0);
        const x1 = tb.r + 1, x2 = qb.l - 1;
        const mx = (x1 + x2) / 2;
        const grp = s("g", { class: "qm-flow", style: `--c:${topicColor(k)}` },
          s("path", { d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}` }),
          s("circle", { cx: x1.toFixed(1), cy: y1.toFixed(1), r: "2.5" }),
          s("circle", { cx: x2.toFixed(1), cy: y2.toFixed(1), r: "2.5" }));
        gTQ.append(grp);
        tqCurves.push({ node: grp, topic: k, qid: q.id });
      });
    });

    // 2) Question -> Paper branches
    RM.questions.forEach((q) => {
      const qb = qBox[q.id];
      if (!qb) return;
      const col = topicColor(q.topics[q.topics.length - 1]);
      const n = q.papers.length;
      q.papers.forEach((pid, i) => {
        const pb = pBox[pid];
        if (!pb) return;
        const y1 = qb.cy + (i - (n - 1) / 2) * 7;
        const y2 = pb.cy;
        const x1 = qb.r + 1, x2 = pb.l - 1;
        const mx = (x1 + x2) / 2;
        const grp = s("g", { class: "qm-flow qm-qp", style: `--c:${col}` },
          s("path", { d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}` }),
          s("circle", { cx: x2.toFixed(1), cy: y2.toFixed(1), r: "2.3" }));
        gQP.append(grp);
        qpCurves.push({ node: grp, qid: q.id, pid });
      });
    });

    // 3) Paper <-> Paper connection arcs along the right rail
    // Sort incident arcs per paper by partner vertical position so attachments fan without crossing.
    const slotMap = {};
    paperOrder.forEach((pid) => {
      const inc = [...(linksByPaper[pid] || [])].sort((a, b) => paperIdx[a.other] - paperIdx[b.other]);
      const n = inc.length;
      const pb = pBox[pid];
      const step = pb ? Math.min(8, Math.max(4.5, (pb.h * 0.42) / Math.max(1, n - 1))) : 6;
      inc.forEach((item, i) => {
        slotMap[`${item.idx}:${pid}`] = (i - (n - 1) / 2) * step;
      });
    });

    const maxRight = Math.max(...Object.values(pBox).map((b) => b.r));
    const rail = Math.max(80, W - maxRight - 14);
    const maxSpan = Math.max(1, ...RM.links.map((l) => Math.abs((paperIdx[l.to] ?? 0) - (paperIdx[l.from] ?? 0))));

    // Draw longer arcs first so shorter inner arcs remain easy to hover on top.
    const orderedLinks = RM.links.map((lk, idx) => ({ lk, idx, span: Math.abs((paperIdx[lk.to] ?? 0) - (paperIdx[lk.from] ?? 0)) }))
      .sort((a, b) => b.span - a.span);

    orderedLinks.forEach(({ lk, idx, span }) => {
      const ba = pBox[lk.from], bb = pBox[lk.to];
      if (!ba || !bb) return;
      const yA = ba.cy + (slotMap[`${idx}:${lk.from}`] || 0);
      const yB = bb.cy + (slotMap[`${idx}:${lk.to}`] || 0);
      const xA = ba.r + 3;
      const xB = bb.r + (lk.kind === "extends" ? 9 : 3);
      const minI = Math.min(paperIdx[lk.from], paperIdx[lk.to]);
      // Scale protrusion monotonically by span; gently stagger overlapping span-2 arcs.
      const frac = span === 1 ? 0.21 : span === 2 ? (minI % 2 === 1 ? 0.45 : 0.36) : 0.22 + 0.74 * Math.pow(span / maxSpan, 0.78);
      const rx = Math.min(rail, Math.max(22, rail * frac));
      // Cubic Bézier with horizontal tangents at both ends (xControl = x + rx * 1.32 gives apex at x + rx).
      const cx = Math.max(xA, xB) + rx * 1.32;
      const d = `M${xA.toFixed(1)} ${yA.toFixed(1)} C${cx.toFixed(1)} ${yA.toFixed(1)} ${cx.toFixed(1)} ${yB.toFixed(1)} ${xB.toFixed(1)} ${yB.toFixed(1)}`;
      const arrowSym = lk.kind === "extends" ? "→" : "↔";
      const label = `${lk.from} ${arrowSym} ${lk.to}: ${tr(lk.short)}`;

      const grp = s("g", {
        class: `qm-arc-g ${lk.kind}`,
        tabindex: "0",
        role: "button",
        "data-link": String(idx),
        "aria-label": label
      });
      const hit = s("path", { class: "qm-arc-hit", d });
      const vis = s("path", { class: `qm-arc ${lk.kind}`, d });
      grp.append(hit, vis);
      grp.append(s("circle", { class: "qm-arc-dot", cx: xA.toFixed(1), cy: yA.toFixed(1), r: "2.8" }));

      if (lk.kind === "extends") {
        // Incoming tangent is horizontal left (180°), so a crisp left-pointing triangle meets the card edge cleanly.
        const tx = bb.r + 2.5, ty = yB;
        grp.append(s("polygon", {
          class: "qm-arc-head",
          points: `${tx.toFixed(1)},${ty.toFixed(1)} ${(tx + 7.5).toFixed(1)},${(ty - 4.2).toFixed(1)} ${(tx + 7.5).toFixed(1)},${(ty + 4.2).toFixed(1)}`
        }));
      } else {
        grp.append(s("circle", { class: "qm-arc-dot", cx: xB.toFixed(1), cy: yB.toFixed(1), r: "2.8" }));
      }

      const tipX = Math.max(xA, xB) + rx;
      const tipY = (yA + yB) / 2;

      const showTip = () => {
        arcTip.replaceChildren(
          h("strong", {}, `${lk.from} ${arrowSym} ${lk.to}`),
          h("span", {}, tr(lk.short)));
        arcTip.hidden = false;
        const tw = arcTip.offsetWidth || 180;
        const th = arcTip.offsetHeight || 32;
        const left = Math.max(12, Math.min(W - tw - 12, tipX - tw - 10));
        const top = Math.max(12, Math.min(H - th - 12, tipY - th / 2));
        arcTip.style.left = `${Math.round(left)}px`;
        arcTip.style.top = `${Math.round(top)}px`;
      };
      const hideTip = () => { arcTip.hidden = true; };

      grp.addEventListener("mouseenter", () => { showTip(); preview({ type: "link", id: idx }); });
      grp.addEventListener("mouseleave", () => { hideTip(); preview(null); });
      grp.addEventListener("focus", () => { showTip(); preview({ type: "link", id: idx }); });
      grp.addEventListener("blur", () => { hideTip(); preview(null); });
      grp.addEventListener("click", (e) => { e.stopPropagation(); hideTip(); togglePin({ type: "link", id: idx }); });
      grp.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hideTip(); togglePin({ type: "link", id: idx }); }
      });

      gArcs.append(grp);
      arcNodes.push({ node: grp, idx, from: lk.from, to: lk.to, kind: lk.kind, tipX, tipY });
    });

    svg.replaceChildren(gTQ, gQP, gArcs);
    applyVisualState();
  }

  // ---------- highlight & inspector ----------
  function computeActiveSets(st) {
    const topics = new Set(), questions = new Set(), papers = new Set(), neighbors = new Set(), links = new Set();
    if (!st) return null;

    if (st.type === "topic") {
      topics.add(st.id);
      RM.questions.forEach((q) => {
        if (q.topics.includes(st.id)) {
          questions.add(q.id);
          q.papers.forEach((pid) => papers.add(pid));
        }
      });
      RM.links.forEach((lk, i) => {
        if (papers.has(lk.from) || papers.has(lk.to)) {
          links.add(i);
          if (!papers.has(lk.from)) neighbors.add(lk.from);
          if (!papers.has(lk.to)) neighbors.add(lk.to);
        }
      });
    } else if (st.type === "question") {
      const q = questionById[st.id];
      if (q) {
        questions.add(q.id);
        q.topics.forEach((tk) => topics.add(tk));
        q.papers.forEach((pid) => papers.add(pid));
        RM.links.forEach((lk, i) => {
          if (papers.has(lk.from) || papers.has(lk.to)) {
            links.add(i);
            if (!papers.has(lk.from)) neighbors.add(lk.from);
            if (!papers.has(lk.to)) neighbors.add(lk.to);
          }
        });
      }
    } else if (st.type === "paper") {
      papers.add(st.id);
      const q = questionByPaper[st.id];
      if (q) {
        questions.add(q.id);
        q.topics.forEach((tk) => topics.add(tk));
      }
      (linksByPaper[st.id] || []).forEach(({ idx, other }) => {
        links.add(idx);
        neighbors.add(other);
      });
    } else if (st.type === "link") {
      const lk = RM.links[st.id];
      if (lk) {
        links.add(st.id);
        papers.add(lk.from);
        papers.add(lk.to);
        [lk.from, lk.to].forEach((pid) => {
          const q = questionByPaper[pid];
          if (q) {
            questions.add(q.id);
            q.topics.forEach((tk) => topics.add(tk));
          }
        });
      }
    }
    return { topics, questions, papers, neighbors, links };
  }

  function applyVisualState() {
    const active = hovered || pinned;
    const sets = computeActiveSets(active);
    board.classList.toggle("dimmed", !!sets);

    // Sync filter chip pressed state with pinned topic
    const pinnedTopic = pinned && pinned.type === "topic" ? pinned.id : null;
    allChip.setAttribute("aria-pressed", String(!pinned));
    RM.topicOrder.forEach((k) => {
      const chip = filterChips.get(k);
      if (chip) chip.setAttribute("aria-pressed", String(pinnedTopic === k));
    });

    topicEls.forEach((el, k) => {
      const isLit = !!sets && sets.topics.has(k);
      const isAct = !!active && active.type === "topic" && active.id === k;
      el.classList.toggle("lit", isLit);
      el.classList.toggle("active", isAct);
      el.setAttribute("aria-pressed", String(!!pinned && pinned.type === "topic" && pinned.id === k));
    });

    questionEls.forEach((el, id) => {
      const isLit = !!sets && sets.questions.has(id);
      const isAct = !!active && active.type === "question" && active.id === id;
      el.classList.toggle("lit", isLit);
      el.classList.toggle("active", isAct);
      el.setAttribute("aria-pressed", String(!!pinned && pinned.type === "question" && pinned.id === id));
    });

    paperEls.forEach((el, id) => {
      const isLit = !!sets && sets.papers.has(id);
      const isNear = !!sets && !isLit && sets.neighbors.has(id);
      const isAct = !!active && active.type === "paper" && active.id === id;
      el.classList.toggle("lit", isLit);
      el.classList.toggle("neighbor", isNear);
      el.classList.toggle("active", isAct);
      el.setAttribute("aria-pressed", String(!!pinned && pinned.type === "paper" && pinned.id === id));
    });

    tqCurves.forEach(({ node, topic, qid }) => {
      const lit = !!sets && sets.topics.has(topic) && sets.questions.has(qid);
      node.classList.toggle("lit", lit);
    });
    qpCurves.forEach(({ node, qid, pid }) => {
      const lit = !!sets && sets.questions.has(qid) && sets.papers.has(pid);
      node.classList.toggle("lit", lit);
    });
    arcNodes.forEach(({ node, idx }) => {
      const lit = !!sets && sets.links.has(idx);
      const act = !!active && active.type === "link" && active.id === idx;
      node.classList.toggle("lit", lit);
      node.classList.toggle("active", act);
    });
  }

  function renderLegendBar() {
    inspector.classList.remove("is-detail");
    inspector.replaceChildren(
      h("div", { class: "qmi-idle" },
        h("ul", { class: "legend qmi-legend", "aria-label": T("legend") },
          h("li", {}, h("span", { class: "dot dot-published" }), T("tag.published")),
          h("li", {}, h("span", { class: "dot dot-preprint" }), T("tag.preprint")),
          h("li", {}, h("span", { class: "dot dot-ring" }), T("tag.first")),
          h("li", {}, h("span", { class: "qm-leg-line extends", "aria-hidden": "true" }), T("qmap.legendExtends")),
          h("li", {}, h("span", { class: "qm-leg-line shared", "aria-hidden": "true" }), T("qmap.legendShared"))),
        h("p", { class: "qmi-hint" }, RMAPI ? RMAPI.icon(RMAPI.ICONS.cursor) : null, T("qmap.hint"))));
  }

  function renderPaperInspector(pid, isPinned) {
    const p = pubById[pid];
    if (!p) { renderLegendBar(); return; }
    const sum = RM.paperSummary[pid];
    const conns = linksByPaper[pid] || [];
    const q = questionByPaper[pid];
    inspector.classList.add("is-detail");

    inspector.replaceChildren(
      h("div", { class: "qmi-detail" },
        h("div", { class: "qmi-main" },
          h("div", { class: "qmi-toprow" },
            isPinned ? h("button", { type: "button", class: "panel-back qmi-clear", onclick: () => pin(null) }, T("qmap.clear")) : null,
            h("div", { class: "tagrow" }, RMAPI ? RMAPI.tagsFor(p) : null)),
          h("div", { class: "qmi-title-row" },
            h("span", { class: `qm-badge ${p.status}${p.firstAuthor ? " first" : ""}`, "aria-hidden": "true" }, pid),
            h("div", {},
              h("h4", {}, p.title),
              h("p", { class: "qmi-meta" }, RMAPI ? [RMAPI.authorLine(p), ` · ${tr(p.venue)} · ${RMAPI.fmtMonth(p.date)}`] : `${tr(p.venue)}`))),
          sum ? h("div", { class: "qmi-qa" },
            h("p", { class: "qmi-q" }, h("span", { class: "qmi-lbl" }, T("map.question")), tr(sum.question)),
            h("p", { class: "qmi-a" }, h("span", { class: "qmi-lbl" }, T("map.answer")), tr(sum.answer))) : null,
          h("div", { class: "links qmi-actions" },
            p.plain && RMAPI ? h("button", { type: "button", class: "link-btn accent", onclick: () => RMAPI.openStory(pid) }, RMAPI.icon(RMAPI.ICONS.book), T("story.short")) : null,
            ...(RMAPI ? RMAPI.linkButtons(p) : []),
            RMAPI ? h("button", { type: "button", class: "link-btn", onclick: () => RMAPI.selectPaper(pid, true) }, T("map.seeVenn")) : null,
            RMAPI ? h("a", { class: "link-btn", href: RMAPI.pageUrl ? RMAPI.pageUrl("/papers/", `#pub-${pid}`) : `/papers/#pub-${pid}`, onclick: (e) => { if (document.getElementById(`pub-${pid}`)) { e.preventDefault(); RMAPI.focusPub(pid); } } }, RMAPI.icon(RMAPI.ICONS.arrow), T("map.inList")) : null)),
        h("div", { class: "qmi-side" },
          h("p", { class: "qmi-side-head" },
            T("map.connects"),
            h("span", { class: "qmi-count" }, conns.length === 1 ? T("qmap.linkCountOne") : T("qmap.linksCount", { n: conns.length }))),
          h("ul", { class: "qmi-conns" }, ...conns.map(({ link, other, dir }) => {
            const otherP = pubById[other];
            const arr = dir === "out" ? "→" : dir === "in" ? "←" : "↔";
            return h("li", {}, h("button", {
              type: "button",
              onclick: () => pin({ type: "paper", id: other }),
              onmouseenter: () => preview({ type: "paper", id: other }),
              onmouseleave: () => preview(null)
            },
              h("span", { class: "qmc-head" },
                h("span", { class: `qmc-arrow ${link.kind}`, "aria-hidden": "true" }, arr),
                h("span", { class: `mini-badge ${otherP.status}${otherP.firstAuthor ? " first" : ""}`, "aria-hidden": "true" }, other),
                h("strong", {}, tr(link.short))),
              h("span", { class: "qmc-detail" }, tr(link.detail))));
          })),
          q ? h("button", {
            type: "button", class: "qmi-q-ref",
            onclick: () => pin({ type: "question", id: q.id })
          }, h("span", { class: "qmi-lbl" }, T("qmap.questionKicker")), tr(q.question)) : null)));
  }

  function renderLinkInspector(idx, isPinned) {
    const lk = RM.links[idx];
    if (!lk) { renderLegendBar(); return; }
    const pa = pubById[lk.from], pb = pubById[lk.to];
    const arrowSym = lk.kind === "extends" ? "→" : "↔";
    inspector.classList.add("is-detail");
    inspector.replaceChildren(
      h("div", { class: "qmi-link-view" },
        h("div", { class: "qmi-toprow" },
          isPinned ? h("button", { type: "button", class: "panel-back qmi-clear", onclick: () => pin(null) }, T("qmap.clear")) : null,
          h("span", { class: "kicker", style: "margin:0" }, T("qmap.linkKicker")),
          h("span", { class: `tag ${lk.kind === "extends" ? "talk" : "research"}` }, T(lk.kind === "extends" ? "qmap.linkExtends" : "qmap.linkShared"))),
        h("div", { class: "qmi-link-pair" },
          h("button", { type: "button", class: "qmi-pair-btn", onclick: () => pin({ type: "paper", id: pa.id }) },
            h("span", { class: `qm-badge ${pa.status}${pa.firstAuthor ? " first" : ""}`, "aria-hidden": "true" }, pa.id),
            h("span", {}, pa.title)),
          h("span", { class: `qmi-pair-arrow ${lk.kind}`, "aria-hidden": "true" }, arrowSym),
          h("button", { type: "button", class: "qmi-pair-btn", onclick: () => pin({ type: "paper", id: pb.id }) },
            h("span", { class: `qm-badge ${pb.status}${pb.firstAuthor ? " first" : ""}`, "aria-hidden": "true" }, pb.id),
            h("span", {}, pb.title))),
        h("p", { class: "qmi-link-detail" }, h("strong", {}, `${tr(lk.short)}. `), tr(lk.detail))));
  }

  function renderQuestionInspector(qid, isPinned) {
    const q = questionById[qid];
    if (!q) { renderLegendBar(); return; }
    inspector.classList.add("is-detail");
    inspector.replaceChildren(
      h("div", { class: "qmi-detail" },
        h("div", { class: "qmi-main" },
          h("div", { class: "qmi-toprow" },
            isPinned ? h("button", { type: "button", class: "panel-back qmi-clear", onclick: () => pin(null) }, T("qmap.clear")) : null,
            h("span", { class: "kicker", style: "margin:0" }, T("qmap.questionKicker")),
            ...q.topics.map((tk) => h("span", { class: `tag topic topic-${tk}` }, tr(S.topics[tk].name)))),
          h("h4", { class: "qmi-big-q" }, tr(q.question))),
        h("div", { class: "qmi-side" },
          h("p", { class: "qmi-side-head" }, T("qmap.answersBy")),
          h("ul", { class: "qmi-conns" }, ...q.papers.map((pid) => {
            const p = pubById[pid];
            const sum = RM.paperSummary[pid];
            return h("li", {}, h("button", {
              type: "button",
              onclick: () => pin({ type: "paper", id: pid }),
              onmouseenter: () => preview({ type: "paper", id: pid }),
              onmouseleave: () => preview(null)
            },
              h("span", { class: "qmc-head" },
                h("span", { class: `mini-badge ${p.status}${p.firstAuthor ? " first" : ""}`, "aria-hidden": "true" }, pid),
                h("strong", {}, p.title)),
              sum ? h("span", { class: "qmc-detail" }, tr(sum.answer)) : null));
          })))));
  }

  function renderTopicInspector(k, isPinned) {
    const topic = S.topics[k];
    if (!topic) { renderLegendBar(); return; }
    const qs = RM.questions.filter((q) => q.topics.includes(k));
    inspector.classList.add("is-detail");
    inspector.replaceChildren(
      h("div", { class: "qmi-detail" },
        h("div", { class: "qmi-main" },
          h("div", { class: "qmi-toprow" },
            isPinned ? h("button", { type: "button", class: "panel-back qmi-clear", onclick: () => pin(null) }, T("qmap.clear")) : null,
            h("span", { class: `tag topic topic-${k}` }, tr(topic.name))),
          h("h4", { class: "qmi-big-q" }, tr(topic.name)),
          h("p", { class: "qmi-topic-blurb" }, tr(topic.blurb)),
          h("div", { class: "links qmi-actions" },
            S.explainers && S.explainers[k] ? h("a", { class: "link-btn", href: "#explained", onclick: (e) => { e.preventDefault(); if (window.Explainer) window.Explainer.open(k); } }, RMAPI ? RMAPI.icon(RMAPI.ICONS.cursor) : null, T("map.explain")) : null,
            RMAPI && RMAPI.pageUrl ? h("a", { class: "link-btn", href: RMAPI.pageUrl("/papers/", "", { topic: k }) }, RMAPI.icon(RMAPI.ICONS.arrow), T("map.filter")) : null)),
        h("div", { class: "qmi-side" },
          h("p", { class: "qmi-side-head" }, T("qmap.colQuestions")),
          h("ul", { class: "qmi-conns" }, ...qs.map((q) =>
            h("li", {}, h("button", {
              type: "button",
              onclick: () => pin({ type: "question", id: q.id }),
              onmouseenter: () => preview({ type: "question", id: q.id }),
              onmouseleave: () => preview(null)
            },
              h("span", { class: "qmc-head" }, h("strong", {}, tr(q.question))),
              h("span", { class: "qmc-detail" }, q.papers.join(" · ")))))))));
  }

  function renderInspector() {
    // When something is pinned, keep the inspector locked to the pinned item so the visitor
    // can comfortably move their mouse down to click links without hover flicker; when nothing
    // is pinned, live-preview whatever is hovered!
    const shown = pinned || hovered;
    const isPinned = !!pinned;
    inspector.classList.toggle("is-pinned", isPinned);
    if (!shown) { renderLegendBar(); return; }
    if (shown.type === "paper") renderPaperInspector(shown.id, isPinned);
    else if (shown.type === "link") renderLinkInspector(shown.id, isPinned);
    else if (shown.type === "question") renderQuestionInspector(shown.id, isPinned);
    else if (shown.type === "topic") renderTopicInspector(shown.id, isPinned);
  }

  function preview(st) {
    hovered = st;
    applyVisualState();
    if (!pinned) renderInspector();
  }
  function pin(st) {
    pinned = st;
    if (!st) hovered = null;
    applyVisualState();
    renderInspector();
  }
  function togglePin(st) {
    pin(sameState(pinned, st) ? null : st);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pinned && !document.querySelector("dialog[open]")) pin(null);
  });

  // Initial render & layout-synced curve redraws
  renderInspector();
  requestAnimationFrame(drawCurves);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(drawCurves));
  if ("ResizeObserver" in window) {
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(drawCurves);
    });
    ro.observe(board);
  } else {
    window.addEventListener("resize", () => requestAnimationFrame(drawCurves));
  }

  window.QuestionMap = {
    selectPaper(id, scroll = false) {
      pin(id && pubById[id] ? { type: "paper", id } : null);
      if (scroll) root.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    redraw: drawCurves
  };
})();
