// Line icons (24×24, stroke-based) and SVG illustrations, rendered inline.

const P = {
  // services
  ai: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 10h4v4h-4z"/><path d="M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  software: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  transformation: '<path d="M4 7h11M4 7l3-3M4 7l3 3"/><path d="M20 17H9m11 0-3-3m3 3-3 3"/><circle cx="18" cy="7" r="2"/><circle cx="6" cy="17" r="2"/>',
  cloud: '<path d="M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.4 9.1 4.5 4.5 0 0 0 7 18z"/><path d="M12 12v4M10 14h4"/>',
  // industries
  government: '<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  banking: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',
  insurance: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
  energy: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
  transport: '<path d="M3 15h18l-2 4H5z"/><path d="M6 15V9h8l3 6M9 9V6h3"/><path d="M2 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/>',
  education: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
  retail: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  enterprise: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/>',
  // why
  tailored: '<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16z"/><path d="m14 7 3 3"/>',
  innovation: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.2h5c0-.8.3-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
  scalable: '<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 13 9 5 9-5"/>',
  business: '<path d="M3 20h18"/><path d="M6 16v-4M11 16V8M16 16v-6"/><path d="m5 8 5-4 4 3 5-4"/>',
  support: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2-5 2"/>',
  global: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  // ui
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  phone: '<path d="M5 4h3.5l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2 4.5 1.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.5v.01M12 16v-5.5M12 13c0-1.7 1-2.7 2.4-2.7 1.4 0 2.1 1 2.1 2.7V16"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
};

export function icon(name, cls = 'i') {
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[name] || ''}</svg>`;
}

export const WHY_ICONS = ['tailored', 'innovation', 'scalable', 'business', 'support', 'global'];

export const whatsappIcon = '<svg class="i-fill" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>';

// ---------------------------------------------------------------- Hero visual
// Exploded isometric stack (echoing the logo's layered symbol): Data → Intelligence → Applications.
export function heroVisual(labels, ariaLabel) {
  const S = 200;               // side of each layer in plane units
  const cx = 250;              // horizontal centre
  const tops = [40, 190, 340]; // top corner y of each layer (top → bottom)
  const T = 10;                // layer thickness
  const k = 0.866;
  const iso = (top) => `matrix(${k} 0.5 ${-k} 0.5 ${cx} ${top})`;
  const pt = (u, v, top) => [cx + k * (u - v), top + 0.5 * (u + v)];
  const f = (n) => Math.round(n * 10) / 10;

  const slab = (top, id) => {
    const L = [cx - k * S, top + S / 2], B = [cx, top + S], R = [cx + k * S, top + S / 2];
    return `<polygon class="hv-side-l" points="${f(L[0])},${f(L[1])} ${f(B[0])},${f(B[1])} ${f(B[0])},${f(B[1] + T)} ${f(L[0])},${f(L[1] + T)}"/>` +
      `<polygon class="hv-side-r" points="${f(B[0])},${f(B[1])} ${f(R[0])},${f(R[1])} ${f(R[0])},${f(R[1] + T)} ${f(B[0])},${f(B[1] + T)}"/>` +
      `<g transform="${iso(top)}"><rect class="hv-face hv-face-${id}" width="${S}" height="${S}"/></g>`;
  };

  // Bottom layer: data grid of dots
  let dots = '';
  for (let u = 20; u < S; u += 22) for (let v = 20; v < S; v += 22) {
    const on = (u * 7 + v * 3) % 5 === 0;
    dots += `<circle cx="${u}" cy="${v}" r="${on ? 3.2 : 1.8}" class="${on ? 'hv-dot-on' : 'hv-dot'}"/>`;
  }
  // Middle layer: neural graph
  const nodes = [[40, 50], [100, 30], [160, 60], [50, 120], [110, 100], [165, 140], [70, 170], [130, 165]];
  const edges = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 4], [3, 4], [4, 5], [3, 6], [4, 7], [5, 7], [6, 7], [2, 5]];
  const graph = edges.map(([a, b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" class="hv-edge" vector-effect="non-scaling-stroke"/>`).join('') +
    nodes.map(([u, v], i) => `<circle cx="${u}" cy="${v}" r="${i === 4 ? 9 : 5.5}" class="${i === 4 ? 'hv-node-main' : 'hv-node'}" vector-effect="non-scaling-stroke"/>`).join('');
  // Top layer: application tiles
  const tiles = [[24, 24, 70, 44], [106, 24, 70, 44], [24, 84, 152, 36], [24, 136, 44, 40], [80, 136, 44, 40], [136, 136, 40, 40]];
  const apps = tiles.map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="${i === 0 ? 'hv-tile-on' : 'hv-tile'}" vector-effect="non-scaling-stroke"/>`).join('');

  // Vertical connectors (with travelling pulses) from a lower layer to the one above.
  const conn = (lowTop, highTop, pts) => pts.map(([u, v], i) => {
    const [x, y1] = pt(u, v, lowTop); const y2 = pt(u, v, highTop)[1];
    return `<line class="hv-link" x1="${f(x)}" y1="${f(y1)}" x2="${f(x)}" y2="${f(y2)}"/><line class="hv-pulse hv-pulse-${i}" x1="${f(x)}" y1="${f(y1)}" x2="${f(x)}" y2="${f(y2)}"/>`;
  }).join('');

  const label = (top, text, n) => {
    const [x, y] = pt(S, S / 2, top); // right-front edge midpoint
    const lx = 470;
    return `<line class="hv-leader" x1="${f(x + 6)}" y1="${f(y)}" x2="${lx - 8}" y2="${f(y)}"/><circle class="hv-leader-dot" cx="${f(x + 6)}" cy="${f(y)}" r="2.5"/>` +
      `<text class="hv-num" x="${lx}" y="${f(y - 8)}">0${n}</text><text class="hv-label" x="${lx}" y="${f(y + 12)}">${text}</text>`;
  };

  return `<svg class="hero-visual" viewBox="0 0 640 600" role="img" aria-label="${ariaLabel}">
