document.addEventListener('DOMContentLoaded', () => {
  // Toast Notification Helper
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  // Modal Controller
  const modalBackdrop = document.getElementById('actionModal');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalConfirmBtn = document.getElementById('modalConfirmBtn');
  let activeModalSubmit = null;

  function openModal({ eyebrow, title, bodyHtml, confirmText = 'Done', onConfirm = null }) {
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalConfirmBtn.textContent = confirmText;
    activeModalSubmit = onConfirm;
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    activeModalSubmit = null;
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalConfirmBtn.addEventListener('click', () => {
    if (typeof activeModalSubmit === 'function') {
      activeModalSubmit();
    }
    closeModal();
  });

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  });

  // Top Nav Active Link Highlighting
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Notification Bell Button
  const notifBtn = document.getElementById('notifBtn');
  const unreadDot = document.getElementById('unreadDot');
  notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    unreadDot.style.display = 'none';
    openModal({
      eyebrow: 'LIVE ALERTS · 3 UNREAD',
      title: 'Scouting & Lobby Notifications',
      bodyHtml: `
        <div class="modal-list-item"><strong>Revenant Esports</strong> shortlisted <strong>KRONOS_IND (#DZ-8492)</strong> for Entry/IGL review.</div>
        <div class="modal-list-item"><strong>Split 4 Qualifier</strong> lobby room credentials auto-synced for <strong>19:45 IST</strong>.</div>
        <div class="modal-list-item"><strong>Orangutan Gaming</strong> opened trial slots for Hard-Zone IGLs.</div>
      `,
      confirmText: 'Mark All Read'
    });
  });

  // Player Identity Pill & Dropdown Menu Buttons
  const pillBtn = document.getElementById('playerPillBtn');
  const dropdown = document.getElementById('playerDropdown');
  const pillIgn = document.getElementById('pillIgn');
  const pillAvatar = document.getElementById('pillAvatar');

  pillBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle('open');
    pillBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', () => {
    dropdown.classList.remove('open');
    pillBtn.setAttribute('aria-expanded', 'false');
  });

  document.querySelectorAll('[data-menu]').forEach((item) => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = item.dataset.menu;
      dropdown.classList.remove('open');
      pillBtn.setAttribute('aria-expanded', 'false');

      if (action === 'profile') {
        openModal({
          eyebrow: 'ATHLETE DOSSIER · #DZ-8492',
          title: `My Profile — ${pillIgn.textContent}`,
          bodyHtml: `
            <div class="modal-list-item"><strong>Role:</strong> In-Game Leader (IGL) · <strong>Tier:</strong> Conqueror (2,480 ELO)</div>
            <div class="modal-list-item"><strong>Verified Stats:</strong> 4.82 F/D Ratio · 742 Avg Damage · 19 MVPs</div>
          `
        });
      } else if (action === 'tournaments') {
        document.getElementById('tournaments').scrollIntoView({ behavior: 'smooth' });
        showToast('JUMPED TO ACTIVE TOURNAMENTS');
      } else if (action === 'achievements') {
        openModal({
          eyebrow: 'VERIFIED HONORS',
          title: 'My Achievements',
          bodyHtml: `
            <div class="modal-list-item">🏆 <strong>S03 Regional Finals MVP</strong> — Top IGL Rotation Efficiency</div>
            <div class="modal-list-item">⚡ <strong>1,000+ Verified Finishes</strong> — Audited Match Telemetry</div>
          `
        });
      } else if (action === 'clips') {
        openModal({
          eyebrow: 'VOD LIBRARY',
          title: 'My Highlight Clips',
          bodyHtml: `
            <div class="modal-list-item">▶ <strong>1v4 Pochinki Compound Clutch</strong> (0:28 · Scrim #412)</div>
            <div class="modal-list-item">▶ <strong>Zone 6 IGL Rotation & Wipe</strong> (0:42 · Qualifier)</div>
          `
        });
      } else if (action === 'team') {
        document.getElementById('community').scrollIntoView({ behavior: 'smooth' });
        showToast('OPENED ROSTER & LFT BUILDER');
      } else if (action === 'messages') {
        document.getElementById('msgBadge').textContent = '0';
        openModal({
          eyebrow: 'SCOUT & SQUAD INBOX',
          title: 'Direct Messages',
          bodyHtml: `
            <div class="modal-list-item"><strong>Revenant Scout Lead:</strong> "Can your squad scrim at 20:00 IST tomorrow?"</div>
            <div class="modal-list-item"><strong>VEX_BLITZ (#DZ-3109):</strong> "Drop codes are locked in for Erangel."</div>
          `
        });
      } else if (action === 'settings') {
        openModal({
          eyebrow: 'IDENTITY PREFERENCES',
          title: 'Update In-Game Name (IGN)',
          bodyHtml: `
            <label for="ignInput" class="mono-label">DISPLAY IGN</label>
            <input id="ignInput" class="modal-input" type="text" value="${pillIgn.textContent}" maxlength="18" />
          `,
          confirmText: 'Save IGN',
          onConfirm: () => {
            const val = document.getElementById('ignInput').value.trim().toUpperCase();
            if (val) {
              pillIgn.textContent = val;
              pillAvatar.textContent = val.slice(0, 2);
              showToast(`UPDATED IGN TO ${val}`);
            }
          }
        });
      } else if (action === 'logout') {
        showToast('SESSION LOCKED — SIGNED OUT OF #DZ-8492');
      }
    });
  });

  // Hero Action Buttons
  let filledSlots = 58;
  const maxSlots = 64;
  const slotCounterText = document.getElementById('slotCounterText');
  const slotProgressBar = document.getElementById('slotProgressBar');
  const quickRegisterBtn = document.getElementById('quickRegisterBtn');
  const joinTournamentBtn = document.getElementById('joinTournamentBtn');

  function handleRegister() {
    if (!quickRegisterBtn.disabled && filledSlots < maxSlots) {
      filledSlots += 1;
      const pct = ((filledSlots / maxSlots) * 100).toFixed(1);
      slotCounterText.textContent = `${filledSlots} / ${maxSlots} SLOTS FILLED`;
      slotProgressBar.style.width = `${pct}%`;
      quickRegisterBtn.textContent = 'Squad Registered ✓';
      quickRegisterBtn.disabled = true;
      showToast('SQUAD #DZ-8492 REGISTERED FOR SPLIT 4 QUALIFIER');
    } else if (quickRegisterBtn.disabled) {
      showToast('SQUAD ALREADY REGISTERED FOR SPLIT 4');
    } else {
      showToast('QUALIFIER LOBBY FULL — JOIN WAITLIST');
    }
  }

  quickRegisterBtn.addEventListener('click', handleRegister);
  joinTournamentBtn.addEventListener('click', () => {
    document.getElementById('tournaments').scrollIntoView({ behavior: 'smooth' });
    handleRegister();
  });

  document.getElementById('explorePlayersBtn').addEventListener('click', () => {
    document.getElementById('leaderboard').scrollIntoView({ behavior: 'smooth' });
    showToast('FILTERING VERIFIED BGMI ATHLETES');
  });

  // Module 1: Copy Room Credentials Button
  document.getElementById('copyLobbyBtn').addEventListener('click', () => {
    const roomId = document.getElementById('roomIdCode').textContent;
    const pass = document.getElementById('passcodeCode').textContent;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`Room ID: ${roomId} | Pass: ${pass}`).catch(() => {});
    }
    showToast(`COPIED ROOM ${roomId} / PASS ${pass}`);
  });

  // Module 3: Skill-Based Leaderboard Role Filtering
  const leaderboardData = [
    { rank: '01', ign: 'KRONOS_IND', uid: '#DZ-8492', role: 'IGL', kd: '4.82', elo: '2,480' },
    { rank: '02', ign: 'VEX_BLITZ', uid: '#DZ-3109', role: 'ASSAULTER', kd: '5.34', elo: '2,455' },
    { rank: '03', ign: 'ZERO_SCOPE', uid: '#DZ-7741', role: 'SNIPER', kd: '4.61', elo: '2,410' },
    { rank: '04', ign: 'RYZEN_GOD', uid: '#DZ-1920', role: 'ASSAULTER', kd: '5.12', elo: '2,390' }
  ];

  const leaderboardBody = document.getElementById('leaderboardBody');
  const filterButtons = document.querySelectorAll('.filter-pill');

  function renderLeaderboard(filterRole) {
    const filtered = filterRole === 'ALL'
      ? leaderboardData
      : leaderboardData.filter((p) => p.role === filterRole);

    leaderboardBody.innerHTML = filtered.map((p) => `
      <tr>
        <td class="mono">${p.rank}</td>
        <td><strong>${p.ign}</strong> <span class="mono-label" style="display:inline;">${p.uid}</span></td>
        <td><span class="module-tag">${p.role}</span></td>
        <td class="mono">${p.kd}</td>
        <td class="mono highlight-blue">${p.elo}</td>
      </tr>
    `).join('');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderLeaderboard(btn.dataset.role);
      showToast(`LEADERBOARD FILTER: ${btn.dataset.role}`);
    });
  });

  renderLeaderboard('ALL');

  // Module 4: Highlight Clips Preview Modal
  document.querySelectorAll('.clip-card').forEach((card) => {
    card.addEventListener('click', () => {
      openModal({
        eyebrow: 'VERIFIED VOD REPLAY',
        title: card.dataset.clipTitle,
        bodyHtml: `
          <div class="modal-list-item"><strong>Telemetry Tag:</strong> ${card.dataset.clipMeta}</div>
          <div class="modal-list-item"><strong>Frame &amp; Hit-Reg Check:</strong> Verified 60 FPS tournament lobby capture attached to player dossier.</div>
        `,
        confirmText: 'Close Replay'
      });
    });
  });

  // Module 5: Roster LFT Invite Button
  const inviteSniperBtn = document.getElementById('inviteSniperBtn');
  const sniperSlotRow = document.getElementById('sniperSlotRow');
  const sniperSlotText = document.getElementById('sniperSlotText');

  inviteSniperBtn.addEventListener('click', () => {
    openModal({
      eyebrow: 'ROSTER RECRUITMENT',
      title: 'Invite Sniper to Active Squad',
      bodyHtml: `
        <label for="sniperIgnInput" class="mono-label">PLAYER IGN OR DROPZONE UID</label>
        <input id="sniperIgnInput" class="modal-input" type="text" value="ZERO_SCOPE (#DZ-7741)" />
      `,
      confirmText: 'Send Squad Invite',
      onConfirm: () => {
        const candidate = document.getElementById('sniperIgnInput').value.trim() || 'ZERO_SCOPE (#DZ-7741)';
        sniperSlotRow.classList.add('filled-invite');
        sniperSlotText.textContent = candidate.toUpperCase();
        inviteSniperBtn.textContent = 'INVITED ✓';
        showToast(`SQUAD INVITE SENT TO ${candidate.toUpperCase()}`);
      }
    });
  });

  // Module 6: Org Scouting Action Buttons
  document.querySelectorAll('.scout-action-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const org = btn.dataset.org;
      const isApplied = btn.classList.toggle('applied');
      if (isApplied) {
        btn.textContent = btn.dataset.applied;
        showToast(`TRIAL INTEREST SUBMITTED TO ${org}`);
      } else {
        btn.textContent = btn.dataset.default;
        showToast(`UPDATED STATUS FOR ${org}`);
      }
    });
  });
});
