/* Kalyan Communication — page behaviour.
   The login is a visual demo only: nothing is stored, submitted or sent. */
{
  const dlg = document.getElementById('loginDlg');
  const form = document.getElementById('loginForm');
  const notice = document.getElementById('notice');
  const user = document.getElementById('username');
  const pass = document.getElementById('password');

  const clear = () => { user.value = ''; pass.value = ''; };

  document.getElementById('loginBtn').addEventListener('click', () => {
    notice.classList.remove('show');
    clear();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    user.focus();
  });

  document.getElementById('closeBtn').addEventListener('click', () => dlg.close());

  // Close when clicking the dimmed backdrop
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', clear);

  // Demo only: block submission, wipe the fields, show the notice
  form.addEventListener('submit', e => {
    e.preventDefault();
    clear();
    notice.classList.remove('show');
    void notice.offsetWidth; // restart the fade-in
    notice.classList.add('show');
  });

  document.getElementById('year').textContent = new Date().getFullYear();
}
