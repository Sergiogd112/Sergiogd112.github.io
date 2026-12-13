// Interval plot of the thesis trend estimates (% per decade, 95% Newey–West intervals).
// Only the owner's published results are drawn; no third-party density data.
// trendPlot(el, {ink, mute, accent, line, bg, font}) renders a responsive SVG into el and redraws on resize.
// Each row's text (label with its estimate, span, interval) is packed into as many lines as the width needs, using
// widths measured with the page font, and sits above its bar lane. Gridlines run only through the lanes; the zero
// line runs the full height as a dashed reference, and text over it carries a background halo. The MSIS range is
// drawn to true scale as an open bracket (end ticks joined at the bottom).
window.trendPlot = (el, o) => {
  const T = window.PROFILE.thesis.trends, esc = window.esc;
  const c = Object.assign({ ink: "#fff", mute: "#aaa", accent: "#f55", line: "#444", bg: "#000", font: "sans-serif" }, o || {});
  const font = String(c.font).replace(/"/g, "'");
  // Colours go through CSS custom properties (--tp-ink, --tp-mute, --tp-accent, --tp-line, --tp-bg) with the passed
  // values as fallbacks, so a page can restyle the chart, for example for print, without redrawing it.
  const V = (k) => `var(--tp-${k}, ${c[k]})`;
  const lo = -9, hi = 0.5;
  const halo = `paint-order="stroke" stroke="${V("bg")}" stroke-width="5" stroke-linejoin="round"`;
  const fmt = (v) => (v < 0 ? "−" : "") + Math.abs(v).toFixed(1);
  const ctx = document.createElement("canvas").getContext("2d");
  const draw = () => {
    const W = el.clientWidth; if (!W) return;
    const fs = W < 300 ? 12 : 13, lh = fs + 5;
    // Measure with the spacing the browser will apply, so user text-spacing overrides (WCAG 1.4.12) cannot clip labels.
    const cs = getComputedStyle(el), px = (v) => (parseFloat(v) || 0);
    const ls = px(cs.letterSpacing), ws = px(cs.wordSpacing);
    const tw = (s, bold) => { ctx.font = `${bold ? 600 : 400} ${fs}px ${font}`;
      return ctx.measureText(s).width + ls * [...s].length + ws * (s.split(" ").length - 1); };
    const x0 = 8, x1 = W - 14, X = (v) => x0 + (x1 - x0) * (v - lo) / (hi - lo);
    // Text rows stay left of the full-height zero line, so no number is crossed by it.
    const room = Math.max(120, X(0) - x0 - 10);
    // Pack text segments into lines; bold segments are joined by a space, the rest by " · ".
    const pack = (segs) => {
      const lines = [[segs[0]]]; let w = tw(segs[0].t, segs[0].b);
      segs.slice(1).forEach((g) => {
        const add = tw((g.b ? " " : " · ") + g.t, g.b);
        if (w + add <= room) { lines[lines.length - 1].push(g); w += add; }
        else { lines.push([g]); w = tw(g.t, g.b); }
      });
      return lines;
    };
    const text = (segs, y) => `<text x="${x0}" y="${y}" ${halo}>${segs.map((g, i) =>
      `<tspan fill="${V(g.b ? "ink" : "mute")}"${g.b ? ' font-weight="600"' : ""}>${i ? (g.b ? " " : " · ") : ""}${esc(g.t)}</tspan>`).join("")}</text>`;
    let s = "", y = 4;
    const lanes = [];
    T.forEach((t) => {
      const segs = t.range
        ? [{ t: t.label, b: 1 }, { t: t.span }]
        : [{ t: `${t.label}:`, b: 1 }, { t: `${fmt(t.est)}% per decade`, b: 1 }, { t: t.span }, { t: `95% CI ${fmt(t.lo)} to ${fmt(t.hi)}` }];
      pack(segs).forEach((ln, i) => { s += text(ln, y + fs + i * lh); });
      y += fs + (pack(segs).length - 1) * lh + 8;
      const yb = y + 12; // bar centre
      lanes.push([yb - 12, yb + 12]);
      if (t.range) {
        const a = X(t.lo), b = X(t.hi);
        s += `<path d="M${a} ${yb - 8}V${yb + 4}H${b}V${yb - 8}" stroke="${V("ink")}" stroke-width="2" stroke-linejoin="miter" fill="none"/>`;
        y += 27;
        // Note on its own row(s), right-aligned under the bracket when it fits there.
        const one = t.note.join("; "), end = Math.min(W - 4, b + 6);
        // Word-wrap any note that is wider than the space left of the bracket, so no line crosses the zero line.
        const wrap = (ln) => ln.replace(/ per decade/g, " per\u00a0decade").split(" ").reduce((o, wd) => {
          const cur = o[o.length - 1], nx = cur ? cur + " " + wd : wd;
          if (!cur || tw(nx) <= end - x0) o[o.length - 1] = nx; else o.push(wd);
          return o;
        }, [""]);
        const lines = tw(one) <= end - x0 ? [one] : t.note.flatMap(wrap);
        lines.forEach((ln) => {
          s += `<text x="${end}" y="${y + fs}" text-anchor="end" fill="${V("mute")}" ${halo}>${esc(ln)}</text>`;
          y += lh;
        });
        y += 2;
      } else {
        s += `<line x1="${X(t.lo)}" x2="${X(t.hi)}" y1="${yb}" y2="${yb}" stroke="${V("accent")}" stroke-width="3" stroke-linecap="round"/>`;
        s += `<circle cx="${X(t.est)}" cy="${yb}" r="6" fill="${V("accent")}"/>`;
        y += 24;
      }
      y += 10;
    });
    let g = "";
    for (const v of [-8, -6, -4, -2]) {
      for (const [a, b] of lanes) g += `<line x1="${X(v)}" x2="${X(v)}" y1="${a}" y2="${b}" stroke="${V("line")}"/>`;
    }
    g += `<line x1="${X(0)}" x2="${X(0)}" y1="4" y2="${y - 6}" stroke="${V("mute")}" stroke-dasharray="4 3"/>`;
    for (const v of [-8, -6, -4, -2, 0]) g += `<text x="${X(v)}" y="${y + fs}" text-anchor="middle" fill="${V("mute")}">${v ? "−" + Math.abs(v) : "0"}</text>`;
    y += fs + 8;
    // "no change" sits under the zero tick: on the axis title's first row if both fit, else on its own row.
    const nc = "no change", ncEnd = Math.min(W - 2, X(0) + tw("0") / 2);
    const full = "Density change, % per decade, near 400 km";
    const ax = tw(full) <= W - x0 - 4 ? [full] : ["Density change, % per decade,", "near 400 km"];
    if (tw(ax[0]) + 16 + tw(nc) > ncEnd - x0) { y += lh; g += `<text x="${ncEnd}" y="${y}" text-anchor="end" fill="${V("mute")}">${nc}</text>`; }
    else g += `<text x="${ncEnd}" y="${y + lh}" text-anchor="end" fill="${V("mute")}">${nc}</text>`;
    ax.forEach((t) => { y += lh; g += `<text x="${x0}" y="${y}" fill="${V("mute")}">${esc(t)}</text>`; });
    const H = y + 6;
    const desc = T.map((t) => t.range
      ? `${t.label}, ${t.span}: point estimates ${fmt(t.lo)} to ${fmt(t.hi)}% per decade; their 95% intervals include zero`
      : `${t.label}, ${t.span}: ${fmt(t.est)}% per decade, 95% interval ${fmt(t.lo)} to ${fmt(t.hi)}`).join("; ");
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Thesis trend estimates for density near 400 km. ${esc(desc)}." style="display:block;font:${fs}px ${esc(font)}"><g aria-hidden="true">${g}${s}</g></svg>`;
  };
  new ResizeObserver(draw).observe(el); draw();
  // Redraw if the reader's own styles change the text spacing after load.
  const spc = () => { const cs = getComputedStyle(el); return cs.letterSpacing + "|" + cs.wordSpacing; };
  let sp = spc();
  setInterval(() => { if (document.hidden) return; const k = spc(); if (k !== sp) { sp = k; draw(); } }, 1000);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
};
