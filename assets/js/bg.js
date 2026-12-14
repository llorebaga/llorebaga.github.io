/*
 * Interactive Bloch spin-wave background shared across every page.
 * Renders a staggered optical-tweezer array of miniature Bloch spheres (matching
 * the site's navbar mark) that stays serene in |0> at rest and responds to cursor
 * motion and clicks with real 2D coupled spin-wave propagation, 3D Larmor
 * precession, and transient nearest-neighbor entanglement bonds.
 */
(function () {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canvas = document.createElement("canvas");
  canvas.className = "qubit-bg";
  canvas.id = "qubit-bg";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let W = 0, H = 0, dpr = 1;
  let running = true;
  let lastT = performance.now();
  let clock = 0;
  let idleTime = 4.2; // fire a gentle ambient control wave shortly after arrival

  const ptr = { x: -9999, y: -9999, px: -9999, py: -9999, speed: 0, active: false };
  const pulses = []; // expanding click / ambient wavefronts { x, y, r, maxR, amp, speed }

  // Theme-synced color palette read live from CSS tokens.
  const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");
  let dark = false;
  let PAL = {};
  let nodes = [];
  let accBuf = new Float32Array(0);
  function hexToRgb(str) {
    const m = str.trim().match(/^#([0-9a-f]{6})$/i);
    if (!m) return [79, 134, 198];
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const rgbStr = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;
  function mixRgb(a, b, t) {
    const u = Math.max(0, Math.min(1, t));
    return [
      Math.round(a[0] + (b[0] - a[0]) * u),
      Math.round(a[1] + (b[1] - a[1]) * u),
      Math.round(a[2] + (b[2] - a[2]) * u)
    ];
  }
  function readPalette() {
    const root = document.documentElement;
    const cs = getComputedStyle(root);
    dark = root.dataset.theme === "dark" || root.classList.contains("is-dark") || (root.dataset.theme !== "light" && darkMedia.matches);
    PAL = {
      ink: hexToRgb(cs.getPropertyValue("--ink") || (dark ? "#e7ecef" : "#1f2f3a")),
      blue: hexToRgb(cs.getPropertyValue("--blue") || (dark ? "#6f9fd8" : "#4f86c6")),
      green: hexToRgb(cs.getPropertyValue("--green") || "#95be63"),
      yellow: hexToRgb(cs.getPropertyValue("--yellow") || "#e0b847"),
      coral: hexToRgb(cs.getPropertyValue("--coral") || (dark ? "#e07f66" : "#d0694f"))
    };
    if (reduceMotion && nodes.length) draw();
  }
  readPalette();

  // Re-sync colors immediately when dark mode toggles or OS preference changes.
  const mo = new MutationObserver(readPalette);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
  if (darkMedia.addEventListener) darkMedia.addEventListener("change", readPalette);

  function stateColor(e, phi) {
    const phaseMix = 0.5 + 0.5 * Math.sin(phi);
    const mid = mixRgb(PAL.blue, PAL.green, phaseMix * 0.42);
    if (e < 0.50) return mixRgb(PAL.blue, mid, e / 0.50);
    if (e < 0.85) return mixRgb(mid, PAL.yellow, (e - 0.50) / 0.35);
    return mixRgb(PAL.yellow, PAL.coral, Math.min(1, (e - 0.85) / 0.35));
  }

  function buildLattice() {
    const mobile = W < 640;
    nodes = [];
    // Staggered hexagonal optical-tweezer lattice: generous editorial spacing, zero grid lines.
    const sx = mobile ? 74 : 84;
    const sy = sx * 0.866;
    const cols = Math.ceil(W / sx) + 2;
    const rows = Math.ceil(H / sy) + 2;
    const ox = (W - (cols - 1) * sx) * 0.5;
    const oy = (H - (rows - 1) * sy) * 0.5;
    const grid = [];

    for (let r = 0; r < rows; r++) {
      grid[r] = [];
      for (let c = 0; c < cols; c++) {
        const x = ox + c * sx + (r & 1 ? sx * 0.5 : 0);
        const y = oy + r * sy;
        grid[r][c] = nodes.length;
        nodes.push({
          x, y,
          e: 0, v: 0,
          phi: (c * 0.7 + r * 1.1) % (Math.PI * 2),
          seed: (c * 13.7 + r * 29.3) % (Math.PI * 2),
          nbrs: []
        });
      }
    }

    // Precompute 6 hexagonal nearest neighbors for fast O(N) coupled wave propagation.
    const maxD = sx * 1.12;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const a = grid[r][c], na = nodes[a];
        for (let dr = -1; dr <= 1; dr++) {
          const rr = r + dr;
          if (rr < 0 || rr >= rows) continue;
          for (let dc = -1; dc <= 1; dc++) {
            const cc = c + dc;
            if (cc < 0 || cc >= cols || (dr === 0 && dc === 0)) continue;
            const b = grid[rr][cc], nb = nodes[b];
            if (Math.hypot(na.x - nb.x, na.y - nb.y) <= maxD) na.nbrs.push(b);
          }
        }
      }
    }

    accBuf = new Float32Array(nodes.length);

    if (reduceMotion) {
      // Serene static architectural composition for reduced motion.
      nodes.forEach((n) => {
        const u = Math.sin((n.x / Math.max(1, W)) * 3.2 + (n.y / Math.max(1, H)) * 2.1);
        n.e = Math.max(0, u * 0.45);
        n.phi = n.x * 0.015 + n.y * 0.012;
      });
      draw();
    }
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    buildLattice();
  }

  function spawnWave(x, y, amp = 0.92, maxR = 460) {
    if (pulses.length > 6) pulses.shift();
    pulses.push({ x, y, r: 10, maxR, amp, speed: 255 });
  }

  function stepPhysics(dt) {
    clock += dt;
    idleTime += dt;

    // Gentle spontaneous ambient control wave if untouched for a few seconds.
    if (idleTime > 6.5 && pulses.length === 0) {
      idleTime = 0;
      const edgeX = Math.random() < 0.5 ? W * (0.12 + Math.random() * 0.2) : W * (0.68 + Math.random() * 0.2);
      const edgeY = H * (0.18 + Math.random() * 0.64);
      spawnWave(edgeX, edgeY, 0.58, Math.min(W, H) * 0.65);
    }

    // Smooth pointer velocity for organic Rabi drive.
    const vx = ptr.active ? (ptr.x - ptr.px) / Math.max(dt, 0.008) : 0;
    const vy = ptr.active ? (ptr.y - ptr.py) / Math.max(dt, 0.008) : 0;
    const rawSpeed = Math.min(1800, Math.hypot(vx, vy));
    ptr.speed += (rawSpeed - ptr.speed) * Math.min(1, dt * 10);
    ptr.px = ptr.x;
    ptr.py = ptr.y;

    for (let i = pulses.length - 1; i >= 0; i--) {
      pulses[i].r += pulses[i].speed * dt;
      if (pulses[i].r > pulses[i].maxR) pulses.splice(i, 1);
    }

    // Two sub-steps keep coupled 2D spin-wave dynamics smooth and unconditionally stable.
    const sub = 2, h = dt / sub;
    const couple = 27, restore = 5.3, damp = 2.75;
    const driveR = 136, driveR2 = driveR * driveR;
    const moveBoost = Math.min(1.5, ptr.speed / 360);

    for (let s = 0; s < sub; s++) {
      const len = nodes.length;
      const nextA = accBuf.length === len ? accBuf : (accBuf = new Float32Array(len));

      for (let i = 0; i < len; i++) {
        const n = nodes[i];
        let acc = -restore * n.e - damp * n.v;

        // Nearest-neighbor spin-wave coupling
        const nb = n.nbrs;
        if (nb.length) {
          let sum = 0;
          for (let j = 0; j < nb.length; j++) sum += nodes[nb[j]].e;
          acc += couple * (sum / nb.length - n.e);
        }

        // Cursor localized Rabi drive
        if (ptr.active) {
          const dx = n.x - ptr.x, dy = n.y - ptr.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < driveR2) {
            const w = Math.exp(-d2 / (driveR2 * 0.28));
            const target = Math.min(1.08, (0.38 + 0.74 * moveBoost) * w);
            acc += (target - n.e) * (10 + 18 * moveBoost) * w;
          }
        }

        // Expanding circular wavefront pulses (from clicks or ambient breezes)
        for (let p = 0; p < pulses.length; p++) {
          const pl = pulses[p];
          const band = Math.abs(Math.hypot(n.x - pl.x, n.y - pl.y) - pl.r);
          if (band < 68) {
            const env = Math.exp(-(band * band) / 1100) * (1 - pl.r / pl.maxR);
            acc += pl.amp * 25 * env;
          }
        }

        nextA[i] = acc;
      }

      for (let i = 0; i < len; i++) {
        const n = nodes[i];
        n.v += nextA[i] * h;
        n.e += n.v * h;
        if (n.e < 0) { n.e = 0; if (n.v < 0) n.v *= -0.15; }
        if (n.e > 1.25) { n.e = 1.25; if (n.v > 0) n.v *= 0.4; }
        n.phi += (0.55 + n.e * 2.95) * h;
      }
    }
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = "round";

    const mobile = W < 640;
    const baseR = mobile ? 9.5 : 11.2;
    const baseAlpha = dark ? 0.11 : 0.085;

    // 1) Transient entanglement bonds between simultaneously excited nearest neighbors
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (a.e < 0.085) continue;
      for (let j = 0; j < a.nbrs.length; j++) {
        const bi = a.nbrs[j];
        if (bi <= i) continue;
        const b = nodes[bi];
        if (b.e < 0.085) continue;
        const pair = Math.min(1, Math.sqrt(a.e * b.e));
        const alpha = pair * (dark ? 0.36 : 0.32);
        const col = stateColor((a.e + b.e) * 0.5, (a.phi + b.phi) * 0.5);
        ctx.strokeStyle = rgbStr(col, alpha);
        ctx.lineWidth = 0.85 + pair * 1.15;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    // 2) Miniature Bloch spheres
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const e = Math.min(1.15, n.e);
      const breathe = 0.015 * Math.sin(clock * 0.9 + n.seed);
      const ex = Math.max(0, e + breathe);
      const r = baseR + Math.min(1, e) * 2.4;
      const col = stateColor(e, n.phi);

      // Soft excited bloom
      if (e > 0.13) {
        const glowR = r * (2.15 + e * 0.9);
        const g = ctx.createRadialGradient(n.x, n.y, r * 0.2, n.x, n.y, glowR);
        g.addColorStop(0, rgbStr(col, Math.min(0.24, (e - 0.13) * (dark ? 0.26 : 0.20))));
        g.addColorStop(1, rgbStr(col, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer Bloch circle
      const shellCol = mixRgb(PAL.ink, col, Math.min(1, e * 1.4));
      const shellAlpha = baseAlpha + Math.min(1, e) * (dark ? 0.40 : 0.36);
      ctx.strokeStyle = rgbStr(shellCol, shellAlpha);
      ctx.lineWidth = 0.85 + Math.min(1, e) * 0.6;
      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle tilted equator ellipse appears as the qubit leaves |0>
      if (e > 0.06) {
        ctx.strokeStyle = rgbStr(col, Math.min(0.32, e * (dark ? 0.32 : 0.28)));
        ctx.lineWidth = 0.78;
        ctx.beginPath();
        ctx.ellipse(n.x, n.y, r, r * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 3D Bloch vector projection: theta = 0 (north |0>) -> pi (south |1>)
      const theta = Math.min(Math.PI, ex * Math.PI * 0.96);
      const vx = Math.sin(theta) * Math.cos(n.phi);
      const vy = Math.sin(theta) * Math.sin(n.phi);
      const vz = Math.cos(theta);
      const px = n.x + r * 0.88 * vx;
      const py = n.y - r * 0.88 * (vz * 0.92 - vy * 0.32);

      // State arrow shaft
      const vecAlpha = (dark ? 0.15 : 0.12) + Math.min(1, e) * (dark ? 0.64 : 0.58);
      ctx.strokeStyle = rgbStr(mixRgb(PAL.ink, col, Math.min(1, e * 1.15)), vecAlpha);
      ctx.lineWidth = 0.95 + Math.min(1, e) * 0.72;
      ctx.beginPath();
      ctx.moveTo(n.x, n.y);
      ctx.lineTo(px, py);
      ctx.stroke();

      // State tip dot
      const tipR = 1.55 + Math.min(1, e) * 1.85;
      const tipCol = e > 0.075 ? col : PAL.ink;
      const tipAlpha = (dark ? 0.18 : 0.14) + Math.min(1, e) * (dark ? 0.76 : 0.74);
      ctx.fillStyle = rgbStr(tipCol, tipAlpha);
      ctx.beginPath();
      ctx.arc(px, py, tipR, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.033, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    stepPhysics(dt);
    draw();
    requestAnimationFrame(frame);
  }

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    ptr.x = e.clientX;
    ptr.y = e.clientY;
    if (!ptr.active) { ptr.px = ptr.x; ptr.py = ptr.y; }
    ptr.active = true;
    idleTime = 0;
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", () => { ptr.active = false; }, { passive: true });
  window.addEventListener("blur", () => { ptr.active = false; });

  window.addEventListener("pointerdown", (e) => {
    if (reduceMotion) return;
    idleTime = 0;
    spawnWave(e.clientX, e.clientY, 0.96, Math.min(W, H) * 0.6);
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (reduceMotion) return;
    if (document.hidden) { running = false; }
    else if (!running) { running = true; lastT = performance.now(); requestAnimationFrame(frame); }
  });

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 120);
  });

  resize();
  if (!reduceMotion) {
    lastT = performance.now();
    requestAnimationFrame(frame);
  }

  window.QubitBg = {
    pulse(x = W * 0.5, y = H * 0.45) { spawnWave(x, y, 0.96, Math.min(W, H) * 0.6); }
  };
})();
