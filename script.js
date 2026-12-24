/* Kalyan Communication: language switch, WhatsApp links, service and policy window, login window.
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

  // The information window shows a service (details.js) or a policy (policies.js)
  const fillInfo = () => {
    const t = text[lang], service = DETAILS[openId];
    if (service) {
      const [intro, points, tell] = service[lang];
      $('infoTitle').textContent = t[service.key];
      $('infoBody').innerHTML = `<p class="intro">${intro}</p>
        <h3>${t.what}</h3><ul>${points.map(x => `<li>${x}</li>`).join('')}</ul>
        <h3>${t.tell}</h3><p>${tell[0].toUpperCase() + tell.slice(1)}</p>
        <div class="cta"><a class="btn" href="tel:+${PHONE}"><svg aria-hidden="true"><use href="#i-call"/></svg>${t.call}</a></div>`;
    } else {
      const p = POLICIES[lang][openId];
      $('infoTitle').textContent = p.title;
      $('infoBody').innerHTML = `<p class="date">${t.updated}</p>` +
        p.parts.map(([h, body]) => `<h3>${h}</h3>${body}`).join('');
    }
  };

  const setLang = (next, save) => {
    lang = next;
    const t = text[lang];
    document.documentElement.lang = lang;
    for (const el of all('[data-i]')) el.textContent = t[el.dataset.i] ?? text.en[el.dataset.i];
    for (const el of all('[data-i-label]')) el.setAttribute('aria-label', t[el.dataset.iLabel]);
    for (const b of all('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === lang);
    for (const a of all('[data-wa]')) {
      a.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(t.askAny)}`;
      a.target = '_blank';
      a.rel = 'noopener';
    }
    if (openId) fillInfo();
    if (save) try { localStorage.setItem('lang', lang); } catch {}
  };

  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch {}
  const asked = new URLSearchParams(location.search).get('lang');
  const browser = (navigator.languages || []).map(l => l.slice(0, 2)).find(l => LANGS.includes(l));
  setLang([asked, saved, browser].find(l => LANGS.includes(l)) || 'en');
  for (const b of all('[data-lang]')) b.addEventListener('click', () => setLang(b.dataset.lang, true));

  // Windows
  const idlg = $('infoDlg'), ldlg = $('loginDlg');
  for (const d of [idlg, ldlg]) {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  }

  // The address decides what is open (for example /#crm or /#privacy), so links can be shared
  // and the phone's Back button closes the window. Services in a hidden group stay closed.
  const known = id => id in POLICIES.en ||
    (id in DETAILS && !document.querySelector(`#services a[href="#${id}"]`).closest('[hidden]'));
  const follow = () => {
    const id = location.hash.slice(1);
    if (!id || !known(id)) { if (idlg.open) idlg.close(); return; }
    openId = id;
    fillInfo();
    if (!idlg.open) idlg.showModal();
    $('infoBody').scrollTop = 0;
    $('infoTitle').focus();
  };
  idlg.addEventListener('close', () => {
    openId = null;
    if (known(location.hash.slice(1))) history.replaceState(null, '', location.pathname + location.search);
  });
  addEventListener('hashchange', follow);
  follow();

  // Login
  const wipe = () => { $('username').value = ''; $('password').value = ''; };
  $('loginBtn').addEventListener('click', () => { $('notice').hidden = true; wipe(); ldlg.showModal(); $('username').focus(); });
  ldlg.addEventListener('close', wipe);
  $('loginForm').addEventListener('submit', e => { e.preventDefault(); wipe(); $('notice').hidden = false; });

  $('year').textContent = new Date().getFullYear();
}