<defs>
<linearGradient id="hvTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1A2A48"/><stop offset="1" stop-color="#111C30"/></linearGradient>
<linearGradient id="hvMid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16274A"/><stop offset="1" stop-color="#0F1A2E"/></linearGradient>
<radialGradient id="hvGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#2563EB" stop-opacity=".35"/><stop offset="1" stop-color="#2563EB" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cx="250" cy="330" rx="300" ry="230" fill="url(#hvGlow)"/>
${slab(tops[2], 'data')}
<g transform="${iso(tops[2])}">${dots}</g>
${conn(tops[2], tops[1], [[60, 150], [150, 60], [150, 160]])}
${slab(tops[1], 'mid')}
<g transform="${iso(tops[1])}">${graph}</g>
${conn(tops[1], tops[0], [[50, 120], [110, 100], [165, 140]].map(([u, v], i) => [u, v + (i === 1 ? 0 : 0)]))}
${slab(tops[0], 'top')}
<g transform="${iso(tops[0])}">${apps}</g>
${label(tops[0], labels[0], 3)}${label(tops[1], labels[1], 2)}${label(tops[2], labels[2], 1)}
</svg>`;
}

// ---------------------------------------------------------------- Project thumbnails
// Abstract, clearly illustrative visuals (not screenshots).
export function projectVisual(type) {
  const W = 400, H = 200;
  const g = '<path class="pv-grid" d="M0 50H400M0 100H400M0 150H400"/>';
  const v = {
    forecast: `${g}<path class="pv-band" d="M240 92 C280 78 320 110 360 86 S400 60 400 66 L400 128 C370 130 330 150 290 136 S260 118 240 112Z"/>
      <path class="pv-line" d="M0 140 C30 128 50 150 80 132 S130 92 160 108 S210 140 240 102"/>
      <path class="pv-line pv-dash" d="M240 102 C280 96 320 128 360 108 S390 90 400 94"/>
      <path class="pv-mark" d="M240 24V184"/><circle class="pv-pt" cx="240" cy="102" r="5"/>`,
    citation: `<rect class="pv-card" x="40" y="34" width="190" height="132" rx="10"/>
      <path class="pv-text" d="M62 64h120M62 84h146M62 104h96M62 124h132M62 144h80"/>
      <rect class="pv-hl" x="58" y="96" width="104" height="16" rx="3"/>
      <rect class="pv-card pv-card-alt" x="250" y="62" width="120" height="76" rx="10"/>
      <path class="pv-quote" d="M272 88h4v8h-6v-4zM284 88h4v8h-6v-4z"/><path class="pv-text" d="M296 92h52M272 112h76"/>
      <path class="pv-link" d="M162 104 C200 104 220 100 250 100"/>`,
    ticket: `<path class="pv-card" d="M70 50h260a10 10 0 0 1 10 10v24a16 16 0 0 0 0 32v24a10 10 0 0 1-10 10H70a10 10 0 0 1-10-10v-24a16 16 0 0 0 0-32V60a10 10 0 0 1 10-10z"/>
      <path class="pv-mark" d="M260 54v92"/><path class="pv-text" d="M88 82h120M88 102h80M88 122h100"/>
      <g class="pv-qr"><rect x="280" y="78" width="10" height="10"/><rect x="296" y="78" width="10" height="10"/><rect x="280" y="94" width="10" height="10"/><rect x="304" y="100" width="6" height="6"/><rect x="290" y="112" width="16" height="6"/></g>`,
    route: `<path class="pv-line" d="M40 150 C100 150 110 70 170 70 S250 130 300 110 S350 60 370 50"/>
      <circle class="pv-pt" cx="40" cy="150" r="6"/><circle class="pv-pt pv-pt-alt" cx="170" cy="70" r="5"/><circle class="pv-pt pv-pt-alt" cx="300" cy="110" r="5"/><circle class="pv-pt" cx="370" cy="50" r="6"/>
      <rect class="pv-chip" x="196" y="140" width="120" height="30" rx="15"/><path class="pv-text" d="M214 155h84"/>`,
    network: `${g}<path class="pv-line" d="M0 120 L40 112 L80 124 L120 100 L160 108 L200 92 L240 104 L280 70 L320 86"/>
      <path class="pv-line pv-dash" d="M320 86 L360 52 L400 40"/>
      <rect class="pv-alert" x="340" y="30" width="44" height="22" rx="6"/>
      <circle class="pv-node" cx="80" cy="168" r="6"/><circle class="pv-node" cx="150" cy="168" r="6"/><circle class="pv-node pv-node-alt" cx="220" cy="168" r="6"/><circle class="pv-node" cx="290" cy="168" r="6"/>
      <path class="pv-mark" d="M86 168h58M156 168h58M226 168h58"/>`,
    shield: `<path class="pv-card" d="M200 26 140 50v44c0 36 26 66 60 76 34-10 60-40 60-76V50z"/>
      <path class="pv-check" d="m176 100 16 16 32-34"/>
      <path class="pv-text" d="M30 70h70M30 90h50M30 110h80M300 70h70M320 90h50M290 110h80"/>`,
    score: `<rect class="pv-bar" x="60" y="120" width="34" height="50" rx="4"/><rect class="pv-bar" x="112" y="96" width="34" height="74" rx="4"/>
      <rect class="pv-bar pv-bar-on" x="164" y="54" width="34" height="116" rx="4"/><rect class="pv-bar" x="216" y="84" width="34" height="86" rx="4"/>
      <rect class="pv-bar" x="268" y="130" width="34" height="40" rx="4"/>
      <rect class="pv-chip" x="150" y="20" width="62" height="24" rx="12"/><path class="pv-text" d="M164 32h34"/>`,
    tutor: `<rect class="pv-card" x="50" y="36" width="300" height="128" rx="12"/>
      <path class="pv-formula" d="M80 84h40M100 72v24M140 84h28M186 76l20 16M206 76l-20 16"/>
      <path class="pv-text" d="M80 124h150M80 140h100"/>
      <circle class="pv-pt" cx="310" cy="72" r="14"/><path class="pv-check pv-check-sm" d="m303 72 5 5 9-10"/>`,
  }[type] || '';
  return `<svg class="pv" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">${v}</svg>`;
}
