/* Makes the pages that search engines read. No packages needed. Run after any text change:
     node tools/build.js
   It writes services/, hi/, mr/, sitemap.xml and robots.txt. Do not edit those by hand.
   Text comes from index.html, i18n.js, details.js and tools/seo-data.js.
   A service in a hidden group of index.html gets no page. */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://www.kalyancommunication.com/';
const LANGS = ['en', 'hi', 'mr'];
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const load = (f, name) => new Function(`${read(f)}\nreturn ${name}`)();
const write = (f, body) => {
  fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, f), body);
};

const I18N = load('i18n.js', 'I18N');
const DETAILS = load('details.js', 'DETAILS');
const SEO = require('./seo-data.js');
const home = read('index.html');

// "in India" for headings and titles, and the home page's title and description
const INDIA = { en: n => `${n} in India`, hi: n => `भारत में ${n}`, mr: n => `भारतात ${n}` };
const HOME = {
  hi: ['कल्याण कम्युनिकेशन | भारत में इंटरनेट, सॉफ्टवेयर, फिनटेक और सोलर सेवाएँ',
    'भारत में घर और व्यवसाय के लिए इंटरनेट, SMS और WhatsApp मैसेजिंग, IT, ERP, CRM, POS और अकाउंटिंग सॉफ्टवेयर, डिजिटल मार्केटिंग, AePS, DMT और सोलर सेवाएँ। सन 2000 से।'],
  mr: ['कल्याण कम्युनिकेशन | भारतात इंटरनेट, सॉफ्टवेअर, फिनटेक आणि सोलर सेवा',
    'भारतात घर आणि व्यवसायासाठी इंटरनेट, SMS आणि WhatsApp मेसेजिंग, IT, ERP, CRM, POS आणि अकाउंटिंग सॉफ्टवेअर, डिजिटल मार्केटिंग, AePS, DMT आणि सोलर सेवा. सन 2000 पासून.']
};

// Replace exactly one match, or stop: a silent miss would publish a wrong page
const swap = (html, find, to) => {
  const parts = html.split(find);
  if (parts.length !== 2) throw new Error(`Expected one "${find}", found ${parts.length - 1}`);
  return parts.join(to);
};
const one = (re, html, what) => {
  const m = html.match(re);
  if (!m) throw new Error(`Cannot find ${what} in index.html`);
  return m[1];
};

// English text is the text of the data-i elements in index.html (kept as HTML)
const DATA_I = /(<(\w+)[^>]*\sdata-i="(\w+)"[^>]*>)([^<]*)(<\/\2>)/g;
const text = { en: { ...I18N.en }, hi: I18N.hi, mr: I18N.mr };
for (const m of home.matchAll(DATA_I)) text.en[m[3]] ??= m[4];
const esc = s => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const say = (lang, key) => {
  const s = text[lang][key];
  if (s === undefined) throw new Error(`No ${lang} text for "${key}"`);
  return lang === 'en' ? s : esc(s);
};

// Visible groups and their services, in the order of the home page
const servicesHtml = home.slice(home.indexOf('id="services"'), home.indexOf('id="story"'));
const groups = servicesHtml.split('<div class="group').slice(1)
  .filter(g => !g.slice(0, g.indexOf('>')).includes('hidden'))
  .map(g => ({
    key: one(/<h3 data-i="(\w+)"/, g, 'a group heading'),
    items: [...g.matchAll(/<a href="([^"]*)" data-open="([\w-]+)">(?:<svg[^>]*><use href="#([\w-]+)")?/g)].map(([, href, slug, icon]) => {
      if (href !== `services/${slug}/`) throw new Error(`The link of "${slug}" should be services/${slug}/`);
      if (!SEO[slug]) throw new Error(`Add "${slug}" to tools/seo-data.js`);
      return { slug, icon, key: DETAILS[slug].key };
    })
  }));

const dir = lang => lang === 'en' ? '' : `${lang}/`;
const url = (lang, slug) => SITE + dir(lang) + (slug ? `services/${slug}/` : '');
const alternates = slug => [...LANGS.map(l => [l, url(l, slug)]), ['x-default', url('en', slug)]];
const symbol = id => one(new RegExp(`(<symbol id="${id}"[\\s\\S]*?</symbol>)`), home, id);
const json = data => JSON.stringify(data).replace(/</g, '\\u003c');
const business = JSON.parse(one(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, home, 'JSON-LD'));

