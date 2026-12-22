/* Anmeldung, Fortschritt-Speicher und Mitarbeiterverwaltung (Supabase).
   Die Schulung selbst (data.js, app.js) wird erst nach erfolgreicher Anmeldung geladen. */
(function () {
  'use strict';
  var cfg = window.HP_CONFIG;
  var gate = document.getElementById('gate');
  var sb = window.supabase.createClient(cfg.url, cfg.key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
  });
  var HP = window.HP = { sb: sb, profile: null, loaders: [] };
  var started = false;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function initials(name, email) {
    var t = (name || email || '?').trim().split(/\s+/);
    var a = (t[0] || '?').charAt(0) + (t.length > 1 ? t[t.length - 1].charAt(0) : '');
    return a.toUpperCase();
  }
  function avatar(name, email) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#0E8446"/><text x="32" y="41" font-family="Arial,sans-serif" font-size="26" font-weight="700" fill="#fff" text-anchor="middle">' +
      esc(initials(name, email)) + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function genPassword() {
    var set = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';
    var buf = new Uint32Array(12), out = '';
    crypto.getRandomValues(buf);
    for (var i = 0; i < 12; i++) {
      out += set.charAt(buf[i] % set.length);
      if (i === 3 || i === 7) out += '-';
    }
    return out;
  }
  function friendlyError(err) {
    var m = (err && (err.message || err.error_description)) || '';
    if (/Invalid login credentials/i.test(m)) return 'E-Mail oder Passwort stimmen nicht. Bitte prüfe deine Eingabe.';
    if (/Failed to fetch|NetworkError|network/i.test(m)) return 'Keine Verbindung. Prüfe dein Internet und versuche es noch einmal.';
    if (/rate limit|too many/i.test(m)) return 'Zu viele Versuche. Bitte warte einen Moment und versuche es dann noch einmal.';
    if (/same password|different from the old/i.test(m)) return 'Das neue Passwort muss sich vom alten unterscheiden.';
    if (/at least|weak|short/i.test(m)) return 'Das Passwort ist zu kurz oder zu einfach. Nimm mindestens 10 Zeichen.';
    return m || 'Das hat nicht geklappt. Versuche es noch einmal.';
  }

  /* ---------- Anmeldemasken ---------- */
  function brandHtml() {
    return '<div class="gate-brand"><img src="logo_bg.png" alt=""><div><b>Haushaltspartner</b><small>Schulung Alltagsunterstützung</small></div></div>';
  }
  function showGate(html) {
    document.getElementById('app').hidden = true;
    gate.hidden = false;
    gate.innerHTML = '<div class="gate-card">' + brandHtml() + html +
      '<p class="gate-legal"><a href="impressum.html">Impressum</a> · <a href="datenschutz.html">Datenschutzerklärung</a></p></div>';
    var first = gate.querySelector('input');
    if (first) first.focus({ preventScroll: true });
  }
  function bindPwToggle(root) {
    var t = root.querySelector('[data-showpw]');
    if (!t) return;
    t.addEventListener('change', function () {
      root.querySelectorAll('input[data-pw]').forEach(function (i) { i.type = t.checked ? 'text' : 'password'; });
    });
  }

  function showLogin(note) {
    showGate(
      '<div><h1>Anmelden</h1><p class="lead">Melde dich mit deiner E-Mail-Adresse und deinem Passwort an.</p></div>' +
      '<form class="hp-form" id="lf" novalidate>' +
      '<div class="hp-field"><label for="le">E-Mail</label><input id="le" name="email" type="email" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" required></div>' +
      '<div class="hp-field"><label for="lp">Passwort</label><input id="lp" name="password" type="password" data-pw autocomplete="current-password" required></div>' +
      '<label class="hp-check"><input type="checkbox" data-showpw> Passwort anzeigen</label>' +
      '<p class="hp-msg' + (note ? ' err' : '') + '" id="lm" role="alert">' + esc(note || '') + '</p>' +
      '<button class="btn block" type="submit" id="lb">Anmelden</button>' +
      '</form>' +
      '<p class="hp-help">Noch keinen Zugang oder Passwort vergessen? Melde dich bei Haushaltspartner, wir richten dir einen neuen Zugang ein.</p>'
    );
    var f = document.getElementById('lf'), m = document.getElementById('lm'), b = document.getElementById('lb');
    bindPwToggle(gate);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = f.email.value.trim(), pw = f.password.value;
      if (!email || !pw) { m.className = 'hp-msg err'; m.textContent = 'Bitte gib E-Mail und Passwort ein.'; return; }
      b.disabled = true; b.textContent = 'Einen Moment …'; m.className = 'hp-msg'; m.textContent = '';
      sb.auth.signInWithPassword({ email: email, password: pw }).then(function (r) {
        if (r.error) throw r.error;
        start();
      }).catch(function (err) {
        b.disabled = false; b.textContent = 'Anmelden';
        m.className = 'hp-msg err'; m.textContent = friendlyError(err);
      });
    });
  }

  function pwForm(opts) {
    return '<form class="hp-form" id="pf" novalidate>' +
      '<input type="text" autocomplete="username" value="' + esc(opts.email || '') + '" hidden>' +
      '<div class="hp-field"><label for="np1">Neues Passwort (mindestens 10 Zeichen)</label><input id="np1" type="password" data-pw autocomplete="new-password" required minlength="10"></div>' +
      '<div class="hp-field"><label for="np2">Neues Passwort wiederholen</label><input id="np2" type="password" data-pw autocomplete="new-password" required minlength="10"></div>' +
      '<label class="hp-check"><input type="checkbox" data-showpw> Passwörter anzeigen</label>' +
      '<p class="hp-msg" id="pm" role="alert"></p>' +
      '<div class="hp-actions"><button class="btn" type="submit" id="pb">' + esc(opts.button || 'Passwort speichern') + '</button>' + (opts.extra || '') + '</div>' +
      '</form>';
  }
  function bindPwForm(root, done) {
    var f = root.querySelector('#pf'), m = root.querySelector('#pm'), b = root.querySelector('#pb');
    bindPwToggle(root);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var a = root.querySelector('#np1').value, c = root.querySelector('#np2').value;
      function bad(t) { m.className = 'hp-msg err'; m.textContent = t; }
      if (a.length < 10) return bad('Das Passwort braucht mindestens 10 Zeichen.');
      if (a !== c) return bad('Die beiden Passwörter sind nicht gleich.');
      b.disabled = true; m.className = 'hp-msg'; m.textContent = 'Wird gespeichert …';
      sb.auth.updateUser({ password: a, data: { must_change: false } }).then(function (r) {
        if (r.error) throw r.error;
        done();
      }).catch(function (err) { b.disabled = false; bad(friendlyError(err)); });
    });
  }
  function showForcedChange(email) {
    showGate('<div><h1>Eigenes Passwort festlegen</h1><p class="lead">Du hast ein Startpasswort bekommen. Lege jetzt dein eigenes Passwort fest, das nur du kennst.</p></div>' +
      pwForm({ email: email, button: 'Passwort speichern und weiter' }));
    bindPwForm(gate, function () { start(); });
  }

  /* ---------- Fenster (Konto, Mitarbeiter anlegen usw.) ---------- */
  var modal = null, lastFocus = null;
  function closeModal() {
    if (!modal) return;
    modal.remove(); modal = null;
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function openModal(title, bodyHtml) {
    closeModal();
    lastFocus = document.activeElement;
    modal = document.createElement('div');
    modal.className = 'hp-modal';
    modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-label', title);
    modal.innerHTML = '<div class="hp-box"><div class="hp-box-head"><h2>' + esc(title) + '</h2><button type="button" class="hp-x" aria-label="Schließen" data-close>✕</button></div><div id="mb" style="display:grid;gap:16px">' + bodyHtml + '</div></div>';
    document.body.appendChild(modal);
    document.documentElement.style.overflow = 'hidden';
    modal.addEventListener('click', function (e) {
      if (e.target === modal || (e.target.closest && e.target.closest('[data-close]'))) closeModal();
    });
    var first = modal.querySelector('input:not([hidden]), button.btn');
    if (first) first.focus({ preventScroll: true });
    return modal.querySelector('#mb');
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  function copyText(t, btn) {
    function ok() { if (btn) { var o = btn.textContent; btn.textContent = 'Kopiert ✓'; setTimeout(function () { btn.textContent = o; }, 2000); } }
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { if (btn) btn.textContent = 'Bitte von Hand kopieren'; }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, fallback); else fallback();
  }

  HP.openAccount = function () {
    var p = HP.profile || {};
    var body = openModal('Mein Konto',
      '<div><p><b>' + esc(p.name || 'Angemeldet') + '</b></p><p class="hp-help">' + esc(p.email || '') + (p.is_admin ? ' · Geschäftsleitung' : '') + '</p></div>' +
      '<div><h3 style="font-size:17px;margin-bottom:8px">Passwort ändern</h3>' +
      pwForm({ email: p.email, button: 'Passwort ändern' }) + '</div>' +
      '<button type="button" class="btn ghost" id="lo">Abmelden</button>');
    bindPwForm(body, function () {
      var m = body.querySelector('#pm'); m.className = 'hp-msg ok'; m.textContent = 'Dein Passwort wurde geändert.';
      body.querySelector('#pb').disabled = false;
      body.querySelector('#np1').value = ''; body.querySelector('#np2').value = '';
    });
    body.querySelector('#lo').addEventListener('click', function () {
      sb.auth.signOut().then(function () { location.hash = ''; location.reload(); });
    });
  };

  /* Aufruf der Admin-Funktion (läuft geschützt bei Supabase) */
  function adminCall(payload) {
    return sb.functions.invoke(cfg.fn, { body: payload }).then(function (r) {
      if (r.error) {
        var ctx = r.error.context;
        if (ctx && typeof ctx.json === 'function') {
          return ctx.json().then(function (j) { throw new Error((j && j.error) || 'Aktion fehlgeschlagen'); }, function () { throw new Error('Aktion fehlgeschlagen'); });
        }
        throw new Error('Die Verbindung zur Verwaltungsfunktion hat nicht geklappt. Ist sie in Supabase eingerichtet?');
      }
      if (r.data && r.data.error) throw new Error(r.data.error);
      return r.data;
    });
  }
  function refreshTeam() { HP.loaders.forEach(function (f) { f(); }); }

  function credsHtml(email, pw) {
    return '<div class="hp-creds"><span>Adresse: <b>' + esc(location.origin + location.pathname.replace(/index\.html$/, '')) + '</b></span><span>E-Mail: <code>' + esc(email) + '</code></span><span>Startpasswort: <code>' + esc(pw) + '</code></span></div>';
  }
  function credsText(name, email, pw) {
    var first = (name || '').trim().split(/\s+/)[0];
    return 'Hallo' + (first ? ' ' + first : '') + ',\nhier ist dein Zugang zur Haushaltspartner-Schulung:\n\nAdresse: ' + location.origin + location.pathname.replace(/index\.html$/, '') +
      '\nE-Mail: ' + email + '\nStartpasswort: ' + pw + '\n\nBitte lege nach der ersten Anmeldung dein eigenes Passwort fest.';
  }

  HP.openNewUser = function () {
    var body = openModal('Mitarbeiterin anlegen',
      '<form class="hp-form" id="nf" novalidate>' +
      '<div class="hp-field"><label for="nn">Vor- und Nachname</label><input id="nn" type="text" autocomplete="off" required></div>' +
      '<div class="hp-field"><label for="ne">E-Mail-Adresse</label><input id="ne" type="email" inputmode="email" autocomplete="off" autocapitalize="none" spellcheck="false" required></div>' +
      '<div class="hp-field"><label for="npw">Startpasswort</label><div class="hp-row"><input id="npw" type="text" autocomplete="off" spellcheck="false" value="' + esc(genPassword()) + '"><button type="button" class="btn ghost small" id="ng">Neu</button></div>' +
      '<span class="hp-help">Das Passwort siehst du nur jetzt. Gib es der Mitarbeiterin weiter, sie legt beim ersten Login ihr eigenes fest.</span></div>' +
      '<p class="hp-msg" id="nm" role="alert"></p>' +
      '<button class="btn" type="submit" id="nb">Konto anlegen</button></form>');
    var f = body.querySelector('#nf'), m = body.querySelector('#nm'), b = body.querySelector('#nb');
    body.querySelector('#ng').addEventListener('click', function () { body.querySelector('#npw').value = genPassword(); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = body.querySelector('#nn').value.trim(), email = body.querySelector('#ne').value.trim().toLowerCase(), pw = body.querySelector('#npw').value.trim();
      function bad(t) { m.className = 'hp-msg err'; m.textContent = t; }
      if (name.length < 2) return bad('Bitte gib den Namen ein.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad('Bitte gib eine gültige E-Mail-Adresse ein.');
      if (pw.length < 10) return bad('Das Startpasswort braucht mindestens 10 Zeichen.');
      b.disabled = true; m.className = 'hp-msg'; m.textContent = 'Konto wird angelegt …';
      adminCall({ action: 'create', name: name, email: email, password: pw }).then(function () {
        refreshTeam();
        body.innerHTML = '<div class="hp-msg ok">Das Konto für ' + esc(name) + ' ist angelegt.</div>' + credsHtml(email, pw) +
          '<div class="hp-actions"><button type="button" class="btn" id="cc">Zugangsdaten kopieren</button><button type="button" class="btn ghost" id="cn">Weitere anlegen</button></div>' +
          '<p class="hp-help">Das Passwort wird nicht noch einmal angezeigt. Kopiere es jetzt, zum Beispiel in eine WhatsApp-Nachricht.</p>';
        body.querySelector('#cc').addEventListener('click', function (ev) { copyText(credsText(name, email, pw), ev.currentTarget); });
        body.querySelector('#cn').addEventListener('click', function () { HP.openNewUser(); });
      }).catch(function (err) { b.disabled = false; bad(friendlyError(err)); });
    });
  };

  HP.openReset = function (uid, name) {
    var pw = genPassword();
    var body = openModal('Passwort neu setzen',
      '<p>Für <b>' + esc(name || 'diese Person') + '</b> wird ein neues Startpasswort vergeben. Das alte funktioniert dann nicht mehr.</p>' +
      '<div class="hp-field"><label for="rp">Neues Startpasswort</label><div class="hp-row"><input id="rp" type="text" autocomplete="off" spellcheck="false" value="' + esc(pw) + '"><button type="button" class="btn ghost small" id="rg">Neu</button></div></div>' +
      '<p class="hp-msg" id="rm" role="alert"></p>' +
      '<button class="btn" type="button" id="rb">Passwort setzen</button>');
    var m = body.querySelector('#rm'), b = body.querySelector('#rb');
    body.querySelector('#rg').addEventListener('click', function () { body.querySelector('#rp').value = genPassword(); });
    b.addEventListener('click', function () {
      var p = body.querySelector('#rp').value.trim();
      if (p.length < 10) { m.className = 'hp-msg err'; m.textContent = 'Das Passwort braucht mindestens 10 Zeichen.'; return; }
      b.disabled = true; m.className = 'hp-msg'; m.textContent = 'Wird gesetzt …';
      adminCall({ action: 'reset', user_id: uid, password: p }).then(function () {
        body.innerHTML = '<div class="hp-msg ok">Das neue Passwort ist gesetzt.</div><div class="hp-creds"><span>Neues Startpasswort: <code>' + esc(p) + '</code></span></div>' +
          '<div class="hp-actions"><button type="button" class="btn" id="cc">Passwort kopieren</button></div>' +
          '<p class="hp-help">Es wird nicht noch einmal angezeigt. Beim nächsten Login muss ein eigenes Passwort festgelegt werden.</p>';
        body.querySelector('#cc').addEventListener('click', function (ev) { copyText(p, ev.currentTarget); });
      }).catch(function (err) { b.disabled = false; m.className = 'hp-msg err'; m.textContent = friendlyError(err); });
    });
  };

  HP.openDelete = function (uid, name) {
    var body = openModal('Mitarbeiterin entfernen',
      '<p>Möchtest du <b>' + esc(name || 'diese Person') + '</b> wirklich entfernen? Das Konto und der gesamte Lernfortschritt werden <b>endgültig gelöscht</b>.</p>' +
      '<p class="hp-help">Tipp: Speichere vorher den Teilnahmenachweis über „Nachweis als CSV speichern“, falls du ihn aufbewahren musst.</p>' +
      '<p class="hp-msg" id="dm" role="alert"></p>' +
      '<div class="hp-actions"><button class="btn danger" type="button" id="db">Endgültig entfernen</button><button class="btn ghost" type="button" data-close>Abbrechen</button></div>');
    var m = body.querySelector('#dm'), b = body.querySelector('#db');
    b.addEventListener('click', function () {
      b.disabled = true; m.className = 'hp-msg'; m.textContent = 'Wird entfernt …';
      adminCall({ action: 'delete', user_id: uid }).then(function () { refreshTeam(); closeModal(); })
        .catch(function (err) { b.disabled = false; m.className = 'hp-msg err'; m.textContent = friendlyError(err); });
    });
  };

  /* ---------- Anbindung an die Schulungs-App (gleiche Schnittstelle wie vorher) ---------- */
  function toLast(v) { var t = v ? Date.parse(v) : 0; return isNaN(t) ? 0 : t; }
  function snapDoc(row) {
    return {
      exists: !!row, metadata: { fromCache: false },
      data: function () { return row ? { done: row.done || {}, ans: row.ans || {}, ws: row.ws || {}, last: toLast(row.last_active) } : undefined; }
    };
  }
  var dbCap = {
    doc: function (path) {
      var uid = path.split('/')[1];
      return {
        onSnapshot: function (cb, errCb) {
          sb.from('progress').select('done,ans,ws,last_active').eq('user_id', uid).maybeSingle().then(function (r) {
            if (r.error) { if (errCb) errCb(r.error); return; }
            cb(snapDoc(r.data));
          }, function (e) { if (errCb) errCb(e); });
          return function () {};
        },
        set: function (p) {
          return sb.from('progress').upsert({
            user_id: uid, done: p.done || {}, ans: p.ans || {}, ws: p.ws || {},
            last_active: new Date(p.last || Date.now()).toISOString()
          }).then(function (r) { if (r.error) throw r.error; });
        }
      };
    },
    collection: function () {
      return {
        onSnapshot: function (cb, errCb) {
          function load() {
            if (document.hidden && load.ran) return;
            sb.from('progress').select('user_id,done,ans,ws,last_active').then(function (r) {
              load.ran = true;
              if (r.error) { if (errCb) errCb(r.error); return; }
              cb({ docs: (r.data || []).map(function (row) {
                return { id: row.user_id, data: function () { return { done: row.done || {}, ans: row.ans || {}, ws: row.ws || {}, last: toLast(row.last_active) }; } };
              }) });
            }, function (e) { if (errCb) errCb(e); });
          }
          function force() { load.ran = false; load(); }
          HP.loaders.push(force);
          force();
          var t = setInterval(load, 30000);
          document.addEventListener('visibilitychange', function () { if (!document.hidden) force(); });
          return function () { clearInterval(t); };
        }
      };
    }
  };
  var userCap = {
    me: function () {
      var p = HP.profile || {};
      return Promise.resolve({ id: p.id, name: p.name || '', email: p.email || null, avatarUrl: avatar(p.name, p.email), isOwner: !!p.is_admin, canEdit: !!p.is_admin });
    },
    canEdit: function () { return Promise.resolve(!!(HP.profile && HP.profile.is_admin)); },
    isOwner: function () { return Promise.resolve(!!(HP.profile && HP.profile.is_admin)); },
    can: function () { return Promise.resolve(true); },
    id: function () { return Promise.resolve(HP.profile && HP.profile.id); },
    profiles: function (ids) {
      ids = [].concat(ids || []);
      var out = {};
      ids.forEach(function (i) { out[i] = { id: i, name: '', email: null, avatarUrl: avatar('?'), isMe: HP.profile && i === HP.profile.id, guest: false }; });
      if (!ids.length) return Promise.resolve(out);
      return sb.from('profiles').select('id,name,email').in('id', ids).then(function (r) {
        (r.data || []).forEach(function (p) {
          out[p.id] = { id: p.id, name: p.name || '', email: p.email || null, avatarUrl: avatar(p.name, p.email), isMe: HP.profile && p.id === HP.profile.id, guest: false };
        });
        return out;
      }, function () { return out; });
    }
  };
  var dlCap = {
    save: function (o) {
      return new Promise(function (resolve, reject) {
        try {
          var blob = (o.data instanceof Blob) ? o.data : new Blob([o.data], { type: 'text/csv;charset=utf-8' });
          var url = URL.createObjectURL(blob), a = document.createElement('a');
          a.href = url; a.download = o.filename || 'datei'; a.rel = 'noopener';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 20000);
          resolve();
        } catch (e) { reject(e); }
      });
    }
  };
  window.claude = {
    use: function (n) { return Promise.resolve({ db: dbCap, user: userCap, downloads: dlCap }[n] || null); }
  };

  /* ---------- Start ---------- */
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(new Error(src)); };
      document.body.appendChild(s);
    });
  }
  /* Inhalte liegen im geschützten Supabase-Speicher und sind nur nach der Anmeldung abrufbar */
  var BUCKET = 'inhalte';
  function loadContent() {
    return sb.storage.from(BUCKET).download('data.json').then(function (r) {
      if (r.error || !r.data) throw new Error(/not found|404/i.test(JSON.stringify(r.error || '')) ? 'missing' : 'load');
      return r.data.text();
    }).then(function (t) {
      window.SCHULUNG_DATA = JSON.parse(t);
    });
  }
  HP.getFile = function (path) {
    return sb.storage.from(BUCKET).download(path).then(function (r) { if (r.error || !r.data) throw new Error('file'); return r.data; });
  };
  var signed = {};
  HP.hydrateMedia = function (root) {
    var vids = root.querySelectorAll('video[data-src]');
    vids.forEach(function (v) {
      var src = v.getAttribute('data-src'), post = v.getAttribute('data-poster');
      function notice() { var d = v.parentNode; if (d) d.innerHTML = '<p class="hp-help">Das Video ist noch nicht verfügbar.</p>'; }
      function apply(c) {
        if (!c) { return; }
        if (!c.src) return notice();
        if (c.poster) v.setAttribute('poster', c.poster);
        if (c.src && v.getAttribute('src') !== c.src) v.setAttribute('src', c.src);
      }
      var c = signed[src];
      if (c && c.exp > Date.now()) return apply(c);
      var paths = [src].concat(post ? [post] : []);
      sb.storage.from(BUCKET).createSignedUrls(paths, 3600).then(function (r) {
        if (r.error || !r.data) return;
        var m = {}; r.data.forEach(function (x) { if (x.signedUrl) m[x.path] = x.signedUrl; });
        signed[src] = { src: m[src], poster: post ? m[post] : '', exp: Date.now() + 50 * 60 * 1000 };
        apply(signed[src]);
      });
    });
  };
  function loadApp() {
    if (started) return;
    started = true;
    gate.hidden = true; gate.innerHTML = '';
    document.getElementById('app').hidden = false;
    loadContent().then(function () { return loadScript('app.js'); }).catch(function (err) {
      started = false;
      var missing = err && err.message === 'missing';
      showGate('<div><h1>Laden nicht möglich</h1><p class="lead">' + (missing
        ? 'Die Schulungsinhalte sind noch nicht hochgeladen. Bitte melde dich bei Haushaltspartner.'
        : 'Die Schulung konnte nicht geladen werden. Prüfe dein Internet und lade die Seite neu.') + '</p></div><button class="btn" type="button" data-reload>Neu laden</button>');
    });
  }
  function start() {
    sb.auth.getSession().then(function (r) {
      if (!r.data || !r.data.session) return showLogin();
      return sb.auth.getUser().then(function (u) {
        if (u.error || !u.data || !u.data.user) { return sb.auth.signOut().then(function () { showLogin(); }); }
        var user = u.data.user;
        return sb.from('profiles').select('id,name,email,is_admin').eq('id', user.id).maybeSingle().then(function (p) {
          if (p.error || !p.data) { return sb.auth.signOut().then(function () { showLogin('Dein Zugang ist nicht (mehr) freigeschaltet. Bitte melde dich bei Haushaltspartner.'); }); }
          HP.profile = p.data;
          if (user.user_metadata && user.user_metadata.must_change) return showForcedChange(user.email);
          loadApp();
        });
      });
    }).catch(function () {
      showGate('<div><h1>Keine Verbindung</h1><p class="lead">Die Anmeldung ist gerade nicht erreichbar. Prüfe dein Internet und versuche es noch einmal.</p></div><button class="btn" type="button" data-reload>Neu laden</button>');
    });
  }
  gate.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-reload]')) location.reload(); });
  sb.auth.onAuthStateChange(function (ev) { if (ev === 'SIGNED_OUT' && started) location.reload(); });
  start();
})();
