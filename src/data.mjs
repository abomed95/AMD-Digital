// Language-neutral data shared by every page.
// Only verified company facts live here: anything added must be confirmed by AMD Digital.

export const SITE_URL = 'https://amd-digital.tech';
export const LANGS = ['en', 'fr'];
export const DEFAULT_LANG = 'en';

// Route key -> path per language. Paths always end with "/".
export const ROUTES = {
  home:           { en: '/',                                   fr: '/fr/' },
  about:          { en: '/about/',                             fr: '/fr/a-propos/' },
  services:       { en: '/services/',                          fr: '/fr/services/' },
  ai:             { en: '/services/artificial-intelligence/',  fr: '/fr/services/intelligence-artificielle/' },
  software:       { en: '/services/software-engineering/',     fr: '/fr/services/ingenierie-logicielle/' },
  transformation: { en: '/services/digital-transformation/',   fr: '/fr/services/transformation-numerique/' },
  cloud:          { en: '/services/cloud-technology-consulting/', fr: '/fr/services/cloud-conseil-technologique/' },
  industries:     { en: '/industries/',                        fr: '/fr/secteurs/' },
  projects:       { en: '/projects/',                          fr: '/fr/projets/' },
  insights:       { en: '/insights/',                          fr: '/fr/publications/' },
  contact:        { en: '/contact/',                           fr: '/fr/contact/' },
  thanks:         { en: '/contact/thank-you/',                 fr: '/fr/contact/merci/' },
  privacy:        { en: '/privacy-policy/',                    fr: '/fr/politique-de-confidentialite/' },
  terms:          { en: '/terms-and-conditions/',              fr: '/fr/conditions-generales/' },
};

export const SERVICE_KEYS = ['ai', 'software', 'transformation', 'cloud'];

// Verified contact details (from the previous website).
export const CONTACT = {
  people: [
    {
      name: 'Aboubaker Mohamed Djama',
      email: 'abobaker.mohamed@amd-digital.tech',
      phone: '+253 77 69 48 12',
      tel: '+25377694812',
      whatsapp: 'https://wa.me/25377694812',
      linkedin: 'https://www.linkedin.com/in/abobaker-mohamed-801126188',
    },
    {
      name: 'Arafad Abdi Galab',
      email: 'arafad.abdi@amd-digital.tech',
      phone: '+253 77 64 74 90',
      tel: '+25377647490',
      whatsapp: 'https://wa.me/25377647490',
    },
  ],
  primaryEmail: 'abobaker.mohamed@amd-digital.tech',
  primaryTel: '+25377694812',
  whatsapp: 'https://wa.me/25377694812',
  city: 'Djibouti',
  address: 'Quartier 6, Djibouti',
};

// Project facts. Status values: client | prototype | development | concept.
// Text (descriptions, results) is translated in the content files.
export const PROJECTS = [
  { key: 'maritime',    name: 'Maritime IA',  status: 'prototype',   visual: 'forecast', industry: 'transport', services: ['ai', 'transformation'], stack: ['Python', 'Time series', 'IMF PortWatch', 'AIS'] },
  { key: 'xeer',        name: 'XeerAI',       status: 'prototype',   visual: 'citation', industry: 'government', services: ['ai'], stack: ['RAG', 'Vector search', 'Somali / French'] },
  { key: 'dbillet',     name: 'D-BILLET',     status: 'development', visual: 'ticket',   industry: 'transport', services: ['software'], stack: ['PWA', 'Mobile payment'] },
  { key: 'corridor',    name: 'CorridorIQ',   status: 'prototype',   visual: 'route',    industry: 'transport', services: ['ai', 'transformation'], stack: ['Python', 'pytest', 'Continuous integration'] },
  { key: 'netsentinel', name: 'NetSentinel',  status: 'prototype',   visual: 'network',  industry: 'government', services: ['ai', 'cloud', 'transformation', 'software'], stack: ['LightGBM', 'LSTM', 'SHAP', 'React'] },
  { key: 'sentinelle',  name: 'SENTINELLE',   status: 'prototype',   visual: 'shield',   industry: 'banking', services: ['ai', 'cloud'], stack: ['NLP', 'Classification'] },
  { key: 'salesplus',   name: 'Sales+',       status: 'client',      visual: 'score',    industry: 'enterprise', services: ['ai', 'transformation'], stack: ['Machine learning', 'Scoring'] },
  { key: 'jabal',       name: 'Jabal IA',     status: 'development', visual: 'tutor',    industry: 'education', services: ['ai', 'software'], stack: ['Next.js', 'Python', 'Vector search'] },
];

export const CONCEPTS = ['walletiq', 'schooliq', 'agroiq'];

export const FEATURED_PROJECTS = ['xeer', 'dbillet', 'maritime'];

export const INDUSTRY_KEYS = ['government', 'banking', 'insurance', 'energy', 'transport', 'education', 'retail', 'enterprise'];

// Technologies whose use is demonstrated in the projects above.
export const TECH = {
  core: ['Python', 'React', 'Next.js'],
  ml: ['Machine learning', 'Deep learning (LSTM)', 'LightGBM', 'SHAP', 'Time-series forecasting'],
  llm: ['Large language models', 'RAG', 'Vector search', 'NLP'],
  eng: ['Progressive Web Apps', 'pytest', 'Continuous integration'],
};

export const ARTICLE_KEYS = ['port-forecasting', 'cite-dont-interpret', 'prompt-injection-languages'];
export const ARTICLE_SLUGS = {
  'port-forecasting': { en: 'forecasting-port-activity-with-public-data', fr: 'prevoir-activite-portuaire-donnees-publiques' },
  'cite-dont-interpret': { en: 'ai-assistant-that-cites-instead-of-interpreting', fr: 'assistant-ia-qui-cite-sans-interpreter' },
  'prompt-injection-languages': { en: 'prompt-injection-in-under-resourced-languages', fr: 'injection-de-prompt-langues-peu-dotees' },
};
export const ARTICLE_DATE = { 'port-forecasting': '2026-12-21', 'cite-dont-interpret': '2026-12-21', 'prompt-injection-languages': '2026-12-21' };
