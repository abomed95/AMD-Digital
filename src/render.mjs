// Templates: layout, reusable components and page renderers.
import {
  SITE_URL, LANGS, DEFAULT_LANG, ROUTES, SERVICE_KEYS, CONTACT, PROJECTS, CONCEPTS,
  FEATURED_PROJECTS, INDUSTRY_KEYS, TECH, ARTICLE_KEYS, ARTICLE_SLUGS, ARTICLE_DATE,
} from './data.mjs';
import { icon, whatsappIcon, heroVisual, projectVisual, WHY_ICONS } from './icons.mjs';
import en from './content/en.mjs';
import fr from './content/fr.mjs';

export const CONTENT = { en, fr };
const YEAR = new Date().getFullYear();

// ---------------------------------------------------------------- helpers
export const url = (key, lang) => ROUTES[key][lang];
export const articleUrl = (akey, lang) => `${ROUTES.insights[lang]}${ARTICLE_SLUGS[akey][lang]}/`;
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');
const term = (t, s) => (t.termMap && t.termMap[s]) || s;
const fmtDate = (iso, lang) => new Date(iso + 'T12:00:00Z').toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const projectByKey = (k) => PROJECTS.find((p) => p.key === k);
const btnArrow = icon('arrow', 'i i-arrow');

function btn(href, label, variant = 'primary', extra = '') {
  return `<a class="btn btn-${variant}${extra ? ' ' + extra : ''}" href="${href}">${label}${variant === 'primary' || variant === 'light' ? btnArrow : ''}</a>`;
}
function textLink(href, label, cls = '') {
  return `<a class="text-link${cls ? ' ' + cls : ''}" href="${href}">${label}${icon('arrow', 'i i-arrow')}</a>`;
}
function secHead({ eyebrow, h2, lead, center = false, id }) {
  return `<div class="sec-head${center ? ' sec-head-center' : ''}" data-reveal>
  ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
  <h2${id ? ` id="${id}"` : ''}>${h2}</h2>
  ${lead ? `<p class="lead">${lead}</p>` : ''}
</div>`;
}