const servicePage = (lang, group, item) => {
  const { slug, icon, key } = item;
  const up = lang === 'en' ? '../../' : '../../../';   // the site's files
  const top = '../../';                                 // the home page in this language
  const t = k => say(lang, k);
  const [name, faqs] = SEO[slug][lang];
  const [intro, points, tell] = DETAILS[slug][lang];
  const title = `${INDIA[lang](name)} | Kalyan Communication`;
  const point = p => p.replace(/href="#([\w-]+)"/g, 'href="../$1/"');
  const card = i => `<li><a href="../${i.slug}/">${i.icon ? `<svg class="ic" aria-hidden="true"><use href="#${i.icon}"/></svg>` : ''}<span><b>${t(i.key)}</b><span>${t(i.key.replace('s', 'd'))}</span></span></a></li>`;
  const icons = [...new Set([...group.items.map(i => i.icon).filter(Boolean), 'i-call'])];
  const others = group.items.filter(i => i !== item);
  const langLink = (l, label) => `<a href="${up}${dir(l)}services/${slug}/" data-lang="${l}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''}>${label}</a>`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', name, description: intro, serviceType: name, url: url(lang, slug),
        areaServed: business.areaServed,
        provider: { '@type': business['@type'], '@id': business['@id'], name: business.name, url: business.url, image: business.image, telephone: business.telephone, address: business.address } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Kalyan Communication', item: url(lang) },
        { '@type': 'ListItem', position: 2, name: text[lang][key].replace(/&amp;/g, '&'), item: url(lang, slug) }] }
    ]
  };
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Made by tools/build.js. Do not edit by hand. -->
<title>${esc(title)}</title>
<meta name="description" content="${esc(intro)} ${t('reach')}">
<meta name="theme-color" content="#ffc629">
<link rel="canonical" href="${url(lang, slug)}">
${alternates(slug).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join('\n')}
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kalyan Communication">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(intro)}">
<meta property="og:url" content="${url(lang, slug)}">
<meta property="og:image" content="${SITE}share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${up}styles.css">
<script type="application/ld+json">
${json(data)}
</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    ${icons.map(symbol).join('\n    ')}
  </defs>
</svg>

<header>
  <a class="brand" href="${top}">Kalyan Communication</a>
  <nav aria-label="Main">
    <a href="${top}#services">${t('navServices')}</a>
    <a href="${top}#story">${t('navStory')}</a>
    <a href="${top}#contact">${t('navContact')}</a>
  </nav>
  <div class="langs" role="group" aria-label="Language / भाषा">
    ${langLink('mr', 'मराठी')}
    ${langLink('hi', 'हिन्दी')}
    ${langLink('en', 'English')}
  </div>
</header>

<main>
<section class="top">
  <nav class="crumbs" aria-label="Breadcrumb"><ol>
    <li><a href="${top}#services">${t('navServices')}</a></li>
    <li aria-current="page">${t(key)}</li>
  </ol></nav>
  <div>
    <h1>${esc(name)}</h1>
    <p class="intro">${intro}</p>
    <a class="btn" href="tel:${business.telephone}"><svg aria-hidden="true"><use href="#i-call"/></svg>${t('call')}</a>
  </div>
  ${icon ? `<svg class="ic" aria-hidden="true"><use href="#${icon}"/></svg>` : /^[A-Z]{2,4}$/.test(t(key)) ? `<span class="word" aria-hidden="true">${t(key)}</span>` : ''}
</section>

<section class="band facts">
  <div>
    <h2>${t('what')}</h2>
    <ul>
      ${points.map(p => `<li>${point(p)}</li>`).join('\n      ')}
    </ul>
  </div>
  <div>
    <h2>${t('tell')}</h2>
    <p>${tell[0].toUpperCase() + tell.slice(1)}</p>
  </div>
</section>

<section class="band ask">
  <h2>${t('faq')}</h2>
  <div>
    ${faqs.map(([q, a]) => `<article><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`).join('\n    ')}
  </div>
</section>

<section class="band more">
  <h2>${t('more').replace('{g}', t(group.key))}</h2>
  <div class="group">
    <ul>
      ${others.map(card).join('\n      ')}
    </ul>
  </div>
  <a class="every" href="${top}#services">${t('every')}</a>
