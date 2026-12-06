import { createClient } from '@supabase/supabase-js';

const config = await fetch('./supabase-config.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
if (config?.url && config?.publishableKey) {
  const client = createClient(config.url, config.publishableKey);
  const root = document.getElementById('cloud-root');
  let user = null;
  let merging = false;
  let timer = null;
  let busy = false;
  const safe = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const local = () => ({ done: S.done, wrong: S.wrong, xp: S.xp });
  const message = text => { const el = document.getElementById('cloud-message'); if (el) el.textContent = text; };
  function ui() {
    root.innerHTML = `<section class="cloud-card"><div><strong>☁️ Geräte-Sync</strong><span id="cloud-message" aria-live="polite">${user ? `Angemeldet als ${safe(user.email || 'Lernkonto')}` : 'Melde dich an, um auf iPhone und iPad denselben Fortschritt zu sehen.'}</span></div>${user ? '<button id="cloud-logout" class="secondary">Abmelden</button>' : '<button id="cloud-login" class="secondary">Mit E-Mail anmelden</button>'}</section>`;
    if (user) document.getElementById('cloud-logout').onclick = async () => { await client.auth.signOut(); user = null; ui(); };
    else document.getElementById('cloud-login').onclick = showLogin;
  }
  function showLogin() {
    let dialog = document.getElementById('cloud-dialog');
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'cloud-dialog';
      dialog.innerHTML = `<form id="cloud-form"><h2>Fortschritt synchronisieren</h2><p>Du bekommst einen Anmeldelink per E-Mail. Öffne ihn auf jedem Gerät mit derselben Adresse.</p><label for="cloud-email">E-Mail-Adresse</label><input id="cloud-email" type="email" autocomplete="email" required><p id="cloud-error" role="status"></p><div class="actions"><button class="primary" type="submit">Link senden</button><button class="secondary" id="cloud-close" type="button">Schließen</button></div></form>`;
      document.body.append(dialog);
      document.getElementById('cloud-close').onclick = () => dialog.close();
      document.getElementById('cloud-form').onsubmit = async event => {
        event.preventDefault();
        const email = document.getElementById('cloud-email').value.trim();
        const status = document.getElementById('cloud-error');
        status.textContent = 'Sende Link …';
        const { error } = await client.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
        status.textContent = error ? error.message : 'Schau in dein E-Mail-Postfach und öffne den Anmeldelink.';
      };
    }
    dialog.showModal();
  }
  function merged(remote) {
    const r = remote && typeof remote === 'object' ? remote : {};
    const done = { ...(r.done || {}), ...S.done };
    const wrong = { ...(r.wrong || {}) };
    for (const [k,v] of Object.entries(S.wrong)) wrong[k] = Math.max(Number(wrong[k] || 0), Number(v || 0));
    return { done, wrong, xp: Object.values(done).filter(Boolean).length * 10 };
  }
  async function push() {
    if (!user || merging || busy || !navigator.onLine) return;
    busy = true;
    const { error } = await client.from('learning_progress').upsert({ user_id: user.id, data: local(), updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
    busy = false;
    message(error ? 'Sync fehlgeschlagen. Dein Fortschritt bleibt auf diesem Gerät.' : 'Fortschritt synchronisiert ✓');
  }
  async function load() {
    if (!user || !navigator.onLine) return;
    merging = true;
    const { data, error } = await client.from('learning_progress').select('data').eq('user_id', user.id).maybeSingle();
    if (error) { merging = false; message('Sync noch nicht verfügbar. Dein Fortschritt bleibt lokal.'); return; }
    const next = merged(data?.data);
    S.done = next.done; S.wrong = next.wrong; S.xp = next.xp;
    save(); render(); merging = false;
    await push();
  }
  ui();
  client.auth.onAuthStateChange((event, session) => {
    const next = session?.user || null;
    if (next && (!user || next.id !== user.id)) { user = next; ui(); setTimeout(load, 0); }
    if (!next && user) { user = null; ui(); }
  });
  window.addEventListener('bioquest:progress', () => { clearTimeout(timer); timer = setTimeout(push, 600); });
  window.addEventListener('online', push);
}