// ---------------------------------------------------------------- structured data
function orgSchema(t) {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'AMD Digital',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/brand/icon-512.png`,
    description: t.meta.defaultDesc,
    email: CONTACT.primaryEmail,
    telephone: CONTACT.primaryTel,
    address: { '@type': 'PostalAddress', streetAddress: 'Quartier 6', addressLocality: 'Djibouti', addressCountry: 'DJ' },
    areaServed: ['Djibouti', 'East Africa', 'Africa', 'Worldwide'],
    knowsAbout: ['Artificial intelligence', 'AI agents', 'Machine learning', 'Retrieval-augmented generation', 'Software development', 'SaaS development', 'Digital transformation', 'Cloud architecture', 'Technology consulting'],
    founder: CONTACT.people.map((p) => ({ '@type': 'Person', name: p.name })),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: CONTACT.primaryEmail, telephone: CONTACT.primaryTel, availableLanguage: ['English', 'French', 'Arabic', 'Somali'] }],
  };
}
function breadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: strip(it.name), item: SITE_URL + it.href })),
  };
}

// ---------------------------------------------------------------- layout
function header(t, lang, page) {
  const n = t.nav;
  const cur = (k) => (page.navKey === k ? ' aria-current="page"' : '');
  const servicesSub = SERVICE_KEYS.map((k) => {
    const s = t.services[k];
    return `<li><a href="${url(k, lang)}"${page.key === k ? ' aria-current="page"' : ''}>${icon(k, 'i sub-icon')}<span><strong>${s.title}</strong><small>${s.short}</small></span></a></li>`;
  }).join('');
  const items = [
    ['home', n.home], ['about', n.about], ['services', n.services], ['industries', n.industries],
    ['projects', n.projects], ['insights', n.insights], ['contact', n.contact],
  ];
  const desktop = items.map(([k, label]) => {
    if (k !== 'services') return `<li><a class="nav-link" href="${url(k, lang)}"${cur(k)}>${label}</a></li>`;
    return `<li class="has-sub" data-sub>
      <a class="nav-link" href="${url('services', lang)}"${cur('services')}>${label}</a>
      <button class="sub-toggle" type="button" aria-expanded="false" aria-controls="subnav-services" aria-label="${attr(n.services)}">${icon('chevron', 'i')}</button>
      <div class="subnav" id="subnav-services">
        <ul class="subnav-list">${servicesSub}</ul>
        <a class="subnav-all" href="${url('services', lang)}">${t.ui.servicesOverview}${icon('arrow', 'i i-arrow')}</a>
      </div>
    </li>`;
  }).join('');
  const mobile = items.map(([k, label]) => {
    const link = `<a class="m-link" href="${url(k, lang)}"${cur(k)}>${label}</a>`;
    if (k !== 'services') return `<li>${link}</li>`;
    return `<li>${link}<ul class="m-sub">${SERVICE_KEYS.map((s) => `<li><a href="${url(s, lang)}"${page.key === s ? ' aria-current="page"' : ''}>${t.services[s].title}</a></li>`).join('')}</ul></li>`;
  }).join('');

  return `<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="logo" href="${url('home', lang)}" aria-label="AMD Digital — ${attr(n.home)}"><img src="/assets/brand/logo-horizontal-blanc.svg" alt="AMD Digital" width="133" height="29"></a>
    <nav class="primary-nav" aria-label="${attr(t.ui.mainNav)}"><ul class="nav-list">${desktop}</ul></nav>
    <div class="header-actions">
      ${langSwitch(t, lang, page)}
      <a class="btn btn-primary btn-sm header-cta" href="${url('contact', lang)}">${t.ui.consult}</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" data-open-label="${attr(t.ui.openMenu)}" data-close-label="${attr(t.ui.closeMenu)}" aria-label="${attr(t.ui.openMenu)}">
        <span class="menu-bars" aria-hidden="true"><span></span><span></span></span>
      </button>
    </div>
  </div>
  <div class="mobile-menu" id="mobile-menu" data-mobile-menu>
    <nav class="container" aria-label="${attr(t.ui.mainNav)}">
      <ul class="m-list">${mobile}</ul>
      <div class="m-foot">
        ${langSwitch(t, lang, page)}
        <a class="btn btn-primary btn-block" href="${url('contact', lang)}">${t.ui.consult}${btnArrow}</a>
      </div>
    </nav>
  </div>
</header>`;
}

function langSwitch(t, lang, page) {
  return `<div class="lang-switch" role="group" aria-label="${attr(t.ui.langSwitch)}">${LANGS.map((l) => {
    const href = page.alt[l];
    const label = l.toUpperCase();
    const name = CONTENT[l].langName;
    return l === lang
      ? `<span class="lang-current" aria-current="true" title="${name}">${label}</span>`
      : `<a href="${href}" hreflang="${l}" lang="${l}" title="${name}" data-lang-link="${l}"><span class="sr-only">${name} </span><span aria-hidden="true">${label}</span></a>`;
  }).join('')}</div>`;
}

function footer(t, lang, page) {
  const f = t.footer;
  const p0 = CONTACT.people[0];
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="logo" href="${url('home', lang)}"><img src="/assets/brand/logo-horizontal-blanc.svg" alt="AMD Digital" width="133" height="29" loading="lazy"></a>
        <p>${f.about}</p>
        <a class="btn btn-ghost btn-sm" href="${url('contact', lang)}">${t.ui.consult}</a>
      </div>
      <div><h2 class="footer-title">${f.services}</h2><ul>${SERVICE_KEYS.map((k) => `<li><a href="${url(k, lang)}">${t.services[k].title}</a></li>`).join('')}</ul></div>
      <div><h2 class="footer-title">${f.industries}</h2><ul>${INDUSTRY_KEYS.map((k) => `<li><a href="${url('industries', lang)}#${k}">${t.industries[k].title}</a></li>`).join('')}</ul></div>
      <div><h2 class="footer-title">${f.company}</h2><ul>
        <li><a href="${url('about', lang)}">${t.nav.about}</a></li>
        <li><a href="${url('projects', lang)}">${t.nav.projects}</a></li>
        <li><a href="${url('insights', lang)}">${t.nav.insights}</a></li>
        <li><a href="${url('contact', lang)}">${t.nav.contact}</a></li>
      </ul></div>
      <div><h2 class="footer-title">${f.contact}</h2><ul class="footer-contact">
        <li>${icon('mail', 'i')}<a href="mailto:${p0.email}">${p0.email}</a></li>
        <li>${icon('phone', 'i')}<a href="tel:${p0.tel}">${p0.phone}</a></li>
        <li>${icon('pin', 'i')}<span>${CONTACT.address}</span></li>
        <li>${whatsappIcon}<a href="${CONTACT.whatsapp}" target="_blank" rel="noopener">${t.ui.whatsapp}</a></li>
        <li>${icon('linkedin', 'i')}<a href="${p0.linkedin}" target="_blank" rel="noopener">${f.founderLinkedIn}</a></li>
      </ul></div>
    </div>
    <div class="footer-bar">
      <p>© ${YEAR} AMD Digital. ${f.rights} · ${f.registered}</p>
      <ul class="footer-legal">
        <li><a href="${url('privacy', lang)}">${t.privacy.h1}</a></li>
        <li><a href="${url('terms', lang)}">${t.terms.h1}</a></li>
      </ul>
      ${langSwitch(t, lang, page)}
    </div>
  </div>
</footer>`;
}

export function layout(page) {
  const { lang, title, desc, path, body, schema = [], noindex = false, ogType = 'website' } = page;
  const t = CONTENT[lang];
  const canonical = SITE_URL + path;
  const alternates = page.key === 'notfound' ? '' : LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL + page.alt[l]}">`).join('\n') +
    `\n<link rel="alternate" hreflang="x-default" href="${SITE_URL + page.alt[DEFAULT_LANG]}">`;
  const otherLang = LANGS.find((l) => l !== lang);
  const graph = { '@context': 'https://schema.org', '@graph': [orgSchema(t), { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'AMD Digital', inLanguage: ['en', 'fr'], publisher: { '@id': `${SITE_URL}/#organization` } }, ...schema] };

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${attr(title)}</title>
<meta name="description" content="${attr(desc)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${canonical}">
${alternates}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="AMD Digital">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${CONTENT[otherLang].locale}">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE_URL}/assets/brand/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${attr(t.meta.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(desc)}">
<meta name="twitter:image" content="${SITE_URL}/assets/brand/og-image.png">
<meta name="theme-color" content="#0B1220">
<meta name="color-scheme" content="light">
<link rel="icon" href="/assets/brand/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/brand/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/manrope-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/style.css?v=${page.version}">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body class="page-${page.key}">
<a class="skip-link" href="#main">${t.ui.skip}</a>
${header(t, lang, page)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(t, lang, page)}
<a class="wa-fab" href="${CONTACT.whatsapp}" target="_blank" rel="noopener" aria-label="${attr(t.ui.whatsapp)}">${whatsappIcon}</a>
<script src="/assets/js/main.js?v=${page.version}" defer></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------- shared components
function breadcrumb(items) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${items.map((it, i) =>
    i === items.length - 1 ? `<li><span aria-current="page">${it.name}</span></li>` : `<li><a href="${it.href}">${it.name}</a></li>`).join('')}</ol></nav>`;
}

function pageHero({ eyebrow, h1, lead, crumbs, actions = '', aside = '', variant = '' }) {
  return `<section class="page-hero${variant ? ' ' + variant : ''}">
  <div class="hero-grid-bg" aria-hidden="true"></div>
  <div class="container page-hero-inner${aside ? ' has-aside' : ''}">
    <div class="page-hero-text">
      ${crumbs ? breadcrumb(crumbs) : ''}
      ${eyebrow ? `<p class="eyebrow eyebrow-light">${eyebrow}</p>` : ''}
      <h1>${h1}</h1>
      ${lead ? `<p class="lead lead-light">${lead}</p>` : ''}
      ${actions ? `<div class="actions">${actions}</div>` : ''}
    </div>
    ${aside}
  </div>
