/*
 * Top-down branching PhD research mind map:
 *   Central Question -> Topics -> Research Questions -> Papers (at varied depths) + Connections.
 * Each node shows ONLY its own pure label (topic name, question, or paper title — never mixed).
 * Rich Q&A summaries, explanations, and links live in the interactive inspector below on hover/click.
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
  const linksByPaper = Object.fromEntries(paperOrder.map((id) => [id, []]));
  RM.links.forEach((lk, idx) => {
    if (linksByPaper[lk.from]) linksByPaper[lk.from].push({ link: lk, idx, other: lk.to, dir: lk.kind === "extends" ? "out" : "both" });
    if (linksByPaper[lk.to]) linksByPaper[lk.to].push({ link: lk, idx, other: lk.from, dir: lk.kind === "extends" ? "in" : "both" });
  });

  // Same-question `extends` children hang directly below their parent paper as deeper tree branches.
  const paperParentInQ = {};
  RM.links.forEach((lk, idx) => {
    if (lk.kind !== "extends") return;
    const qa = questionByPaper[lk.from];
    const qb = questionByPaper[lk.to];
    if (qa && qb && qa.id === qb.id && !paperParentInQ[lk.to]) {
      paperParentInQ[lk.to] = { parent: lk.from, linkIdx: idx };
    }
  });

  // Top-down branching layout blueprint (horizontal branch fractions + organic vertical stagger).
  // Exact pixel tops are resolved dynamically from measured DOM heights so cards never overlap
  // in any language (EN/CA) or viewport width.
  const TOPIC_POS = { po: 0.17, qc: 0.50, qcomp: 0.85 };
  const QUESTION_SPEC = {
    "q-scale-po":       { x: 0.086, stagger: 0 },
    "q-optimal-pulses": { x: 0.252, stagger: 26 },
    "q-manybody":       { x: 0.418, stagger: 0 },
    "q-noise":          { x: 0.584, stagger: 32 },
    "q-gates":          { x: 0.752, stagger: 6 },
    "q-magic":          { x: 0.916, stagger: 28 }
  };
  const PAPER_SPEC = {
    RSPOP:  { x: 0.098, vGap: 36, stagger: 0 },
    ComPOP: { x: 0.132, vGap: 40, stagger: 10, after: ["RSPOP"], routeRightOf: "RSPOP" },
    LRPOP:  { x: 0.098, vGap: 40, stagger: 8,  after: ["ComPOP"], routeLeftOf: "RSPOP" },
    QCPOP:  { x: 0.270, vGap: 40, stagger: 0 },
    TEMPO:  { x: 0.434, vGap: 34, stagger: 0 },
    RCS:    { x: 0.588, vGap: 42, stagger: 14 },
    LR2Q:   { x: 0.756, vGap: 40, stagger: 16 },
    MSD:    { x: 0.916, vGap: 40, stagger: 0 },
    UGS:    { x: 0.286, vGap: 52, stagger: 0 },
    RCQC:   { x: 0.452, vGap: 52, stagger: 14, after: ["TEMPO"] },
    RSE:    { x: 0.662, vGap: 44, stagger: 10, after: ["RCS"], routeRightOf: "RCS" },
    MSC:    { x: 0.916, vGap: 48, stagger: 0 }
  };

  // ---------- state ----------
  // state: null | { type: "topic"|"question"|"paper"|"link", id }
  let pinned = null;
  let hovered = null;
  const sameState = (a, b) => !!a && !!b && a.type === b.type && a.id === b.id;

  // ---------- build header (compact filter bar only; central question lives as the root node!) ----------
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
    h("p", { class: "kicker qmap-head-kicker" }, T("qmap.kicker")),
    filterBar);

  // ---------- build mind-map board ----------
  const svg = s("svg", { class: "qmap-svg", "aria-hidden": "true" });
  const arcTip = h("div", { class: "qm-arc-tip", hidden: true, "aria-hidden": "true" });
  const stage = h("div", { class: "qmap-stage" });

  // 1) Central root node (pure central question only)
  const rootBtn = h("button", {
    type: "button",
    class: "qm-root",
    onclick: (e) => { e.stopPropagation(); pin(null); }
  }, tr(RM.central.question));
  stage.append(rootBtn);

  // 2) Topic nodes (pure topic name only)
  const topicEls = new Map();
  RM.topicOrder.forEach((k) => {
    const btn = h("button", {
      type: "button",
      class: "qm-topic",
      "data-topic": k,
      style: `--c:${topicColor(k)};--c-ink:${topicInk(k)}`,
      "aria-pressed": "false",
      onclick: (e) => { e.stopPropagation(); togglePin({ type: "topic", id: k }); },
      onmouseenter: () => preview({ type: "topic", id: k }),
      onmouseleave: () => preview(null)
    },
      h("span", { class: "qm-dot", "aria-hidden": "true" }),
      h("span", { class: "qm-topic-name" }, tr(S.topics[k].name)));
    topicEls.set(k, btn);
    stage.append(btn);
  });

  // 3) Question nodes (pure question text only) + 4) Paper nodes (pure paper title + compact code badge only)
  const questionEls = new Map();
  const paperEls = new Map();
  const mobileGroups = []; // structured wrapper order for compact narrow screens

  RM.questions.forEach((q) => {
    const firstTopic = q.topics[0];
    const lastTopic = q.topics[q.topics.length - 1];
    const isBridge = q.topics.length > 1;

    const qBtn = h("button", {
      type: "button",
      class: `qm-q${isBridge ? " is-bridge" : ""}`,
      "data-qid": q.id,
      style: `--c:${topicColor(lastTopic)};--c1:${topicColor(firstTopic)};--c2:${topicColor(lastTopic)}`,
      "aria-pressed": "false",
      onclick: (e) => { e.stopPropagation(); togglePin({ type: "question", id: q.id }); },
      onmouseenter: () => preview({ type: "question", id: q.id }),
      onmouseleave: () => preview(null)
    }, tr(q.question));
    questionEls.set(q.id, qBtn);
    stage.append(qBtn);

    const pEls = [];
    q.papers.forEach((pid) => {
      const p = pubById[pid];
      if (!p) return;
      const conns = linksByPaper[pid] || [];
      const isChild = !!paperParentInQ[pid];
      const mobileLinks = conns.length
        ? h("span", { class: "qm-mobile-links" },
            ...conns.map(({ link, other, dir }) => {
              const arr = dir === "out" ? "→" : dir === "in" ? "←" : "↔";
              return h("span", { class: `qm-mlink ${link.kind}` }, `${arr} ${other}`);
            }))
        : null;

      const pBtn = h("button", {
        type: "button",
        class: `qm-paper ${p.status}${p.firstAuthor ? " first" : ""}${isChild ? " is-child" : ""}`,
        "data-id": pid,
        "aria-pressed": "false",
        "aria-label": `${pid}: ${p.title}`,
        onclick: (e) => { e.stopPropagation(); togglePin({ type: "paper", id: pid }); },
        onmouseenter: () => preview({ type: "paper", id: pid }),
        onmouseleave: () => preview(null)
      },
        h("span", { class: `qm-badge ${p.status}${p.firstAuthor ? " first" : ""}`, "aria-hidden": "true" }, pid),
        h("span", { class: "qm-paper-title" }, p.title),
        mobileLinks);
      paperEls.set(pid, pBtn);
      stage.append(pBtn);
      pEls.push(pBtn);
    });
    mobileGroups.push({ q, qBtn, pEls });
  });

  const board = h("div", { class: "qmap-board" }, svg, stage, arcTip);
  board.addEventListener("click", (e) => {
    if (!e.target.closest(".qm-root, .qm-topic, .qm-q, .qm-paper, .qm-arc-g")) pin(null);
  });

  const inspector = h("div", { class: "qmap-inspector", "aria-live": "polite" });
  root.replaceChildren(head, board, inspector);

  // ---------- dynamic top-down layout & SVG edge routing ----------
  let rtCurves = [];  // { node, topic }
  let tqCurves = [];  // { node, topic, qid }
  let qpCurves = [];  // { node, qid, pid }
  let arcNodes = [];  // { node, idx, from, to, kind }

  function clearInlineLayout() {
    stage.style.height = "";
    [rootBtn, ...topicEls.values(), ...questionEls.values(), ...paperEls.values()].forEach((el) => {
      el.style.left = "";
      el.style.top = "";
      el.style.width = "";
    });
  }

  function layoutAndDraw() {
    const isMobile = board.clientWidth < 860;
    board.classList.toggle("is-stacked", isMobile);

    if (isMobile) {
      clearInlineLayout();
      svg.replaceChildren();
      rtCurves = [];
      tqCurves = [];
      qpCurves = [];
      arcNodes = [];
      applyVisualState();
      return;
    }

    const W = stage.clientWidth;
    if (W < 200) return;

    const padX = 10;
    const cardW = Math.max(130, Math.min(162, Math.floor((W - padX * 2 - 5 * 14) / 6)));
    const qW = cardW;

    // Set fixed widths first so offsetHeight measurements reflect true wrapped line heights.
    rootBtn.style.width = `${Math.min(460, Math.round(W * 0.56))}px`;
    topicEls.forEach((el) => { el.style.width = ""; });
    questionEls.forEach((el) => { el.style.width = `${qW}px`; });
    paperEls.forEach((el) => { el.style.width = `${cardW}px`; });

    const boxes = {};
    const placed = [];

    function placeNode(key, el, xFrac, minY, customW) {
      const w = customW || el.offsetWidth;
      const hVal = el.offsetHeight;
      const rawCx = Math.round(xFrac * W);
      const l = Math.max(padX, Math.min(W - padX - w, Math.round(rawCx - w / 2)));
      const r = l + w;
      let t = Math.round(minY);

      // Guaranteed zero-overlap nudge against any previously placed node sharing horizontal space.
      let changed = true;
      let guard = 0;
      while (changed && guard++ < 12) {
        changed = false;
        for (const ob of placed) {
          if (l < ob.r + 8 && r > ob.l - 8 && t < ob.b + 14 && t + hVal > ob.t - 14) {
            t = Math.round(ob.b + 18);
            changed = true;
          }
        }
      }

      el.style.left = `${l}px`;
      el.style.top = `${t}px`;
      const box = { l, r, t, b: t + hVal, w, h: hVal, cx: l + w / 2, cy: t + hVal / 2 };
      boxes[key] = box;
      placed.push(box);
      return box;
    }

    // Tier 0: Root central question
    const rootBox = placeNode("central", rootBtn, 0.5, 10, rootBtn.offsetWidth);

    // Tier 1: Topics
    const topicY = rootBox.b + 42;
    RM.topicOrder.forEach((k) => {
      placeNode(`t:${k}`, topicEls.get(k), TOPIC_POS[k] ?? 0.5, topicY);
    });

    // Tier 2: Questions (ordered left-to-right, with gentle height stagger)
    const maxTopicB = Math.max(...RM.topicOrder.map((k) => boxes[`t:${k}`].b));
    RM.questions.forEach((q) => {
      const spec = QUESTION_SPEC[q.id] || { x: 0.5, stagger: 0 };
      placeNode(`q:${q.id}`, questionEls.get(q.id), spec.x, maxTopicB + 46 + spec.stagger, qW);
    });

    // Tier 3 & Tier 4: Papers in topological order (parents before children / `after` before dependents)
    const paperKeys = Object.keys(PAPER_SPEC).filter((id) => paperEls.has(id));
    paperOrder.forEach((id) => { if (!paperKeys.includes(id) && paperEls.has(id)) paperKeys.push(id); });

    paperKeys.forEach((pid) => {
      const el = paperEls.get(pid);
      const spec = PAPER_SPEC[pid] || { x: 0.5, vGap: 42, stagger: 0 };
      const q = questionByPaper[pid];
      const extParent = paperParentInQ[pid] && paperParentInQ[pid].parent;

      let minY = 0;
      if (extParent && boxes[`p:${extParent}`]) {
        minY = Math.max(minY, boxes[`p:${extParent}`].b + (spec.vGap || 48) + (spec.stagger || 0));
      } else if (q && boxes[`q:${q.id}`]) {
        minY = Math.max(minY, boxes[`q:${q.id}`].b + (spec.vGap || 40) + (spec.stagger || 0));
      }
      (spec.after || []).forEach((otherId) => {
        if (boxes[`p:${otherId}`]) {
          minY = Math.max(minY, boxes[`p:${otherId}`].b + 42 + (spec.stagger || 0));
        }
      });

      placeNode(`p:${pid}`, el, spec.x, minY, cardW);
    });

    const maxBottom = Math.max(...placed.map((b) => b.b));
    const totalH = Math.round(maxBottom + 78); // extra bottom corridor for clean long-range shared arcs
    stage.style.height = `${totalH}px`;

    // Sync SVG viewport with board coordinates
    const br = board.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    const ox = sr.left - br.left;
    const oy = sr.top - br.top;
    const BW = Math.round(br.width);
    const BH = Math.round(br.height);
    svg.setAttribute("viewBox", `0 0 ${BW} ${BH}`);
    svg.setAttribute("width", BW);
    svg.setAttribute("height", BH);

    // Helper: convert stage-local box to board-SVG coordinates
    const B = (key) => {
      const b = boxes[key];
      return b ? { l: b.l + ox, r: b.r + ox, t: b.t + oy, b: b.b + oy, w: b.w, h: b.h, cx: b.cx + ox, cy: b.cy + oy } : null;
    };

    const gRT = s("g", { class: "qm-rt-layer" });
    const gTQ = s("g", { class: "qm-tq-layer" });
    const gQP = s("g", { class: "qm-qp-layer" });
    const gArcs = s("g", { class: "qm-arc-layer" });
    rtCurves = [];
    tqCurves = [];
    qpCurves = [];
    arcNodes = [];

    const rb = B("central");

    // 1) Root -> Topic curves
    RM.topicOrder.forEach((k, i) => {
      const tb = B(`t:${k}`);
      if (!rb || !tb) return;
      const x1 = rb.cx + (i - 1) * 34;
      const y1 = rb.b + 1;
      const x2 = tb.cx;
      const y2 = tb.t - 1;
      const my = (y1 + y2) / 2;
      const grp = s("g", { class: "qm-flow qm-rt", style: `--c:${topicColor(k)}` },
        s("path", { d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}` }),
        s("circle", { cx: x2.toFixed(1), cy: y2.toFixed(1), r: "2.5" }));
      gRT.append(grp);
      rtCurves.push({ node: grp, topic: k });
    });

    // 2) Topic -> Question curves (sorted left-to-right per topic so exits never cross)
    const qsByTopic = Object.fromEntries(RM.topicOrder.map((k) => [k, []]));
    RM.questions.forEach((q) => q.topics.forEach((k) => qsByTopic[k] && qsByTopic[k].push(q)));
    RM.topicOrder.forEach((k) => {
      const tb = B(`t:${k}`);
      const list = qsByTopic[k].slice().sort((a, b) => (B(`q:${a.id}`).cx - B(`q:${b.id}`).cx));
      if (!tb || !list.length) return;
      list.forEach((q, i) => {
        const qb = B(`q:${q.id}`);
        if (!qb) return;
        const spread = Math.min(24, (tb.w - 36) / Math.max(1, list.length - 1));
        const x1 = tb.cx + (i - (list.length - 1) / 2) * (list.length > 1 ? spread : 0);
        const y1 = tb.b + 1;
        const tPos = q.topics.indexOf(k);
        const x2 = qb.cx + (q.topics.length > 1 ? (tPos === 0 ? -18 : 18) : 0);
        const y2 = qb.t - 1;
        const my = y1 + (y2 - y1) * 0.52;
        const grp = s("g", { class: "qm-flow", style: `--c:${topicColor(k)}` },
          s("path", { d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}` }),
          s("circle", { cx: x2.toFixed(1), cy: y2.toFixed(1), r: "2.4" }));
        gTQ.append(grp);
        tqCurves.push({ node: grp, topic: k, qid: q.id });
      });
    });

    // 3) Question -> Paper branches (skip papers whose tree parent is another paper in the same question)
    RM.questions.forEach((q) => {
      const qb = B(`q:${q.id}`);
      if (!qb) return;
      const col = topicColor(q.topics[q.topics.length - 1]);
      const directPapers = q.papers.filter((pid) => !paperParentInQ[pid]);
      directPapers.forEach((pid) => {
        const pb = B(`p:${pid}`);
        if (!pb) return;
        const spec = PAPER_SPEC[pid] || {};
        let d, tx, ty;

        if (spec.routeRightOf && B(`p:${spec.routeRightOf}`)) {
          // Sweep cleanly around the right gutter of the upper sibling card down into the deeper sibling!
          const sib = B(`p:${spec.routeRightOf}`);
          const x1 = qb.r - 16;
          const y1 = qb.b + 1;
          const gutterX = sib.r + 13;
          tx = Math.min(pb.r - 16, gutterX);
          ty = pb.t - 1;
          d = `M${x1.toFixed(1)} ${y1.toFixed(1)} C${gutterX.toFixed(1)} ${(y1 + 26).toFixed(1)} ${gutterX.toFixed(1)} ${(ty - 28).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
        } else if (spec.routeLeftOf && B(`p:${spec.routeLeftOf}`)) {
          // Sweep cleanly down the open left margin past upper sibling cards into the bottom sibling's left side.
          const sib = B(`p:${spec.routeLeftOf}`);
          const x1 = qb.l + 14;
          const y1 = qb.b + 1;
          const gutterX = Math.max(ox + 9, sib.l - 12);
          tx = pb.l - 1;
          ty = pb.t + Math.min(28, pb.h * 0.36);
          d = `M${x1.toFixed(1)} ${y1.toFixed(1)} C${gutterX.toFixed(1)} ${(y1 + 22).toFixed(1)} ${gutterX.toFixed(1)} ${(y1 + 48).toFixed(1)} ${gutterX.toFixed(1)} ${(ty - 28).toFixed(1)} Q${gutterX.toFixed(1)} ${ty.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
        } else {
          const x1 = qb.cx + (directPapers.length > 1 ? -14 : 0);
          const y1 = qb.b + 1;
          tx = pb.cx;
          ty = pb.t - 1;
          const my = (y1 + ty) / 2;
          d = `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${tx.toFixed(1)} ${my.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
        }

        const grp = s("g", { class: "qm-flow qm-qp", style: `--c:${col}` },
          s("path", { d }),
          s("circle", { cx: tx.toFixed(1), cy: ty.toFixed(1), r: "2.3" }));
        gQP.append(grp);
        qpCurves.push({ node: grp, qid: q.id, pid });
      });
    });

    // 4) Paper <-> Paper connections (4 directed `extends` arrows + dashed `shared` links)
    const bottomBase = maxBottom + oy;
    function arrowHead(tx, ty, angleRad) {
      const len = 7.5, half = 4.2;
      const bx = tx - Math.cos(angleRad) * len;
      const by = ty - Math.sin(angleRad) * len;
      const px = -Math.sin(angleRad) * half;
      const py = Math.cos(angleRad) * half;
      return `${tx.toFixed(1)},${ty.toFixed(1)} ${(bx + px).toFixed(1)},${(by + py).toFixed(1)} ${(bx - px).toFixed(1)},${(by - py).toFixed(1)}`;
    }

    function routeLink(lk) {
      const a = B(`p:${lk.from}`);
      const b = B(`p:${lk.to}`);
      if (!a || !b) return null;
      const pair = `${lk.from}->${lk.to}`;

      // Directed `extends` branches
      if (pair === "QCPOP->UGS") {
        const x1 = a.cx - 8, y1 = a.b + 1, x2 = b.cx - 10, y2 = b.t - 3;
        const my = (y1 + y2) / 2;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, angle: Math.PI / 2, tipX: (x1 + x2) / 2, tipY: my, long: false
        };
      }
      if (pair === "QCPOP->RCQC") {
        const ugsBox = B("p:UGS");
        const x1 = a.r - 16, y1 = a.b + 1, x2 = b.l + 28, y2 = b.t - 3;
        const clearX = ugsBox ? Math.max(x1 + 24, ugsBox.r + 18) : x1 + 28;
        const my = y1 + (y2 - y1) * 0.52;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${clearX.toFixed(1)} ${(y1 + 28).toFixed(1)} ${x2.toFixed(1)} ${(my - 12).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, angle: Math.PI / 2, tipX: (clearX + x2) / 2, tipY: my - 4, long: false
        };
      }
      if (pair === "MSD->MSC") {
        const x1 = a.cx, y1 = a.b + 1, x2 = b.cx, y2 = b.t - 3;
        const my = (y1 + y2) / 2;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, angle: Math.PI / 2, tipX: x1, tipY: my, long: false
        };
      }
      if (pair === "ComPOP->QCPOP") {
        const x1 = a.r + 1, y1 = a.t + 18, x2 = b.l + 18, y2 = b.b + 3;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${(x1 + 26).toFixed(1)} ${y1.toFixed(1)} ${x2.toFixed(1)} ${(y2 + 24).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, angle: -Math.PI / 2, tipX: (x1 + x2) / 2 + 6, tipY: (y1 + y2) / 2 + 6, long: false
        };
      }

      // Local adjacent `shared` links
      if (pair === "RSPOP->ComPOP") {
        const x1 = a.cx + 8, y1 = a.b + 1, x2 = b.l + 30, y2 = b.t - 1;
        const my = (y1 + y2) / 2;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, tipX: (x1 + x2) / 2, tipY: my, long: false
        };
      }
      if (pair === "LRPOP->ComPOP") {
        const x1 = a.cx + 10, y1 = a.t - 1, x2 = b.l + 34, y2 = b.b + 1;
        const my = (y1 + y2) / 2;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, tipX: (x1 + x2) / 2, tipY: my, long: false
        };
      }
      if (pair === "RSPOP->LRPOP") {
        // Drops straight down the open inner-left corridor between RSPOP/LRPOP and ComPOP
        const comBox = B("p:ComPOP");
        const laneX = comBox ? Math.max(a.l + 14, Math.min(a.l + 22, comBox.l - 14)) : a.l + 18;
        const x1 = laneX, y1 = a.b + 1, x2 = laneX, y2 = b.t - 1;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, tipX: laneX, tipY: (y1 + y2) / 2, long: false
        };
      }
      if (pair === "UGS->TEMPO") {
        const x1 = a.r - 22, y1 = a.t - 1, x2 = b.l + 28, y2 = b.b + 1;
        const my = (y1 + y2) / 2;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, tipX: (x1 + x2) / 2, tipY: my, long: false
        };
      }
      if (pair === "RCQC->RCS") {
        const x1 = a.r - 18, y1 = a.t - 1, x2 = b.l + 26, y2 = b.b + 1;
        const my = (y1 + y2) / 2;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, tipX: (x1 + x2) / 2, tipY: my, long: false
        };
      }
      if (pair === "RCS->RSE") {
        const x1 = a.cx + 12, y1 = a.b + 1, x2 = b.cx - 18, y2 = b.t - 1;
        const my = (y1 + y2) / 2;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, tipX: (x1 + x2) / 2, tipY: my, long: false
        };
      }
      if (pair === "RSE->LR2Q") {
        const x1 = a.r - 18, y1 = a.t - 1, x2 = b.l + 30, y2 = b.b + 1;
        const my = (y1 + y2) / 2;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, tipX: (x1 + x2) / 2, tipY: my, long: false
        };
      }

      // Cross-branch `shared` links routed cleanly through open corridors (zero text crossings!)
      if (pair === "ComPOP->TEMPO") {
        // Glides through the open horizontal corridor between QCPOP (above) and UGS (below)
        const qcBox = B("p:QCPOP");
        const ugsBox = B("p:UGS");
        const corrY = (qcBox && ugsBox) ? qcBox.b + (ugsBox.t - qcBox.b) * 0.44 : (a.t + b.b) / 2;
        const x1 = a.r + 1, y1 = Math.max(a.t + 10, Math.min(a.b - 12, corrY));
        const x2 = b.cx - 12, y2 = b.b + 1;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${(x1 + 110).toFixed(1)} ${corrY.toFixed(1)} ${x2.toFixed(1)} ${(corrY + 4).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, tipX: (x1 + x2) / 2, tipY: corrY, long: true
        };
      }
      if (pair === "UGS->LR2Q") {
        // Sweeps cleanly underneath the leaf row and up the open airspace below LR2Q
        const railY = bottomBase + 22;
        const x1 = a.cx + 12, y1 = a.b + 1;
        const x2 = b.cx + 10, y2 = b.b + 1;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x1.toFixed(1)} ${(railY - 14).toFixed(1)} Q${x1.toFixed(1)} ${railY.toFixed(1)} ${(x1 + 18).toFixed(1)} ${railY.toFixed(1)} L${(x2 - 18).toFixed(1)} ${railY.toFixed(1)} Q${x2.toFixed(1)} ${railY.toFixed(1)} ${x2.toFixed(1)} ${(railY - 18).toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, tipX: (x1 + x2) / 2, tipY: railY, long: true
        };
      }
      if (pair === "LRPOP->LR2Q") {
        // Drops straight from LRPOP (bottom of column 1) along the outer bottom rail and up into LR2Q
        const railY = bottomBase + 46;
        const x1 = a.cx - 10, y1 = a.b + 1;
        const x2 = b.r - 20, y2 = b.b + 1;
        return {
          d: `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x1.toFixed(1)} ${(railY - 16).toFixed(1)} Q${x1.toFixed(1)} ${railY.toFixed(1)} ${(x1 + 20).toFixed(1)} ${railY.toFixed(1)} L${(x2 - 20).toFixed(1)} ${railY.toFixed(1)} Q${x2.toFixed(1)} ${railY.toFixed(1)} ${x2.toFixed(1)} ${(railY - 20).toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`,
          sx: x1, sy: y1, ex: x2, ey: y2, tipX: (x1 + x2) / 2, tipY: railY, long: true
        };
      }

      // Generic fallback for any future link added to data.js
      const x1 = a.cx, y1 = a.b + 1, x2 = b.cx, y2 = b.b + 1;
      const railY = bottomBase + 58;
      return {
        d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${railY.toFixed(1)} ${x2.toFixed(1)} ${railY.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        sx: x1, sy: y1, ex: x2, ey: y2, tipX: (x1 + x2) / 2, tipY: railY, long: true
      };
    }

    // Draw long cross-branch arcs first so short local links & extends arrows stay easy to hover on top.
    const routed = RM.links.map((lk, idx) => ({ lk, idx, geom: routeLink(lk) })).filter((x) => x.geom);
    routed.sort((a, b) => Number(b.geom.long) - Number(a.geom.long));

    routed.forEach(({ lk, idx, geom }) => {
      const arrowSym = lk.kind === "extends" ? "→" : "↔";
      const label = `${lk.from} ${arrowSym} ${lk.to}: ${tr(lk.short)}`;
      const grp = s("g", {
        class: `qm-arc-g ${lk.kind}${geom.long ? " is-long" : ""}`,
        tabindex: "0",
        role: "button",
        "data-link": String(idx),
        "aria-label": label
      });
      grp.append(
        s("path", { class: "qm-arc-hit", d: geom.d }),
        s("path", { class: `qm-arc ${lk.kind}`, d: geom.d }),
        s("circle", { class: "qm-arc-dot", cx: geom.sx.toFixed(1), cy: geom.sy.toFixed(1), r: "2.6" })
      );

      if (lk.kind === "extends") {
        grp.append(s("polygon", {
          class: "qm-arc-head",
          points: arrowHead(geom.ex, geom.ey, geom.angle ?? Math.PI / 2)
        }));
      } else {
        grp.append(s("circle", { class: "qm-arc-dot", cx: geom.ex.toFixed(1), cy: geom.ey.toFixed(1), r: "2.6" }));
      }

      const showTip = () => {
        arcTip.replaceChildren(
          h("strong", {}, `${lk.from} ${arrowSym} ${lk.to}`),
          h("span", {}, tr(lk.short)));
        arcTip.hidden = false;
        const tw = arcTip.offsetWidth || 180;
        const th = arcTip.offsetHeight || 32;
        const left = Math.max(12, Math.min(BW - tw - 12, geom.tipX - tw / 2));
        const top = Math.max(12, Math.min(BH - th - 12, geom.tipY - th - 10));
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
      arcNodes.push({ node: grp, idx, from: lk.from, to: lk.to, kind: lk.kind });
    });

    svg.replaceChildren(gRT, gTQ, gQP, gArcs);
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
      // If this paper hangs below a same-question parent paper, keep its direct tree chain lit too.
      const extP = paperParentInQ[st.id];
      if (extP) {
        neighbors.add(extP.parent);
        links.add(extP.linkIdx);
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

    const pinnedTopic = pinned && pinned.type === "topic" ? pinned.id : null;
    allChip.setAttribute("aria-pressed", String(!pinned));
    RM.topicOrder.forEach((k) => {
      const chip = filterChips.get(k);
      if (chip) chip.setAttribute("aria-pressed", String(pinnedTopic === k));
    });

    rootBtn.classList.toggle("lit", !!sets);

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

    rtCurves.forEach(({ node, topic }) => {
      node.classList.toggle("lit", !!sets && sets.topics.has(topic));
    });
    tqCurves.forEach(({ node, topic, qid }) => {
      node.classList.toggle("lit", !!sets && sets.topics.has(topic) && sets.questions.has(qid));
    });
    qpCurves.forEach(({ node, qid, pid }) => {
      const lit = !!sets && sets.questions.has(qid) && (sets.papers.has(pid) || sets.neighbors.has(pid));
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
          h("li", {}, h("span", { class: "dot dot-published" }), T("legend.published")),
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

  // Initial render & layout-synced redraws
  renderInspector();
  requestAnimationFrame(layoutAndDraw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(layoutAndDraw));
  if ("ResizeObserver" in window) {
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(layoutAndDraw);
    });
    ro.observe(board);
  } else {
    window.addEventListener("resize", () => requestAnimationFrame(layoutAndDraw));
  }

  window.QuestionMap = {
    selectPaper(id, scroll = false) {
      pin(id && pubById[id] ? { type: "paper", id } : null);
      if (scroll) root.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    redraw: layoutAndDraw
  };
})();
