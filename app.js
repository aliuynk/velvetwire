(function () {
  'use strict';

  const GUMROAD_PRODUCT_ID = '7mf56PAWa3YP1tIZUfzs8A==';
  const GUMROAD_CHECKOUT_URL = 'https://tomris.gumroad.com/l/kowoim';
  const STORAGE_KEY = 'velvetwire_state_v1';

  let lang = 'en';
  let mode = 'host';
  let roomCode = String(Math.floor(1000 + Math.random() * 9000));
  let selectedSeat = 1;
  let selectedAct = 'act1';
  let hostUnlocked = false;
  let guestUnlockedRoom = '';
  let faceDownActive = false;

  function deriveTablePass(code) {
    let hash = 5381;
    const raw = `VW2026:${String(code).trim()}`;
    for (let i = 0; i < raw.length; i++) {
      hash = ((hash << 5) + hash + raw.charCodeAt(i)) >>> 0;
    }
    return `VW${hash.toString(36).toUpperCase().slice(0, 4).padStart(4, '7')}`;
  }

  function playCueSound(kind) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      const tone = (freq, start, dur, type = 'sine', gainVal = 0.14) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(gainVal, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur);
      };

      if (kind === 'thunder') {
        tone(95, 0, 0.7, 'sawtooth', 0.18);
        tone(68, 0.15, 0.9, 'triangle', 0.2);
      } else if (kind === 'wiretap') {
        tone(880, 0, 0.11, 'square', 0.08);
        tone(1174, 0.14, 0.12, 'square', 0.08);
        tone(659, 0.29, 0.25, 'sine', 0.11);
      } else {
        tone(523.25, 0, 0.45, 'sine', 0.12);
        tone(659.25, 0.18, 0.55, 'sine', 0.12);
      }
      if (navigator.vibrate) navigator.vibrate([120, 70, 120]);
    } catch {
      // Ignore audio gesture blocks
    }
  }

  function saveLocal() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ lang, roomCode, hostUnlocked, guestUnlockedRoom })
      );
    } catch {}
  }

  function loadLocal() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (raw.lang === 'tr' || raw.lang === 'en') lang = raw.lang;
      if (raw.roomCode) roomCode = raw.roomCode;
      if (raw.hostUnlocked) hostUnlocked = true;
      if (raw.guestUnlockedRoom) guestUnlockedRoom = raw.guestUnlockedRoom;
    } catch {}

    const params = new URLSearchParams(location.search);
    if (params.get('lang') === 'tr' || params.get('lang') === 'en') {
      lang = params.get('lang');
    }
    if (params.get('room')) {
      roomCode = params.get('room').trim().slice(0, 6);
    }
    if (params.get('seat')) {
      const s = Number(params.get('seat'));
      if (s >= 1 && s <= 6) {
        selectedSeat = s;
        mode = 'guest';
      }
    }
  }

  function render() {
    const story = window.VELVETWIRE_STORY[lang];
    document.documentElement.lang = lang;
    document.getElementById('storyTitle').textContent = story.title;
    document.getElementById('storySubtitle').textContent = story.subtitle;
    document.getElementById('settingText').textContent = story.setting;
    document.getElementById('roomCodeDisplay').textContent = roomCode;
    document.getElementById('guestRoomInput').value = roomCode;
    document.getElementById('buyHostPassLink').href = GUMROAD_CHECKOUT_URL;

    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });

    document.getElementById('modeHostBtn').setAttribute('aria-pressed', String(mode === 'host'));
    document.getElementById('modeGuestBtn').setAttribute('aria-pressed', String(mode === 'guest'));
    document.getElementById('hostPanel').hidden = mode !== 'host';
    document.getElementById('guestPanel').hidden = mode !== 'guest';

    // Seat share links
    const linksGrid = document.getElementById('seatLinksGrid');
    linksGrid.innerHTML = '';
    story.roles.forEach((r) => {
      const a = document.createElement('a');
      a.className = 'seat-link';
      const base = `${location.origin}${location.pathname}?room=${encodeURIComponent(roomCode)}&seat=${r.id}&lang=${lang}`;
      a.href = base;
      a.target = '_blank';
      a.textContent = `${lang === 'tr' ? 'Koltuk' : 'Seat'} ${r.id}: ${r.name}`;
      linksGrid.appendChild(a);
    });

    // Acts
    const actsContainer = document.getElementById('actsContainer');
    actsContainer.innerHTML = '';
    story.acts.forEach((act) => {
      const locked = !act.free && !hostUnlocked;
      const card = document.createElement('div');
      card.className = 'act-card';
      const head = document.createElement('div');
      head.className = 'card-row';
      const title = document.createElement('strong');
      title.textContent = act.label;
      const cueBtn = document.createElement('button');
      cueBtn.type = 'button';
      cueBtn.className = 'btn btn-sm ' + (locked ? 'btn-outline' : 'btn-primary');
      cueBtn.textContent = locked
        ? (lang === 'tr' ? '🔒 Kilitli' : '🔒 Locked')
        : (lang === 'tr' ? '🔊 Sesi Çal' : '🔊 Play Table Cue');
      cueBtn.addEventListener('click', () => {
        if (locked) {
          document.getElementById('hostLicenseInput').focus();
          return;
        }
        playCueSound(act.cueSound);
      });
      head.append(title, cueBtn);
      const p = document.createElement('p');
      p.className = 'prose';
      p.textContent = locked
        ? (lang === 'tr' ? 'Host Pass ($12) ile açılır — aşağıya lisans anahtarını girin.' : 'Unlocks with $12 Host Pass below.')
        : act.hostRead;
      card.append(head, p);
      actsContainer.appendChild(card);
    });

    document.getElementById('hostTierBadge').textContent = hostUnlocked
      ? (lang === 'tr' ? 'MASA AÇIK ✓' : 'TABLE UNLOCKED ✓')
      : (lang === 'tr' ? '1. PERDE ÜCRETSİZ' : 'ACT I FREE');

    document.getElementById('revealCard').hidden = !hostUnlocked;
    document.getElementById('revealTitle').textContent = story.reveal.title;
    document.getElementById('revealSummary').textContent = story.reveal.summary;
    if (hostUnlocked) {
      document.getElementById('tablePassBox').hidden = false;
      document.getElementById('tablePassCode').textContent = deriveTablePass(roomCode);
    }

    // Guest panel
    const seatSelect = document.getElementById('guestSeatSelect');
    if (seatSelect.options.length !== story.roles.length) {
      seatSelect.innerHTML = '';
      story.roles.forEach((r) => {
        const opt = document.createElement('option');
        opt.value = String(r.id);
        opt.textContent = `${r.id}. ${r.name} — ${r.title}`;
        seatSelect.appendChild(opt);
      });
    } else {
      story.roles.forEach((r, i) => {
        seatSelect.options[i].textContent = `${r.id}. ${r.name} — ${r.title}`;
      });
    }
    seatSelect.value = String(selectedSeat);

    const role = story.roles.find((r) => r.id === selectedSeat) || story.roles[0];
    document.getElementById('roleBadge').textContent = role.badge;
    document.getElementById('roleName').textContent = role.name;
    document.getElementById('roleTitle').textContent = role.title;
    document.getElementById('rolePublic').textContent = role.publicBio;
    document.getElementById('roleSecret').textContent = role.secretDossier;
    document.getElementById('roleAlibi').textContent = role.alibi;

    const isGuestTableOpen = hostUnlocked || guestUnlockedRoom === deriveTablePass(roomCode);
    document.querySelectorAll('.act-chip').forEach((chip) => {
      const actKey = chip.dataset.act;
      chip.setAttribute('aria-pressed', String(actKey === selectedAct));
      if (actKey === 'act2') chip.textContent = isGuestTableOpen ? 'Act II ✓' : 'Act II 🔒';
      if (actKey === 'act3') chip.textContent = isGuestTableOpen ? 'Act III ✓' : 'Act III 🔒';
    });

    const needsPass = selectedAct !== 'act1' && !isGuestTableOpen;
    document.getElementById('guestPassForm').hidden = !needsPass;
    document.getElementById('guestClueBox').textContent = needsPass
      ? (lang === 'tr'
          ? '2. ve 3. Perde için masadaki ev sahibinden 6 haneli Masa Kodunu alın.'
          : 'Ask your Host for the 6-character Guest Table Pass to reveal Acts II & III.')
      : role.clues[selectedAct];
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadLocal();
    render();

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        lang = btn.dataset.lang;
        saveLocal();
        render();
      });
    });

    document.getElementById('modeHostBtn').addEventListener('click', () => {
      mode = 'host';
      render();
    });
    document.getElementById('modeGuestBtn').addEventListener('click', () => {
      mode = 'guest';
      render();
    });
    document.getElementById('newRoomBtn').addEventListener('click', () => {
      roomCode = String(Math.floor(1000 + Math.random() * 9000));
      saveLocal();
      render();
    });
    document.getElementById('guestRoomInput').addEventListener('input', (e) => {
      roomCode = e.target.value.trim().toUpperCase() || '4829';
      saveLocal();
      render();
    });
    document.getElementById('guestSeatSelect').addEventListener('change', (e) => {
      selectedSeat = Number(e.target.value) || 1;
      render();
    });
    document.querySelectorAll('.act-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        selectedAct = chip.dataset.act;
        playCueSound('wiretap');
        render();
      });
    });
    document.getElementById('faceDownToggleBtn').addEventListener('click', (e) => {
      faceDownActive = !faceDownActive;
      e.target.textContent = faceDownActive
        ? (lang === 'tr' ? '✓ Telefon Ters Modu Açık (Ses + Titreşim Hazır)' : '✓ Face-Down Wiretap Armed (Chime + Buzz Ready)')
        : (lang === 'tr' ? 'Telefon Ters Modunu Aç (Ses + Titreşim)' : 'Enable Face-Down Wiretap Mode (Chime + Buzz)');
      playCueSound('chime');
    });
    document.getElementById('revealBtn').addEventListener('click', () => {
      const box = document.getElementById('revealContent');
      box.hidden = !box.hidden;
      playCueSound('thunder');
    });

    document.getElementById('guestPassForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('guestPassInput').value.trim().toUpperCase();
      if (val === deriveTablePass(roomCode)) {
        guestUnlockedRoom = val;
        saveLocal();
        playCueSound('chime');
        render();
      }
    });

    document.getElementById('hostLicenseForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const key = document.getElementById('hostLicenseInput').value.trim();
      const st = document.getElementById('hostLicenseStatus');
      st.textContent = 'Verifying Host Pass...';
      try {
        const body = new URLSearchParams();
        body.set('product_id', GUMROAD_PRODUCT_ID);
        body.set('license_key', key);
        body.set('increment_uses_count', 'true');
        const res = await fetch('https://api.gumroad.com/v2/licenses/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString()
        });
        const data = await res.json();
        if (data?.success && !data.purchase?.refunded) {
          hostUnlocked = true;
          saveLocal();
          playCueSound('chime');
          st.textContent = 'Host Pass verified! Acts II, III & Final Reveal unlocked.';
          render();
        } else {
          st.textContent = data?.message || 'Invalid license key.';
        }
      } catch {
        st.textContent = 'Network error checking Gumroad license.';
      }
    });
  });
})();
