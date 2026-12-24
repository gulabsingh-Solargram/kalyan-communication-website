/* Kalyan Communication: language switch, WhatsApp links, policy window, login window.
   The login is visual only: nothing is stored or sent. */
{
  const $ = id => document.getElementById(id);
  const all = q => [...document.querySelectorAll(q)];
  const PHONE = '919326170084';
  const LANGS = ['en', 'hi', 'mr'];

  // English lives in index.html; Hindi and Marathi come from i18n.js
  const text = { en: { ...I18N.en }, hi: I18N.hi, mr: I18N.mr };
  for (const el of all('[data-i]')) text.en[el.dataset.i] ??= el.textContent;

  let lang = 'en', openId = null;

  const fillPolicy = () => {
    const p = POLICIES[lang][openId];
    $('policyTitle').textContent = p.title;
    $('policyBody').innerHTML = `<p class="date">${text[lang].updated}</p>` +
      p.parts.map(([h, body]) => `<h3>${h}</h3>${body}`).join('');
  };

  const setLang = (next, save) => {
    lang = next;
    const t = text[lang];
    document.documentElement.lang = lang;
    for (const el of all('[data-i]')) el.textContent = t[el.dataset.i] ?? text.en[el.dataset.i];
    for (const el of all('[data-i-label]')) el.setAttribute('aria-label', t[el.dataset.iLabel]);
    for (const b of all('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === lang);
    for (const a of all('[data-wa]')) {
      const s = a.dataset.wa;
      const msg = s ? t.askAbout.replace('{s}', t[s]) : t.askAny;
      a.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
      a.target = '_blank';
      a.rel = 'noopener';
    }
    if (openId) fillPolicy();
    if (save) try { localStorage.setItem('lang', lang); } catch {}
  };

  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch {}
  const asked = new URLSearchParams(location.search).get('lang');
  const browser = (navigator.languages || []).map(l => l.slice(0, 2)).find(l => LANGS.includes(l));
  setLang([asked, saved, browser].find(l => LANGS.includes(l)) || 'en');
  for (const b of all('[data-lang]')) b.addEventListener('click', () => setLang(b.dataset.lang, true));

  // Windows
  const pdlg = $('policyDlg'), ldlg = $('loginDlg');
  for (const d of [pdlg, ldlg]) {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  }

  // Policies open only from their links (or a direct address such as /#privacy)
  const openPolicy = id => {
    openId = id;
    fillPolicy();
    if (!pdlg.open) pdlg.showModal();
    $('policyBody').scrollTop = 0;
    $('policyTitle').focus();
  };
  pdlg.addEventListener('close', () => { openId = null; });
  const fromHash = () => { const id = location.hash.slice(1); if (id in POLICIES.en) openPolicy(id); };
  document.addEventListener('click', e => {
    const id = e.target.closest('a[href^="#"]')?.getAttribute('href').slice(1);
    if (id && id in POLICIES.en) { e.preventDefault(); openPolicy(id); }
  });
  addEventListener('hashchange', fromHash);
  fromHash();

  // Login
  const wipe = () => { $('username').value = ''; $('password').value = ''; };
  $('loginBtn').addEventListener('click', () => { $('notice').hidden = true; wipe(); ldlg.showModal(); $('username').focus(); });
  ldlg.addEventListener('close', wipe);
  $('loginForm').addEventListener('submit', e => { e.preventDefault(); wipe(); $('notice').hidden = false; });

  $('year').textContent = new Date().getFullYear();
}