</section>`;
}

function ctaBand(t, lang, { h2, text, button } = t.home.cta) {
  return `<section class="section cta-section">
  <div class="container">
    <div class="cta-panel" data-reveal>
      <div class="cta-lines" aria-hidden="true"></div>
      <h2>${h2}</h2>
      <p>${text}</p>
      <div class="actions actions-center">
        ${btn(url('contact', lang), button, 'light')}
        <a class="btn btn-ghost" href="${CONTACT.whatsapp}" target="_blank" rel="noopener">${whatsappIcon}${t.ui.whatsapp}</a>
      </div>
    </div>
  </div>
</section>`;
}

function statusBadge(t, s) {
  return `<span class="status status-${s}"><span class="status-dot" aria-hidden="true"></span>${t.statuses[s]}</span>`;
}

function projectCard(t, lang, key, { full = false, headingLevel = 3 } = {}) {
  const p = projectByKey(key);
  const c = t.projects[key];
  const h = `h${headingLevel}`;
  return `<article class="project-card" id="${full ? key : ''}" data-status="${p.status}" data-reveal>
  <div class="pc-visual">${projectVisual(p.visual)}<span class="pc-status">${statusBadge(t, p.status)}</span><span class="pc-ill">${t.ui.illustration}</span></div>
  <div class="pc-body">
    <p class="pc-domain">${c.domain}</p>
    <${h} class="pc-title">${p.name}</${h}>
    <p class="pc-desc">${c.desc}</p>
    ${full ? `<p class="pc-result"><span class="pc-result-label">${t.projectsPage.evidence}</span>${c.result}</p>` : ''}
    <ul class="pc-stack" aria-label="${attr(t.ui.stack)}">${p.stack.map((s) => `<li>${term(t, s)}</li>`).join('')}</ul>
  </div>
</article>`.replace(' id=""', '');
}

function approachTimeline(t) {
  return `<ol class="timeline">${t.approach.map((s, i) => `<li class="timeline-step" data-reveal>
    <span class="timeline-num">0${i + 1}</span>
    <h3>${s.t}</h3>
    <p>${s.d}</p>
  </li>`).join('')}</ol>`;
}

function faqBlock(items, title) {
  return `<div class="faq">
  <h2 class="faq-title">${title}</h2>
  ${items.map((f) => `<details class="faq-item"><summary>${f.q}${icon('chevron', 'i')}</summary><p>${f.a}</p></details>`).join('')}
</div>`;
}

// ---------------------------------------------------------------- pages
function homePage(t, lang) {
  const h = t.home;
  const services = SERVICE_KEYS.map((k) => {
    const s = t.services[k];
    return `<article class="service-card" data-reveal>
      <div class="service-card-top"><span class="service-num">${s.num}</span>${icon(k, 'i service-icon')}</div>
      <h3><a href="${url(k, lang)}" class="stretched">${s.title}</a></h3>
      <p>${s.short}</p>
      <ul class="cap-list">${s.caps.map((c) => `<li>${c}</li>`).join('')}</ul>
      <span class="text-link" aria-hidden="true">${t.ui.discover}${icon('arrow', 'i i-arrow')}</span>
    </article>`;
  }).join('');

  const industries = INDUSTRY_KEYS.map((k) => `<li class="industry-tile" data-reveal>
      ${icon(k, 'i industry-icon')}
      <h3><a href="${url('industries', lang)}#${k}" class="stretched">${t.industries[k].title}</a></h3>
      <p>${t.industries[k].short}</p>
    </li>`).join('');

  const why = t.why.map((w, i) => `<li class="why-item" data-reveal>${icon(WHY_ICONS[i], 'i why-icon')}<h3>${w.t}</h3><p>${w.d}</p></li>`).join('');

  return `
<section class="hero">
  <div class="hero-grid-bg" aria-hidden="true"></div>
  <div class="container hero-inner">
    <div class="hero-text">
      <p class="eyebrow eyebrow-light">${h.hero.eyebrow}</p>
      <h1>${h.hero.h1}</h1>
      <p class="lead lead-light">${h.hero.lead}</p>
      <div class="actions">
        ${btn(url('contact', lang), h.hero.cta1, 'primary')}
        <a class="btn btn-ghost" href="${url('services', lang)}">${h.hero.cta2}</a>
      </div>
      <ul class="hero-meta">${h.hero.meta.map((m) => `<li>${m}</li>`).join('')}</ul>
    </div>
    <div class="hero-art">${heroVisual(h.hero.layers, attr(h.hero.visualLabel))}</div>
  </div>