</section>

<section class="band contact">
  <h2>${t('contactH')}</h2>
  <p class="reach">${t('reach')}</p>
  <a class="btn" href="tel:${business.telephone}"><svg aria-hidden="true"><use href="#i-call"/></svg>${t('call')}</a>
  <div class="visit">
    <div><h3>${t('writeH')}</h3><a href="tel:${business.telephone}">93261 70084</a><br><a href="mailto:${business.email}">${business.email}</a></div>
    <div><h3>${t('visitH')}</h3><address>${t('addr')}</address></div>
    <div><h3>${t('openH')}</h3><p>${t('open')}</p></div>
  </div>
</section>
</main>

<footer>
  <div>
    <b class="brand">Kalyan Communication</b>
    <p>${t('foot')}</p>
  </div>
  <ul aria-label="Policies">
    ${['terms', 'privacy', 'cookies', 'cancellation', 'refund', 'grievance'].map((p, i) => `<li><a href="${top}#${p}">${t('p' + (i + 1))}</a></li>`).join('\n    ')}
  </ul>
  <p class="copy">&copy; Kalyan Communication. ${t('rights')}</p>
</footer>
<script>
  // Remember a chosen language, as the home page does
  for (const a of document.querySelectorAll('[data-lang]')) a.addEventListener('click', () => {
    try { localStorage.setItem('lang', a.dataset.lang); } catch {}
  });
</script>
</body>
</html>
`;
};

// /hi/ and /mr/: the home page with its text already translated, for search engines
const homePage = lang => {
  const [title, about] = HOME[lang];
  let h = home.replace(DATA_I, (_, open, tag, key, body, close) => open + say(lang, key) + close);
  h = swap(h, '<html lang="en">', `<html lang="${lang}" data-fixed="${lang}">`);
  h = swap(h, '<meta charset="utf-8">', '<meta charset="utf-8">\n<!-- Made by tools/build.js. Do not edit by hand. -->');
  h = h.replace(/<meta name="claude:search"[^>]*>\n/, '');
  h = swap(h, one(/(<title>.*<\/title>)/, h, 'the title'), `<title>${title}</title>`);
  h = swap(h, one(/(<meta name="description"[^>]*>)/, h, 'the description'), `<meta name="description" content="${about}">`);
  h = swap(h, one(/(<meta property="og:title"[^>]*>)/, h, 'og:title'), `<meta property="og:title" content="${title}">`);
  h = swap(h, one(/(<meta property="og:description"[^>]*>)/, h, 'og:description'), `<meta property="og:description" content="${about}">`);
  h = swap(h, `<link rel="canonical" href="${SITE}">`, `<link rel="canonical" href="${url(lang)}">`);
  h = swap(h, `<meta property="og:url" content="${SITE}">`, `<meta property="og:url" content="${url(lang)}">`);
  for (const f of ['favicon.svg', 'styles.css']) h = swap(h, `href="${f}"`, `href="../${f}"`);
  for (const f of ['i18n.js', 'policies.js', 'details.js', 'script.js']) h = swap(h, `src="${f}"`, `src="../${f}"`);
  for (const l of ['hi', 'mr']) h = swap(h, `href="${l}/" data-lang`, `href="../${l}/" data-lang`);
  h = swap(h, 'href="./" data-lang', 'href="../" data-lang');
  h = swap(h, ' aria-current="true"', '');
  return swap(h, `data-lang="${lang}"`, `data-lang="${lang}" aria-current="true"`);
};

for (const d of ['services', 'hi', 'mr']) fs.rmSync(path.join(ROOT, d), { recursive: true, force: true });
const slugs = [];
for (const g of groups) for (const item of g.items) {
  slugs.push(item.slug);
  for (const l of LANGS) write(`${dir(l)}services/${item.slug}/index.html`, servicePage(l, g, item));
}
for (const l of ['hi', 'mr']) write(`${l}/index.html`, homePage(l));

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['', ...slugs].flatMap(s => LANGS.map(l => `<url><loc>${url(l, s)}</loc>${alternates(s).map(([h, u]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${u}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`${slugs.length} services, ${slugs.length * 3 + 3} pages in the sitemap`);