</section>

<section class="section intro">
  <div class="container">
    <div class="intro-grid">
      <div data-reveal>
        <p class="eyebrow">${h.intro.eyebrow}</p>
        <h2>${h.intro.h2}</h2>
      </div>
      <div class="intro-text" data-reveal>
        <p class="lead">${h.intro.text}</p>
        <p>${h.intro.text2}</p>
      </div>
    </div>
    <p class="index-label" data-reveal>${h.intro.areasLabel}</p>
    <ol class="area-index">${SERVICE_KEYS.map((k) => `<li data-reveal><a href="${url(k, lang)}"><span class="area-num">${t.services[k].num}</span><span class="area-title">${t.services[k].title}</span>${icon('arrowUpRight', 'i area-arrow')}</a></li>`).join('')}</ol>
  </div>
</section>

<section class="section section-muted" id="services">
  <div class="container">
    <div class="sec-head-row">${secHead(h.services)}<div data-reveal>${textLink(url('services', lang), t.ui.allServices)}</div></div>
    <div class="service-grid">${services}</div>
  </div>
</section>

<section class="section section-dark">
  <div class="container">
    <div class="sec-head-row">${secHead(h.industries)}<div data-reveal>${textLink(url('industries', lang), t.ui.allIndustries, 'text-link-light')}</div></div>
    <ul class="industry-grid">${industries}</ul>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="sec-head-row">${secHead(h.projects)}<div data-reveal>${textLink(url('projects', lang), t.ui.allProjects)}</div></div>
    <div class="legend" data-reveal>${['client', 'prototype', 'development', 'concept'].map((s) => statusBadge(t, s)).join('')}</div>
    <div class="project-grid project-grid-3">${FEATURED_PROJECTS.map((k) => projectCard(t, lang, k)).join('')}</div>
  </div>
</section>

<section class="section section-muted">
  <div class="container">
    ${secHead(h.approach)}
    ${approachTimeline(t)}
  </div>
</section>

<section class="section">
  <div class="container">
    ${secHead(h.tech)}
    ${techGrid(t)}
  </div>
</section>

<section class="section section-muted">
  <div class="container">
    ${secHead(h.why)}
    <ul class="why-grid">${why}</ul>
  </div>
</section>

${ctaBand(t, lang)}`;
}

function techGrid(t) {
  return `<div class="tech-grid">${Object.keys(TECH).map((g) => `<div class="tech-group" data-reveal>
      <h3>${t.techGroups[g]}</h3>
      <ul>${TECH[g].map((x) => `<li>${term(t, x)}</li>`).join('')}</ul>
    </div>`).join('')}</div>`;
}

function servicesPage(t, lang) {
  const sp = t.servicesPage;
  const rows = SERVICE_KEYS.map((k) => {
    const s = t.services[k];
    return `<article class="service-row" data-reveal>
      <div class="service-row-head"><span class="service-num">${s.num}</span>${icon(k, 'i service-icon')}</div>
      <div class="service-row-main">
        <h2><a href="${url(k, lang)}">${s.title}</a></h2>
        <p>${s.short}</p>
        ${textLink(url(k, lang), t.ui.discover)}
      </div>
      <ul class="cap-list cap-list-col">${s.caps.map((c) => `<li>${icon('check', 'i')}${c}</li>`).join('')}</ul>
    </article>`;
  }).join('');
  return `${pageHero({
    eyebrow: sp.eyebrow, h1: sp.h1, lead: sp.lead,
    crumbs: [{ name: t.ui.breadcrumbHome, href: url('home', lang) }, { name: t.nav.services }],
    actions: btn(url('contact', lang), t.ui.consult),
  })}
<section class="section">
  <div class="container"><div class="service-rows">${rows}</div></div>
</section>
<section class="section section-muted">
  <div class="container">
    ${secHead({ eyebrow: sp.engageEyebrow, h2: sp.engageH2 })}
    <ol class="engage-grid">${sp.engage.map((e, i) => `<li class="engage-card" data-reveal><span class="engage-num">0${i + 1}</span><h3>${e.t}</h3><p>${e.d}</p></li>`).join('')}</ol>
  </div>
</section>
<section class="section">
  <div class="container">
    ${secHead(t.home.approach)}
    ${approachTimeline(t)}
  </div>
</section>
${ctaBand(t, lang)}`;
}

function servicePage(t, lang, key) {
  const s = t.services[key];
  const p = s.page;
  const related = PROJECTS.filter((pr) => pr.services.includes(key)).slice(0, 3);
  const others = SERVICE_KEYS.filter((k) => k !== key);
  const aside = `<aside class="hero-aside" aria-label="${attr(p.capsTitle)}">
    <div class="hero-aside-head">${icon(key, 'i service-icon')}<span>${s.num}</span></div>
    <ul>${s.caps.map((c) => `<li>${icon('check', 'i')}${c}</li>`).join('')}</ul>
  </aside>`;
  return `${pageHero({
    eyebrow: `${t.nav.services} · ${s.num}`, h1: p.h1, lead: p.lead,
    crumbs: [{ name: t.ui.breadcrumbHome, href: url('home', lang) }, { name: t.nav.services, href: url('services', lang) }, { name: s.title }],
    actions: btn(url('contact', lang), t.ui.consult) + `<a class="btn btn-ghost" href="${url('projects', lang)}">${t.ui.allProjects}</a>`,
    aside,
  })}
<section class="section">
  <div class="container">
    ${secHead({ eyebrow: s.title, h2: p.capsTitle })}
    <ul class="cap-grid">${p.capsDetail.map((c) => `<li class="cap-card" data-reveal><h3>${c.t}</h3><p>${c.d}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="section section-dark">
  <div class="container">
    ${secHead({ h2: p.diffTitle })}
    <ul class="diff-grid">${p.diff.map((d, i) => `<li class="diff-item" data-reveal><span class="diff-num">0${i + 1}</span><h3>${d.t}</h3><p>${d.d}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="section">
  <div class="container split">
    <div data-reveal>
      <h2 class="h3-like">${p.useTitle}</h2>
      <ul class="check-list">${p.uses.map((u) => `<li>${icon('check', 'i')}${u}</li>`).join('')}</ul>
    </div>
    <div data-reveal>${faqBlock(p.faq, 'FAQ')}</div>
  </div>
</section>
${related.length ? `<section class="section section-muted">
  <div class="container">
    <div class="sec-head-row">${secHead({ eyebrow: t.ui.relatedProjects, h2: t.home.projects.h2 })}<div data-reveal>${textLink(url('projects', lang), t.ui.allProjects)}</div></div>
    <div class="project-grid project-grid-3">${related.map((r) => projectCard(t, lang, r.key)).join('')}</div>
  </div>
</section>` : ''}
<section class="section section-tight">
  <div class="container">
    <ul class="other-services">${others.map((k) => `<li data-reveal><a href="${url(k, lang)}"><span class="service-num">${t.services[k].num}</span><span>${t.services[k].title}</span>${icon('arrowUpRight', 'i')}</a></li>`).join('')}</ul>
  </div>
</section>
${ctaBand(t, lang)}`;
}

function industriesPage(t, lang) {
  const ip = t.industriesPage;
  const blocks = INDUSTRY_KEYS.map((k) => {
    const ind = t.industries[k];
    const rel = PROJECTS.filter((p) => p.industry === k);
    return `<article class="industry-block" id="${k}" data-reveal>
      <div class="industry-block-head">${icon(k, 'i industry-icon')}<h2>${ind.title}</h2><p>${ind.short}</p></div>
      <div class="industry-block-col"><h3>${ip.challengesLabel}</h3><ul class="dash-list">${ind.challenges.map((c) => `<li>${c}</li>`).join('')}</ul></div>
      <div class="industry-block-col"><h3>${ip.applicationsLabel}</h3><ul class="check-list check-list-sm">${ind.apps.map((c) => `<li>${icon('check', 'i')}${c}</li>`).join('')}</ul>
        ${rel.length ? `<p class="industry-related"><span>${t.ui.relatedProjects}</span>${rel.map((r) => `<a href="${url('projects', lang)}#${r.key}">${r.name}</a>`).join('')}</p>` : ''}
      </div>
    </article>`;
  }).join('');
  return `${pageHero({
    eyebrow: ip.eyebrow, h1: ip.h1, lead: ip.lead,
    crumbs: [{ name: t.ui.breadcrumbHome, href: url('home', lang) }, { name: t.nav.industries }],
    actions: btn(url('contact', lang), t.ui.consult),
  })}
<section class="section">
  <div class="container">
    <p class="notice" data-reveal>${ip.note}</p>
    <nav class="chip-nav" aria-label="${attr(t.nav.industries)}">${INDUSTRY_KEYS.map((k) => `<a href="#${k}">${t.industries[k].title}</a>`).join('')}</nav>
    <div class="industry-blocks">${blocks}</div>
  </div>
</section>
${ctaBand(t, lang)}`;
}

function projectsPage(t, lang) {
  const pp = t.projectsPage;
  const statuses = ['client', 'prototype', 'development'];
  return `${pageHero({
    eyebrow: pp.eyebrow, h1: pp.h1, lead: pp.lead,
    crumbs: [{ name: t.ui.breadcrumbHome, href: url('home', lang) }, { name: t.nav.projects }],
  })}
<section class="section">
  <div class="container">
    <div class="filter-bar" data-filter hidden>
      <span class="filter-label" id="filter-label">${pp.filterLabel}</span>
      <div class="filter-buttons" role="group" aria-labelledby="filter-label">
        <button type="button" class="filter-btn" aria-pressed="true" data-filter-value="all">${pp.all}</button>
        ${statuses.map((s) => `<button type="button" class="filter-btn" aria-pressed="false" data-filter-value="${s}"><span class="status-dot status-dot-${s}" aria-hidden="true"></span>${t.statuses[s]}</button>`).join('')}
      </div>
    </div>
    <div class="project-grid project-grid-2" data-filter-grid>${PROJECTS.map((p) => projectCard(t, lang, p.key, { full: true, headingLevel: 2 })).join('')}</div>
    <div class="concepts">
      <div class="sec-head" data-reveal><h2>${pp.conceptsTitle}</h2><p class="lead">${pp.conceptsLead}</p></div>
      <ul class="concept-grid">${CONCEPTS.map((k) => `<li class="concept-card" data-reveal><div class="pc-meta">${statusBadge(t, 'concept')}</div><h3>${t.concepts[k].name}</h3><p>${t.concepts[k].desc}</p></li>`).join('')}</ul>
    </div>
  </div>
</section>
${ctaBand(t, lang, { h2: t.home.cta.h2, text: pp.demoCta, button: t.home.cta.button })}`;
}

function aboutPage(t, lang) {
  const a = t.about;
  return `${pageHero({
    eyebrow: a.eyebrow, h1: a.h1, lead: a.lead,
    crumbs: [{ name: t.ui.breadcrumbHome, href: url('home', lang) }, { name: t.nav.about }],
  })}
<section class="section">
  <div class="container split split-wide">
    <div data-reveal><p class="eyebrow">${a.missionTitle}</p><p class="statement">${a.mission}</p></div>
    <div data-reveal><h2 class="h3-like">${a.storyTitle}</h2>${a.story.map((p) => `<p class="prose-p">${p}</p>`).join('')}</div>
  </div>
</section>
<section class="section section-dark section-tight">
  <div class="container">
    <h2 class="sr-only">${a.factsTitle}</h2>
    <ul class="facts">${a.facts.map((f) => `<li data-reveal><span class="fact-value">${f.v}</span><span class="fact-label">${f.l}</span></li>`).join('')}</ul>
  </div>
</section>
<section class="section">
  <div class="container">
    ${secHead({ h2: a.valuesTitle })}
    <ul class="value-grid">${a.values.map((v, i) => `<li class="value-card" data-reveal><span class="engage-num">0${i + 1}</span><h3>${v.t}</h3><p>${v.d}</p></li>`).join('')}</ul>
  </div>
</section>
<section class="section section-muted">
  <div class="container">
    ${secHead({ h2: a.teamTitle })}
    <ul class="team-grid">${a.team.map((m, i) => `<li class="team-card" data-reveal>
      <span class="avatar" aria-hidden="true">${m.initials}</span>
      <div><h3>${m.name}</h3><p class="team-role">${m.role}</p><p>${m.bio}</p>
      ${CONTACT.people[i].linkedin ? `<a class="text-link" href="${CONTACT.people[i].linkedin}" target="_blank" rel="noopener">LinkedIn${icon('arrowUpRight', 'i i-arrow')}</a>` : ''}</div>
    </li>`).join('')}</ul>
  </div>
</section>
${ctaBand(t, lang)}`;
}

function field({ id, label, type = 'text', required = false, autocomplete, full = false, t, extra = '' }) {
  const f = t.contact.form;
  const req = required ? ' required aria-required="true"' : '';
  const hint = required ? '' : ` <span class="optional">(${f.optional})</span>`;
  let control;
  if (type === 'textarea') control = `<textarea id="${id}" name="${id}" rows="6"${req} placeholder="${attr(f.messagePh)}" aria-describedby="${id}-error" maxlength="5000"></textarea>`;
  else if (type === 'select') control = `<select id="${id}" name="${id}"${req} aria-describedby="${id}-error"><option value="">${f.select}</option>${extra}</select>`;
  else control = `<input id="${id}" name="${id}" type="${type}"${autocomplete ? ` autocomplete="${autocomplete}"` : ''}${req} aria-describedby="${id}-error" maxlength="200"${type === 'text' && id === 'country' ? ' list="country-list"' : ''}>`;
  return `<div class="field${full ? ' field-full' : ''}"><label for="${id}">${label}${hint}</label>${control}<p class="field-error" id="${id}-error"></p></div>`;
}

const COUNTRIES = ['Djibouti', 'Ethiopia', 'Somalia', 'Kenya', 'Eritrea', 'Sudan', 'Egypt', 'Saudi Arabia', 'United Arab Emirates', 'Qatar', 'France', 'United Kingdom', 'United States', 'Canada', 'Belgium', 'Switzerland', 'Morocco', 'Senegal', 'Côte d’Ivoire', 'Rwanda', 'Tanzania', 'Uganda', 'South Africa', 'Nigeria'];

function contactPage(t, lang) {
  const c = t.contact; const f = c.form;
  const opts = (arr) => arr.map((o) => `<option value="${attr(o)}">${o}</option>`).join('');
  const people = CONTACT.people.map((p, i) => `<li class="person-card">
      <h3>${p.name}</h3><p class="team-role">${t.about.team[i].role}</p>
      <ul class="contact-lines">
        <li>${icon('mail', 'i')}<a href="mailto:${p.email}">${p.email}</a></li>
        <li>${icon('phone', 'i')}<a href="tel:${p.tel}">${p.phone}</a></li>
        <li>${whatsappIcon}<a href="${p.whatsapp}" target="_blank" rel="noopener">${t.ui.whatsapp}</a></li>
      </ul>
    </li>`).join('');
  const errs = Object.entries(f.errors).map(([k, v]) => ` data-err-${k}="${attr(v)}"`).join('');
  return `${pageHero({
    eyebrow: c.eyebrow, h1: c.h1, lead: c.lead, variant: 'page-hero-compact',
    crumbs: [{ name: t.ui.breadcrumbHome, href: url('home', lang) }, { name: t.nav.contact }],
  })}
<section class="section section-contact">
  <div class="container contact-grid">
    <div class="form-card">
      <h2 class="h3-like">${f.title}</h2>
      <form class="inquiry-form" name="contact" method="POST" action="${url('thanks', lang)}" data-netlify="true" netlify-honeypot="bot-field" data-inquiry-form data-msg-sending="${attr(f.sending)}" data-msg-success="${attr(f.success)}" data-msg-error="${attr(f.error)}"${errs}>
        <input type="hidden" name="form-name" value="contact">
        <input type="hidden" name="language" value="${lang}">
        <p class="hp" aria-hidden="true"><label>${f.botLabel} <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
        <div class="form-error-summary" role="alert" data-error-summary hidden></div>
        <div class="form-grid">
          ${field({ id: 'name', label: f.name, required: true, autocomplete: 'name', t })}
          ${field({ id: 'company', label: f.company, required: true, autocomplete: 'organization', t })}
          ${field({ id: 'email', label: f.email, type: 'email', required: true, autocomplete: 'email', t })}
          ${field({ id: 'phone', label: f.phone, type: 'tel', autocomplete: 'tel', t })}
          ${field({ id: 'country', label: f.country, required: true, autocomplete: 'country-name', t })}
          ${field({ id: 'service', label: f.service, type: 'select', required: true, t, extra: opts(f.serviceOptions) })}
          ${field({ id: 'budget', label: f.budget, type: 'select', t, extra: opts(f.budgetOptions) })}
          ${field({ id: 'message', label: f.message, type: 'textarea', required: true, full: true, t })}
        </div>
        <datalist id="country-list">${COUNTRIES.map((x) => `<option value="${attr(x)}"></option>`).join('')}</datalist>
        <div class="field field-check">
          <input type="checkbox" id="consent" name="consent" value="yes" required aria-required="true" aria-describedby="consent-error">
          <label for="consent">${f.consent} <a href="${url('privacy', lang)}">${f.consentLink}</a>.</label>
          <p class="field-error" id="consent-error"></p>
        </div>
        <div class="form-status" role="status" aria-live="polite" data-form-status hidden></div>
        <button class="btn btn-primary btn-submit" type="submit" data-submit>${f.submit}${btnArrow}</button>
      </form>
    </div>
    <aside class="contact-aside">
      <h2 class="h3-like">${c.directTitle}</h2>
      <ul class="person-list">${people}</ul>
      <div class="aside-block"><h3>${c.officeTitle}</h3><p class="contact-office">${icon('pin', 'i')}${CONTACT.address}</p></div>
      <div class="aside-block"><h3>${c.nextTitle}</h3><ol class="next-steps">${c.next.map((n) => `<li>${n}</li>`).join('')}</ol></div>
    </aside>
  </div>
</section>`;
}

function thanksPage(t, lang) {
  const th = t.thanks;
  return `${pageHero({
    h1: th.h1, lead: th.lead, variant: 'page-hero-compact page-hero-center',
    actions: btn(url('projects', lang), t.ui.allProjects) + `<a class="btn btn-ghost" href="${url('home', lang)}">${t.ui.backHome}</a>`,
  })}`;
}

function insightsPage(t, lang) {
  const ip = t.insightsPage;
  return `${pageHero({
    eyebrow: ip.eyebrow, h1: ip.h1, lead: ip.lead,
    crumbs: [{ name: t.ui.breadcrumbHome, href: url('home', lang) }, { name: t.nav.insights }],
  })}
<section class="section">
  <div class="container">
    <ul class="article-list">${ARTICLE_KEYS.map((k) => articleCard(t, lang, k)).join('')}</ul>
  </div>
</section>
${ctaBand(t, lang)}`;
}

function articleCard(t, lang, k) {
  const a = t.articles[k];
  return `<li class="article-card" data-reveal>
    <p class="article-meta"><span class="tag">${a.tag}</span><time datetime="${ARTICLE_DATE[k]}">${fmtDate(ARTICLE_DATE[k], lang)}</time><span>${a.read} ${t.ui.minRead}</span></p>
    <h2><a class="stretched" href="${articleUrl(k, lang)}">${a.title}</a></h2>
    <p>${a.desc}</p>
    <span class="text-link" aria-hidden="true">${t.ui.readArticle}${icon('arrow', 'i i-arrow')}</span>
  </li>`;
}

function articlePage(t, lang, k) {
  const a = t.articles[k];
  const others = ARTICLE_KEYS.filter((x) => x !== k);
  return `<article class="article">
  <header class="page-hero page-hero-compact">
    <div class="hero-grid-bg" aria-hidden="true"></div>
    <div class="container container-narrow">
      ${breadcrumb([{ name: t.ui.breadcrumbHome, href: url('home', lang) }, { name: t.nav.insights, href: url('insights', lang) }, { name: a.title }])}
      <p class="eyebrow eyebrow-light">${a.tag}</p>
      <h1>${a.title}</h1>
      <p class="lead lead-light">${a.desc}</p>
      <p class="article-byline">${t.ui.by} ${t.ui.team} · <time datetime="${ARTICLE_DATE[k]}">${fmtDate(ARTICLE_DATE[k], lang)}</time> · ${a.read} ${t.ui.minRead}</p>
    </div>
  </header>
  <div class="section">
    <div class="container container-narrow prose">${a.body}</div>
  </div>
</article>
<section class="section section-muted">
  <div class="container">
    ${secHead({ eyebrow: t.nav.insights, h2: t.insightsPage.h1 })}
    <ul class="article-list article-list-2">${others.map((o) => articleCard(t, lang, o)).join('')}</ul>
  </div>
</section>
${ctaBand(t, lang)}`;
}

function legalPage(t, lang, key) {
  const L = t[key];
  return `${pageHero({
    h1: L.h1, lead: L.updated, variant: 'page-hero-compact',
    crumbs: [{ name: t.ui.breadcrumbHome, href: url('home', lang) }, { name: L.h1 }],
  })}
<section class="section">
  <div class="container container-narrow prose">
    ${L.sections.map((s) => `<h2>${s.h}</h2>${s.p.map((p) => `<p>${p.replace('{privacy}', url('privacy', lang))}</p>`).join('')}`).join('')}
  </div>
</section>`;
}

function notFoundPage(t, lang) {
  const n = t.notFound;
  return pageHero({
    eyebrow: '404', h1: n.h1, lead: n.lead, variant: 'page-hero-compact page-hero-center',
    actions: btn(url('home', lang), t.ui.backHome) + `<a class="btn btn-ghost" href="${url('contact', lang)}">${t.nav.contact}</a>`,
  });
}

// ---------------------------------------------------------------- page registry
// Returns every page to build: { key, lang, path, alt, title, desc, body, schema, navKey, noindex }
export function allPages(version) {
  const pages = [];
  for (const lang of LANGS) {
    const t = CONTENT[lang];
    const alt = (key) => Object.fromEntries(LANGS.map((l) => [l, url(key, l)]));
    const crumbsFor = (items) => [breadcrumbSchema(items)];
    const home = { name: t.ui.breadcrumbHome, href: url('home', lang) };
    const add = (p) => pages.push({ version, lang, ...p });

    add({ key: 'home', navKey: 'home', path: url('home', lang), alt: alt('home'), title: t.home.title, desc: t.home.desc, body: homePage(t, lang) });
    add({ key: 'about', navKey: 'about', path: url('about', lang), alt: alt('about'), title: t.about.title, desc: t.about.desc, body: aboutPage(t, lang),
      schema: [...crumbsFor([home, { name: t.nav.about, href: url('about', lang) }]), { '@type': 'AboutPage', name: t.about.title, url: SITE_URL + url('about', lang), about: { '@id': `${SITE_URL}/#organization` } }] });
    add({ key: 'services', navKey: 'services', path: url('services', lang), alt: alt('services'), title: t.servicesPage.title, desc: t.servicesPage.desc, body: servicesPage(t, lang),
      schema: crumbsFor([home, { name: t.nav.services, href: url('services', lang) }]) });
    for (const k of SERVICE_KEYS) {
      const s = t.services[k];
      add({ key: k, navKey: 'services', path: url(k, lang), alt: alt(k), title: s.page.title, desc: s.page.desc, body: servicePage(t, lang, k),
        schema: [...crumbsFor([home, { name: t.nav.services, href: url('services', lang) }, { name: s.title, href: url(k, lang) }]),
          { '@type': 'Service', name: s.title, description: s.page.desc, serviceType: s.title, provider: { '@id': `${SITE_URL}/#organization` }, areaServed: ['Djibouti', 'East Africa', 'Africa', 'Worldwide'], url: SITE_URL + url(k, lang) },
          { '@type': 'FAQPage', mainEntity: s.page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] });
    }
    add({ key: 'industries', navKey: 'industries', path: url('industries', lang), alt: alt('industries'), title: t.industriesPage.title, desc: t.industriesPage.desc, body: industriesPage(t, lang),
      schema: crumbsFor([home, { name: t.nav.industries, href: url('industries', lang) }]) });
    add({ key: 'projects', navKey: 'projects', path: url('projects', lang), alt: alt('projects'), title: t.projectsPage.title, desc: t.projectsPage.desc, body: projectsPage(t, lang),
      schema: crumbsFor([home, { name: t.nav.projects, href: url('projects', lang) }]) });
    add({ key: 'insights', navKey: 'insights', path: url('insights', lang), alt: alt('insights'), title: t.insightsPage.title, desc: t.insightsPage.desc, body: insightsPage(t, lang),
      schema: crumbsFor([home, { name: t.nav.insights, href: url('insights', lang) }]) });
    for (const k of ARTICLE_KEYS) {
      const a = t.articles[k];
      const path = articleUrl(k, lang);
      add({ key: 'article', navKey: 'insights', path, alt: Object.fromEntries(LANGS.map((l) => [l, articleUrl(k, l)])), title: `${a.title} | AMD Digital`, desc: a.desc, body: articlePage(t, lang, k), ogType: 'article',
        schema: [...crumbsFor([home, { name: t.nav.insights, href: url('insights', lang) }, { name: a.title, href: path }]),
          { '@type': 'Article', headline: a.title, description: a.desc, inLanguage: lang, datePublished: ARTICLE_DATE[k], dateModified: ARTICLE_DATE[k], author: { '@id': `${SITE_URL}/#organization` }, publisher: { '@id': `${SITE_URL}/#organization` }, image: `${SITE_URL}/assets/brand/og-image.png`, mainEntityOfPage: SITE_URL + path }] });
    }
    add({ key: 'contact', navKey: 'contact', path: url('contact', lang), alt: alt('contact'), title: t.contact.title, desc: t.contact.desc, body: contactPage(t, lang),
      schema: [...crumbsFor([home, { name: t.nav.contact, href: url('contact', lang) }]), { '@type': 'ContactPage', name: t.contact.title, url: SITE_URL + url('contact', lang) }] });
    add({ key: 'thanks', navKey: 'contact', path: url('thanks', lang), alt: alt('thanks'), title: t.thanks.title, desc: t.thanks.desc, body: thanksPage(t, lang), noindex: true });
    add({ key: 'privacy', navKey: '', path: url('privacy', lang), alt: alt('privacy'), title: t.privacy.title, desc: t.privacy.desc, body: legalPage(t, lang, 'privacy') });
    add({ key: 'terms', navKey: '', path: url('terms', lang), alt: alt('terms'), title: t.terms.title, desc: t.terms.desc, body: legalPage(t, lang, 'terms') });
    add({ key: 'notfound', navKey: '', path: lang === 'en' ? '/404.html' : '/fr/404.html', file: lang === 'en' ? '404.html' : 'fr/404.html', alt: alt('home'), title: t.notFound.title, desc: t.notFound.lead, body: notFoundPage(t, lang), noindex: true });
  }
  return pages;
}
