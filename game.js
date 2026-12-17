(function () {
  const SAVE_KEY = 'horizonte_zero_save_v1';
  const ARENA_W = 720;
  const ARENA_H = 440;
  const PLAYER_SIZE = 20;

  const ATK_STEPS = [6, 14, 24, 38, 58, 86, 125, 180, 245, 330, 440, 580];
  const HP_STEPS = [4, 7, 10, 13, 16, 20, 24];
  const CADENCE_STEPS = [
    { shots: 1, fireCd: 0.28 },
    { shots: 2, fireCd: 0.23 },
    { shots: 2, fireCd: 0.185 },
    { shots: 3, fireCd: 0.18 },
    { shots: 3, fireCd: 0.15 },
    { shots: 4, fireCd: 0.15 },
    { shots: 4, fireCd: 0.125 }
  ];
  const DASH_STEPS = [
    { moveSpeed: 200, dashCd: 1.65, dashInvuln: 0.20 },
    { moveSpeed: 224, dashCd: 1.25, dashInvuln: 0.23 },
    { moveSpeed: 246, dashCd: 0.95, dashInvuln: 0.26 },
    { moveSpeed: 266, dashCd: 0.75, dashInvuln: 0.29 },
    { moveSpeed: 284, dashCd: 0.62, dashInvuln: 0.31 },
    { moveSpeed: 305, dashCd: 0.48, dashInvuln: 0.34 }
  ];
  const ULT_STEPS = [
    { unlocked: false, radius: 0, mult: 0, charge: 0 },
    { unlocked: true, radius: 175, mult: 2.8, charge: 2.4 },
    { unlocked: true, radius: 200, mult: 3.4, charge: 2.8 },
    { unlocked: true, radius: 225, mult: 4.0, charge: 3.2 },
    { unlocked: true, radius: 255, mult: 4.7, charge: 3.6 },
    { unlocked: true, radius: 300, mult: 5.5, charge: 4.2 }
  ];

  function defaultState() {
    return {
      learnedTopics: {}, // { 1: true, 2: true, ... }
      unlockedBoss: 1,   // 1..33
      defeated: {},      // { 1: true, ... }
      seenPre: {},       // { 1: true, ... }
      selectedBoss: 1,
      activeTab: 'campaign',
      autoFire: false,
      crt: true
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        learnedTopics: { ...(parsed.learnedTopics || {}) },
        defeated: { ...(parsed.defeated || {}) },
        seenPre: { ...(parsed.seenPre || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let toastTimeout = null;

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  // Deterministic auto-upgrades derived strictly from learned React topics.
  // Passing maxTopicId caps combat stats to that boss's tier so earlier bosses stay genuinely challenging!
  function getPlayerStats(maxTopicId = 999) {
    let atkLv = 0;
    let hpLv = 0;
    let cadLv = 0;
    let dashLv = 0;
    let ultLv = 0;

    window.REACT_CURRICULUM.forEach((t) => {
      if (t.id <= maxTopicId && state.learnedTopics[t.id]) {
        if (t.upgradeType === 'atk') atkLv++;
        else if (t.upgradeType === 'hp') hpLv++;
        else if (t.upgradeType === 'cadence') cadLv++;
        else if (t.upgradeType === 'dash') dashLv++;
        else if (t.upgradeType === 'ult') ultLv++;
      }
    });

    const atk = ATK_STEPS[Math.min(atkLv, ATK_STEPS.length - 1)];
    const maxHp = HP_STEPS[Math.min(hpLv, HP_STEPS.length - 1)];
    const cad = CADENCE_STEPS[Math.min(cadLv, CADENCE_STEPS.length - 1)];
    const dash = DASH_STEPS[Math.min(dashLv, DASH_STEPS.length - 1)];
    const ult = ULT_STEPS[Math.min(ultLv, ULT_STEPS.length - 1)];

    const shotDmgMult = cad.shots === 1 ? 1.0 : cad.shots === 2 ? 0.72 : cad.shots === 3 ? 0.58 : 0.50;
    const bulletDmg = Math.max(1, Math.round(atk * shotDmgMult));

    return {
      atk,
      atkLv,
      bulletDmg,
      maxHp,
      hpLv,
      shots: cad.shots,
      fireCd: cad.fireCd,
      cadLv,
      critChance: 0.08 + (atkLv >= 8 ? 0.08 : atkLv * 0.008),
      moveSpeed: dash.moveSpeed,
      dashCd: dash.dashCd,
      dashInvuln: dash.dashInvuln,
      dashLv,
      ultUnlocked: ult.unlocked,
      ultLv,
      ultRadius: ult.radius,
      ultDamage: Math.round(atk * ult.mult + 30),
      ultChargePerHit: ult.charge
    };
  }

  function countLearned(onlyMain = false) {
    return window.REACT_CURRICULUM.filter((t) => (!onlyMain || !t.isExtra) && state.learnedTopics[t.id]).length;
  }

  function countDefeated(onlyExtra = false) {
    return window.BOSS_ROSTER.filter((b) => (onlyExtra ? b.isExtra : !b.isExtra) && state.defeated[b.id]).length;
  }

  // DOM Elements
  const el = {
    crtOverlay: document.getElementById('crtOverlay'),
    hdrStudies: document.getElementById('hdrStudies'),
    hdrBosses: document.getElementById('hdrBosses'),
    pillExtras: document.getElementById('pillExtras'),
    hdrExtras: document.getElementById('hdrExtras'),
    btnSound: document.getElementById('btnSound'),
    btnCrt: document.getElementById('btnCrt'),
    stageTabs: document.getElementById('stageTabs'),
    tabBtnCampaign: document.getElementById('tabBtnCampaign'),
    tabBtnPlan: document.getElementById('tabBtnPlan'),
    tabBtnStory: document.getElementById('tabBtnStory'),
    paneCampaign: document.getElementById('paneCampaign'),
    panePlan: document.getElementById('panePlan'),
    paneStory: document.getElementById('paneStory'),
    premiseText: document.getElementById('premiseText'),
    bossPreviewCanvas: document.getElementById('bossPreviewCanvas'),
    previewName: document.getElementById('previewName'),
    previewTag: document.getElementById('previewTag'),
    previewDesc: document.getElementById('previewDesc'),
    previewHp: document.getElementById('previewHp'),
    previewArmor: document.getElementById('previewArmor'),
    previewDmg: document.getElementById('previewDmg'),
    previewKey: document.getElementById('previewKey'),
    previewWarning: document.getElementById('previewWarning'),
    btnFight: document.getElementById('btnFight'),
    bossGridMain: document.getElementById('bossGridMain'),
    bossGridExtra: document.getElementById('bossGridExtra'),
    extraSectionLabel: document.getElementById('extraSectionLabel'),
    planProgressLabel: document.getElementById('planProgressLabel'),
    planProgressFill: document.getElementById('planProgressFill'),
    planDaysList: document.getElementById('planDaysList'),
    storyLogList: document.getElementById('storyLogList'),
    battleView: document.getElementById('battleView'),
    gameCanvas: document.getElementById('gameCanvas'),
    hudHearts: document.getElementById('hudHearts'),
    hudUltFill: document.getElementById('hudUltFill'),
    hudUltPct: document.getElementById('hudUltPct'),
    hudDashFill: document.getElementById('hudDashFill'),
    chkAutoFire: document.getElementById('chkAutoFire'),
    hudBossName: document.getElementById('hudBossName'),
    hudBossPhase: document.getElementById('hudBossPhase'),
    hudBossHpFill: document.getElementById('hudBossHpFill'),
    hudBossHpText: document.getElementById('hudBossHpText'),
    btnRetreat: document.getElementById('btnRetreat'),
    dialogueOverlay: document.getElementById('dialogueOverlay'),
    dialogueBox: document.getElementById('dialogueBox'),
    dialoguePortrait: document.getElementById('dialoguePortrait'),
    dialoguePhaseTag: document.getElementById('dialoguePhaseTag'),
    dialogueSpeaker: document.getElementById('dialogueSpeaker'),
    dialogueText: document.getElementById('dialogueText'),
    dialogueStep: document.getElementById('dialogueStep'),
    btnNextDialogue: document.getElementById('btnNextDialogue'),
    btnSkipDialogue: document.getElementById('btnSkipDialogue'),
    battleOverlay: document.getElementById('battleOverlay'),
    overlayCard: document.getElementById('overlayCard'),
    overlayTitle: document.getElementById('overlayTitle'),
    overlayText: document.getElementById('overlayText'),
    overlayStats: document.getElementById('overlayStats'),
    btnOverlayRetry: document.getElementById('btnOverlayRetry'),
    btnOverlayHub: document.getElementById('btnOverlayHub'),
    statAtk: document.getElementById('statAtk'),
    statHp: document.getElementById('statHp'),
    statShots: document.getElementById('statShots'),
    statDash: document.getElementById('statDash'),
    statUlt: document.getElementById('statUlt'),
    boxStatAtk: document.getElementById('boxStatAtk'),
    boxStatHp: document.getElementById('boxStatHp'),
    boxStatShots: document.getElementById('boxStatShots'),
    boxStatDash: document.getElementById('boxStatDash'),
    boxStatUlt: document.getElementById('boxStatUlt'),
    autoUpToast: document.getElementById('autoUpToast'),
    nextStudyBadge: document.getElementById('nextStudyBadge'),
    studyBoxTitle: document.getElementById('studyBoxTitle'),
    studyBoxDesc: document.getElementById('studyBoxDesc'),
    studyRewardPreview: document.getElementById('studyRewardPreview'),
    btnCompleteNextTopic: document.getElementById('btnCompleteNextTopic'),
    btnGoToPlan: document.getElementById('btnGoToPlan'),
    btnExportSave: document.getElementById('btnExportSave'),
    btnImportSave: document.getElementById('btnImportSave'),
    fileImportSave: document.getElementById('fileImportSave'),
    btnResetSave: document.getElementById('btnResetSave')
  };

  // ==========================================================
  // 8-BIT SPACESHIP & PORTRAIT DELEGATION (sprites.js)
  // ==========================================================
  function drawBossSprite(ctx, def, cx, cy, size, time, enraged, hitFlash, angle = Math.PI) {
    window.pixelSprites.drawBossShip(ctx, def, cx, cy, size, time, enraged, hitFlash, angle);
  }

  // ==========================================================
  // UI TABS, CAMPAIGN, STUDY PLAN & SPOILER-FREE LOGBOOK
  // ==========================================================
  function switchTab(tabName) {
    state.activeTab = tabName;
    saveState();

    el.tabBtnCampaign.classList.toggle('active', tabName === 'campaign');
    el.tabBtnPlan.classList.toggle('active', tabName === 'plan');
    el.tabBtnStory.classList.toggle('active', tabName === 'story');

    if (battle) return;

    el.paneCampaign.classList.toggle('hidden', tabName !== 'campaign');
    el.panePlan.classList.toggle('hidden', tabName !== 'plan');
    el.paneStory.classList.toggle('hidden', tabName !== 'story');
  }

  function flashStatBox(statKey) {
    const map = {
      atk: el.boxStatAtk,
      hp: el.boxStatHp,
      cadence: el.boxStatShots,
      dash: el.boxStatDash,
      ult: el.boxStatUlt
    };
    const box = map[statKey];
    if (!box) return;
    box.classList.add('flash');
    setTimeout(() => box.classList.remove('flash'), 1200);
  }

  function showAutoUpToast(msg) {
    el.autoUpToast.textContent = msg;
    el.autoUpToast.classList.remove('hidden');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.autoUpToast.classList.add('hidden'), 4500);
  }

  function toggleTopicLearned(topicId) {
    const topic = window.REACT_CURRICULUM.find((t) => t.id === topicId);
    if (!topic) return;

    const wasLearned = !!state.learnedTopics[topicId];
    if (wasLearned) {
      delete state.learnedTopics[topicId];
      window.retroAudio.uiClick();
      showAutoUpToast(`Tópico #${topicId} desmarcado.`);
    } else {
      state.learnedTopics[topicId] = true;
      window.retroAudio.upgrade();
      flashStatBox(topic.upgradeType);
      showAutoUpToast(`⚡ UP AUTOMÁTICO: ${topic.upgradeLabel} (${topic.upgradeEffect})!`);
    }
    saveState();
    renderAllUI();
  }

  function renderAllUI() {
    const stats = getPlayerStats();
    const mainLearned = countLearned(true);
    const totalLearned = countLearned(false);
    const mainDefeated = countDefeated(false);
    const extraDefeated = countDefeated(true);
    const extrasUnlocked = !!state.defeated[26];

    el.premiseText.textContent = window.STORY_META.premise;
    el.hdrStudies.textContent = extrasUnlocked ? `${totalLearned}/33` : `${mainLearned}/26`;
    el.hdrBosses.textContent = `${mainDefeated}/26`;
    el.pillExtras.classList.toggle('hidden', !extrasUnlocked);
    el.hdrExtras.textContent = `${extraDefeated}/7`;

    el.statAtk.textContent = `${stats.atk}`;
    el.statHp.textContent = `${stats.maxHp} ❤`;
    el.statShots.textContent = `${stats.shots}x (${Math.round(1 / stats.fireCd)}/s)`;
    el.statDash.textContent = `${stats.dashCd.toFixed(2)}s`;
    el.statUlt.textContent = stats.ultUnlocked
      ? `💥 OVERDRIVE NV.${stats.ultLv}`
      : '🔒 BLOQUEADO (TÓPICO 8)';

    el.chkAutoFire.checked = !!state.autoFire;
    el.crtOverlay.classList.toggle('off', !state.crt);

    switchTab(state.activeTab);
    renderBossGrids();
    renderBossPreview();
    renderNextStudyCard();
    renderStudyPlan();
    renderStoryLog();
  }

  function renderBossGrids() {
    el.bossGridMain.innerHTML = '';
    el.bossGridExtra.innerHTML = '';

    const extrasUnlocked = !!state.defeated[26];
    el.extraSectionLabel.textContent = extrasUnlocked
      ? '🌌 MODO EXTRA — OS 7 PROTOCOLOS DO VAZIO (DESBLOQUEADO!)'
      : '🌌 MODO EXTRA — 7 PROTOCOLOS OCULTOS (DESBLOQUEIA APÓS O CHEFE 26)';

    window.BOSS_ROSTER.forEach((b) => {
      const unlocked = b.id <= state.unlockedBoss && (!b.isExtra || extrasUnlocked);
      const defeated = !!state.defeated[b.id];
      const selected = state.selectedBoss === b.id;
      const studied = !!state.learnedTopics[b.id];

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'boss-card';
      if (!unlocked) card.classList.add('locked');
      if (defeated) card.classList.add('defeated');
      if (selected) card.classList.add('selected');

      const numStr = String(b.id).padStart(2, '0');
      // STRICT ANTI-SPOILER: Never show locked boss names, colors, or roles!
      const displayName = unlocked ? b.name : '???';
      const swatchStyle = unlocked ? `background:${b.color};` : 'background:#16192b;';
      const swatchInner = unlocked ? '' : '?';

      const statusText = defeated
        ? '✓ VENCIDO'
        : !unlocked
          ? '🔒 OCULTO'
          : studied
            ? '⚔ PRONTO'
            : `⚠ TÓP.${numStr}`;
      const statusCls = defeated ? 'ok' : !unlocked ? 'lock' : studied ? 'next' : 'red';

      card.innerHTML = `
        <span class="boss-card-num">CHEFE ${numStr}</span>
        <div class="boss-swatch" style="${swatchStyle}">${swatchInner}</div>
        <span class="boss-card-name">${displayName}</span>
        <span class="boss-card-status ${statusCls}">${statusText}</span>
      `;

      if (unlocked) {
        card.addEventListener('click', () => {
          window.retroAudio.uiClick();
          state.selectedBoss = b.id;
          saveState();
          renderBossGrids();
          renderBossPreview();
        });
      }

      if (b.isExtra) el.bossGridExtra.appendChild(card);
      else el.bossGridMain.appendChild(card);
    });
  }

  function renderBossPreview() {
    const boss = window.BOSS_ROSTER.find((b) => b.id === state.selectedBoss) || window.BOSS_ROSTER[0];
    const topic = window.REACT_CURRICULUM.find((t) => t.id === boss.id);
    const defeated = !!state.defeated[boss.id];
    const studied = !!state.learnedTopics[boss.id];

    const pCtx = el.bossPreviewCanvas.getContext('2d');
    pCtx.clearRect(0, 0, 72, 72);
    drawBossSprite(pCtx, boss, 38, 36, Math.min(44, boss.size + 2), 0.5, !studied, 0, -Math.PI * 0.25);

    const numStr = String(boss.id).padStart(2, '0');
    el.previewName.textContent = `CHEFE ${numStr}: ${boss.name}`;
    el.previewTag.textContent = defeated ? 'DERROTADO (REJOGAR)' : boss.act;
    el.previewTag.className = defeated ? 'tag defeated' : 'tag';
    el.previewDesc.textContent = `${boss.role} — Clique em LUTAR para iniciar o diálogo da história e o combate!`;
    el.previewHp.textContent = boss.hp;
    el.previewArmor.textContent = boss.armor;
    el.previewDmg.textContent = `${boss.damage} ❤`;
    el.previewKey.textContent = topic ? `Tópico #${topic.id} (${topic.upgradeLabel})` : '-';

    if (!studied && topic) {
      el.previewWarning.className = 'danger-banner extreme';
      el.previewWarning.textContent = `⚠ SEM ESTUDAR O TÓPICO #${topic.id} ("${topic.topic}"): Este chefe entra em MODO FURIOSO (+42% agressividade, +1 dano) e falta o upgrade ${topic.upgradeLabel}!`;
    } else if (state.learnedTopics[boss.id + 1]) {
      el.previewWarning.className = 'danger-banner fair';
      el.previewWarning.textContent = `★ BÔNUS DE ESTUDO (+1 TÓPICO): Você já dominou o Tópico #${boss.id + 1} e entra com 1 upgrade extra nesta luta!`;
    } else {
      el.previewWarning.className = 'danger-banner fair';
      el.previewWarning.textContent = `⚔ UPGRADE SINCRONIZADO (LUTA DIFÍCIL): Você dominou o Tópico #${boss.id} e tem a ferramenta certa — capriche no Dash!`;
    }
  }

  function renderNextStudyCard() {
    const nextTopic = window.REACT_CURRICULUM.find((t) => !state.learnedTopics[t.id]);
    if (!nextTopic) {
      el.nextStudyBadge.textContent = '🏆 100% CONCLUÍDO!';
      el.studyBoxTitle.textContent = 'MESTRE REACT + HORIZONTE ZERO';
      el.studyBoxDesc.textContent = 'Você concluiu todos os 26 tópicos dos 10 dias e todos os 7 estudos extras!';
      el.studyRewardPreview.textContent = 'Todos os upgrades automáticos no máximo!';
      el.btnCompleteNextTopic.textContent = '✓ TODOS OS TÓPICOS CONCLUÍDOS';
      el.btnCompleteNextTopic.disabled = true;
      return;
    }

    el.nextStudyBadge.textContent = nextTopic.isExtra
      ? `EXTRA #${nextTopic.id - 26} // CHEFE ${nextTopic.id}`
      : `DIA ${nextTopic.day} // TÓPICO ${nextTopic.id}/26`;
    el.studyBoxTitle.textContent = nextTopic.topic;
    el.studyBoxDesc.textContent = nextTopic.summary;
    el.studyRewardPreview.textContent = `UP AUTO: ${nextTopic.upgradeLabel} — ${nextTopic.upgradeEffect}`;
    el.btnCompleteNextTopic.textContent = `✓ MARCAR TÓPICO #${nextTopic.id} APRENDIDO`;
    el.btnCompleteNextTopic.disabled = false;
  }

  function renderStudyPlan() {
    const totalDone = countLearned(false);
    const pct = Math.round((totalDone / window.REACT_CURRICULUM.length) * 100);
    el.planProgressLabel.textContent = `${totalDone} / ${window.REACT_CURRICULUM.length} TÓPICOS (${pct}%)`;
    el.planProgressFill.style.width = `${pct}%`;

    // Group topics by day (1..10 + 11 for Extras)
    const groups = new Map();
    window.REACT_CURRICULUM.forEach((t) => {
      if (!groups.has(t.day)) groups.set(t.day, { title: t.dayTitle, isExtra: t.isExtra, items: [] });
      groups.get(t.day).items.push(t);
    });

    el.planDaysList.innerHTML = '';
    groups.forEach((grp) => {
      const doneInGroup = grp.items.filter((t) => state.learnedTopics[t.id]).length;
      const box = document.createElement('div');
      box.className = grp.isExtra ? 'day-group extra-group' : 'day-group';

      box.innerHTML = `
        <div class="day-group-header">
          <span class="day-group-title">${grp.title}</span>
          <span class="day-group-count">${doneInGroup}/${grp.items.length} concluídos</span>
        </div>
      `;

      grp.items.forEach((t) => {
        const done = !!state.learnedTopics[t.id];
        const row = document.createElement('div');
        row.className = done ? 'topic-row done' : 'topic-row';

        // Never spoil locked boss names in the study plan!
        const bossUnlocked = t.id <= state.unlockedBoss && (!t.isExtra || !!state.defeated[26]);
        const bossDef = window.BOSS_ROSTER.find((b) => b.id === t.id);
        const bossBadge = bossUnlocked && bossDef
          ? `CHEFE ${String(t.id).padStart(2, '0')}: ${bossDef.name}`
          : `CHEFE ${String(t.id).padStart(2, '0')}: ???`;

        row.innerHTML = `
          <div class="topic-main">
            <div class="topic-title-line">#${String(t.id).padStart(2, '0')} — ${t.topic}</div>
            <div class="topic-summary">${t.summary}</div>
            <div class="topic-badges">
              <span class="mini-badge">${t.upgradeLabel} (${t.upgradeEffect})</span>
              <span class="mini-badge boss-ref">${bossBadge}</span>
            </div>
          </div>
          <button class="pixel-btn small topic-check-btn ${done ? 'primary' : ''}">
            ${done ? '✓ APRENDIDO' : '☐ MARCAR'}
          </button>
        `;

        row.querySelector('button').addEventListener('click', () => toggleTopicLearned(t.id));
        box.appendChild(row);
      });

      el.planDaysList.appendChild(box);
    });
  }

  function renderStoryLog() {
    el.storyLogList.innerHTML = '';

    // Opening Premise entry
    const prem = document.createElement('div');
    prem.className = 'story-entry';
    prem.innerHTML = `
      <div class="story-entry-head">
        <span class="story-entry-title">PRÓLOGO — E.S.S. PROMETEU</span>
        <span class="story-entry-act">INÍCIO DA MISSÃO</span>
      </div>
      <p class="story-line">${window.STORY_META.premise}</p>
    `;
    el.storyLogList.appendChild(prem);

    let revealedAny = false;
    window.BOSS_ROSTER.forEach((b) => {
      const sawPre = !!state.seenPre[b.id] || !!state.defeated[b.id];
      const sawPost = !!state.defeated[b.id];
      if (!sawPre) return;

      revealedAny = true;
      const entry = document.createElement('div');
      entry.className = 'story-entry';

      const preLines = b.preDialogue
        .map((l) => `<p class="story-line"><strong>${l.speaker}:</strong> ${l.text}</p>`)
        .join('');

      const postLines = sawPost
        ? `<div class="story-block-label">DEPOIS DA LUTA</div>` +
          b.postDialogue.map((l) => `<p class="story-line"><strong>${l.speaker}:</strong> ${l.text}</p>`).join('')
        : `<div class="story-block-label" style="color:#f43f5e;">DEPOIS DA LUTA — 🔒 DERROTE ESTE CHEFE PARA REVELAR</div>`;

      entry.innerHTML = `
        <div class="story-entry-head">
          <span class="story-entry-title">CHEFE ${String(b.id).padStart(2, '0')}: ${b.name} — ${b.role}</span>
          <span class="story-entry-act">${b.act}</span>
        </div>
        <div class="story-block-label">ANTES DA LUTA</div>
        ${preLines}
        ${postLines}
      `;
      el.storyLogList.appendChild(entry);
    });

    if (state.defeated[26]) {
      const endCard = document.createElement('div');
      endCard.className = 'story-entry';
      endCard.style.borderColor = '#4ade80';
      endCard.innerHTML = `
        <div class="story-entry-head">
          <span class="story-entry-title" style="color:#4ade80;">★ ${window.STORY_META.mainEndingTitle}</span>
          <span class="story-entry-act">26 VITÓRIAS</span>
        </div>
        <p class="story-line">${window.STORY_META.mainEndingSummary}</p>
      `;
      el.storyLogList.appendChild(endCard);
    }

    if (!revealedAny) {
      const empty = document.createElement('div');
      empty.className = 'story-empty';
      empty.textContent = 'Nenhum registro desbloqueado ainda. Inicie o confronto contra o Chefe 01 na aba CAMPANHA para começar a descobrir a história!';
      el.storyLogList.appendChild(empty);
    }
  }

  // ==========================================================
  // 8-BIT RPG CUTSCENE DIALOGUE ENGINE
  // ==========================================================
  let dialogueState = null;

  function startDialogue({ lines, phaseLabel, bossColor, allowSkip, onComplete }) {
    dialogueState = {
      lines,
      index: 0,
      charIndex: 0,
      typingDone: false,
      bossColor,
      onComplete,
      timerId: null
    };

    el.dialoguePhaseTag.textContent = phaseLabel;
    el.btnSkipDialogue.classList.toggle('hidden', !allowSkip);
    el.dialogueOverlay.classList.remove('hidden');
    showDialogueLine(0);
  }

  function showDialogueLine(idx) {
    if (!dialogueState) return;
    const line = dialogueState.lines[idx];
    if (!line) {
      finishDialogue();
      return;
    }

    if (dialogueState.timerId) clearInterval(dialogueState.timerId);

    dialogueState.index = idx;
    dialogueState.charIndex = 0;
    dialogueState.typingDone = false;

    const isLucas = line.speaker === 'LUCAS';
    const speakerCol = isLucas ? '#8ab4c9' : dialogueState.bossColor;

    el.dialogueSpeaker.textContent = line.speaker;
    el.dialogueSpeaker.style.color = speakerCol;
    el.dialoguePortrait.style.borderColor = speakerCol;
    el.dialogueBox.style.borderColor = speakerCol;
    el.dialogueText.textContent = '';
    el.dialogueStep.textContent = `${idx + 1} / ${dialogueState.lines.length}`;
    el.btnNextDialogue.textContent =
      idx === dialogueState.lines.length - 1 ? 'CONCLUIR ▶ [ESPAÇO]' : 'PRÓXIMO ▶ [ESPAÇO]';

    // Draw initial 8-bit character portrait
    window.pixelSprites.drawPortrait(el.dialoguePortrait, line.speaker, speakerCol, 0);

    const fullText = line.text;
    const pitch = isLucas ? 520 : 340;
    let talkTick = 0;

    dialogueState.timerId = setInterval(() => {
      if (!dialogueState) return;
      dialogueState.charIndex += 2;
      talkTick += 1;
      if (dialogueState.charIndex >= fullText.length) {
        el.dialogueText.textContent = fullText;
        dialogueState.typingDone = true;
        window.pixelSprites.drawPortrait(el.dialoguePortrait, line.speaker, speakerCol, 0);
        clearInterval(dialogueState.timerId);
        dialogueState.timerId = null;
      } else {
        el.dialogueText.textContent = fullText.slice(0, dialogueState.charIndex);
        if (talkTick % 3 === 0) {
          window.pixelSprites.drawPortrait(el.dialoguePortrait, line.speaker, speakerCol, Math.floor(talkTick / 3));
        }
        if (dialogueState.charIndex % 6 === 0) {
          window.retroAudio.dialogueBlip(pitch);
        }
      }
    }, 22);
  }

  function advanceDialogue() {
    if (!dialogueState) return;
    const line = dialogueState.lines[dialogueState.index];
    if (!dialogueState.typingDone && line) {
      if (dialogueState.timerId) {
        clearInterval(dialogueState.timerId);
        dialogueState.timerId = null;
      }
      el.dialogueText.textContent = line.text;
      dialogueState.typingDone = true;
      const speakerCol = line.speaker === 'LUCAS' ? '#8ab4c9' : dialogueState.bossColor;
      window.pixelSprites.drawPortrait(el.dialoguePortrait, line.speaker, speakerCol, 0);
      return;
    }
    window.retroAudio.uiClick();
    showDialogueLine(dialogueState.index + 1);
  }

  function finishDialogue() {
    if (!dialogueState) return;
    if (dialogueState.timerId) clearInterval(dialogueState.timerId);
    const cb = dialogueState.onComplete;
    dialogueState = null;
    el.dialogueOverlay.classList.add('hidden');
    if (cb) cb();
  }

  // ==========================================================
  // LIVE 8-BIT BATTLE ENGINE
  // ==========================================================
  const ctx = el.gameCanvas.getContext('2d');
  let rafId = null;
  let lastTs = 0;
  let battle = null;

  const keys = {};
  const mouse = { x: ARENA_W / 2, y: ARENA_H / 2, down: false };

  function updateMousePos(e) {
    const rect = el.gameCanvas.getBoundingClientRect();
    const scaleX = ARENA_W / rect.width;
    const scaleY = ARENA_H / rect.height;
    mouse.x = Math.max(0, Math.min(ARENA_W, (e.clientX - rect.left) * scaleX));
    mouse.y = Math.max(0, Math.min(ARENA_H, (e.clientY - rect.top) * scaleY));
  }

  el.gameCanvas.addEventListener('mousemove', updateMousePos);
  el.gameCanvas.addEventListener('mousedown', (e) => {
    updateMousePos(e);
    if (dialogueState) return;
    if (e.button === 0) mouse.down = true;
    if (e.button === 2 && battle && battle.status === 'playing') {
      tryTriggerUlt();
    }
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) mouse.down = false;
  });
  el.gameCanvas.addEventListener('contextmenu', (e) => e.preventDefault());

  window.addEventListener('keydown', (e) => {
    const code = e.code;

    if (dialogueState) {
      if (code === 'Space' || code === 'Enter') {
        e.preventDefault();
        advanceDialogue();
      }
      return;
    }

    keys[code] = true;

    if (code === 'KeyM') {
      toggleSound();
      return;
    }

    if (!battle) return;

    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      e.preventDefault();
    }

    if (battle.status === 'playing') {
      if (code === 'ShiftLeft' || code === 'ShiftRight' || code === 'Space') {
        tryDash();
      } else if (code === 'KeyE') {
        tryTriggerUlt();
      } else if (code === 'KeyF') {
        state.autoFire = !state.autoFire;
        el.chkAutoFire.checked = state.autoFire;
        saveState();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  window.addEventListener('blur', () => {
    Object.keys(keys).forEach((k) => {
      keys[k] = false;
    });
    mouse.down = false;
  });

  function spawnBossNodes() {
    if (!battle || !battle.def.hasNodes) return;
    const def = battle.def;
    const count = def.nodeCount || 2;
    const hits = def.nodeHits + (battle.missingStudy ? 4 : 0);

    battle.nodes = [];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      battle.nodes.push({
        orbitAngle: ang,
        orbitRadius: 72 + (i % 2) * 14,
        x: battle.boss.x + Math.cos(ang) * 72,
        y: battle.boss.y + Math.sin(ang) * 72,
        hitsLeft: hits,
        maxHits: hits,
        hitFlash: 0,
        shootTimer: 1.6 + i * 0.6
      });
    }
    spawnText(battle.boss.x, battle.boss.y - battle.boss.size, 'ESCUDO DE NÓDULOS ATIVO!', '#facc15', 9);
  }

  function startBattle(bossId) {
    const def = window.BOSS_ROSTER.find((b) => b.id === bossId) || window.BOSS_ROSTER[0];
    // Allow up to +1 topic ahead as a fair study bonus if stuck, while preventing massive over-leveling!
    const stats = getPlayerStats(def.id + 1);
    const missingStudy = !state.learnedTopics[def.id];
    const aggression = missingStudy ? 1.42 : 1.0;
    const bonusBullets = missingStudy ? 2 : 0;
    const bossDamage = def.damage + (missingStudy ? 1 : 0);

    const alreadySawPre = !!state.seenPre[def.id];
    state.seenPre[def.id] = true;
    saveState();

    el.stageTabs.classList.add('hidden');
    el.paneCampaign.classList.add('hidden');
    el.panePlan.classList.add('hidden');
    el.paneStory.classList.add('hidden');
    el.battleView.classList.remove('hidden');
    el.battleOverlay.classList.add('hidden');

    battle = {
      def,
      stats,
      missingStudy,
      aggression,
      bonusBullets,
      bossDamage,
      status: 'dialogue_pre', // dialogue_pre | intro | playing | victory_wait | dialogue_post | victory | defeat
      introTimer: 0.75,
      postDelay: 0,
      elapsed: 0,
      shake: 0,
      player: {
        x: 110,
        y: ARENA_H / 2,
        vx: 0,
        vy: 0,
        hp: stats.maxHp,
        maxHp: stats.maxHp,
        fireTimer: 0,
        invuln: 0,
        dashTimer: 0,
        dashCd: 0,
        dashDirX: 1,
        dashDirY: 0,
        ult: 0
      },
      boss: {
        x: ARENA_W - 145,
        y: ARENA_H / 2,
        vx: 0,
        vy: 0,
        hp: def.hp,
        maxHp: def.hp,
        size: def.size,
        phase2: false,
        hitFlash: 0,
        aiTimer: 0.45 / aggression,
        subTimer: 1.3 / aggression,
        nodeRespawnTimer: def.hasNodes ? 1.8 : 999,
        angle: 0,
        state: 'idle',
        chargeVx: 0,
        chargeVy: 0,
        stance: 0,
        stanceTimer: 3.8
      },
      nodes: [],
      pBullets: [],
      eBullets: [],
      mines: [],
      hazards: [],
      particles: [],
      ghosts: [],
      rings: [],
      texts: [],
      shotsLanded: 0,
      armorBlockedCount: 0,
      shieldHitCount: 0
    };

    el.hudBossName.textContent = `CHEFE ${String(def.id).padStart(2, '0')}: ${def.name}`;
    if (missingStudy) {
      el.hudBossPhase.textContent = `⚠ FURIOSO (SEM TÓPICO #${def.id})`;
      el.hudBossPhase.classList.add('enraged');
    } else {
      el.hudBossPhase.textContent = 'FASE 1';
      el.hudBossPhase.classList.remove('enraged');
    }
    updateBattleHud();

    if (rafId) cancelAnimationFrame(rafId);
    lastTs = performance.now();
    rafId = requestAnimationFrame(loop);

    // Launch Pre-Battle Story Cutscene!
    startDialogue({
      lines: def.preDialogue,
      phaseLabel: `CHEFE ${String(def.id).padStart(2, '0')} // ANTES DA LUTA`,
      bossColor: def.color,
      allowSkip: alreadySawPre,
      onComplete: () => {
        if (battle) {
          battle.status = 'intro';
          battle.introTimer = 0.75;
        }
      }
    });
  }

  function exitBattleToHub() {
    if (dialogueState) {
      if (dialogueState.timerId) clearInterval(dialogueState.timerId);
      dialogueState = null;
      el.dialogueOverlay.classList.add('hidden');
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    battle = null;
    mouse.down = false;
    el.battleView.classList.add('hidden');
    el.stageTabs.classList.remove('hidden');
    renderAllUI();
  }

  function spawnParticles(x, y, color, count = 8, speed = 130, size = 4) {
    if (!battle) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = speed * (0.35 + Math.random() * 0.85);
      battle.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 0.25 + Math.random() * 0.28,
        maxLife: 0.5,
        color,
        size: Math.max(2, Math.round(size * (0.6 + Math.random() * 0.7)))
      });
    }
  }

  function spawnText(x, y, text, color = '#fff', size = 10) {
    if (!battle) return;
    battle.texts.push({ x, y, text, color, size, life: 0.68, vy: -42 });
  }

  function tryDash() {
    if (!battle || battle.status !== 'playing') return;
    const p = battle.player;
    if (p.dashCd > 0 || p.dashTimer > 0) return;

    let dx = 0;
    let dy = 0;
    if (keys.KeyW || keys.ArrowUp) dy -= 1;
    if (keys.KeyS || keys.ArrowDown) dy += 1;
    if (keys.KeyA || keys.ArrowLeft) dx -= 1;
    if (keys.KeyD || keys.ArrowRight) dx += 1;

    if (dx === 0 && dy === 0) {
      const ang = Math.atan2(mouse.y - p.y, mouse.x - p.x);
      dx = Math.cos(ang);
      dy = Math.sin(ang);
    } else {
      const len = Math.hypot(dx, dy);
      dx /= len;
      dy /= len;
    }

    p.dashDirX = dx;
    p.dashDirY = dy;
    p.dashTimer = 0.14;
    p.invuln = Math.max(p.invuln, battle.stats.dashInvuln);
    p.dashCd = battle.stats.dashCd;
    window.retroAudio.dash();
    spawnParticles(p.x, p.y, '#38f9d7', 8, 90, 4);
  }

  function tryTriggerUlt() {
    if (!battle || battle.status !== 'playing') return;
    const p = battle.player;
    if (!battle.stats.ultUnlocked) {
      spawnText(p.x, p.y - 20, 'BLOQUEADO (TÓPICO 8)!', '#f43f5e', 8);
      return;
    }
    if (p.ult < 100) return;

    p.ult = 0;
    p.invuln = Math.max(p.invuln, 0.55);
    battle.shake = 10;
    window.retroAudio.ult();

    battle.rings.push({
      x: p.x, y: p.y, r: 12, maxR: battle.stats.ultRadius,
      color: '#e879f9', life: 0.36, maxLife: 0.36
    });

    const rad = battle.stats.ultRadius;
    battle.eBullets = battle.eBullets.filter((b) => {
      if (Math.hypot(b.x - p.x, b.y - p.y) <= rad) {
        spawnParticles(b.x, b.y, '#facc15', 3, 70, 3);
        return false;
      }
      return true;
    });
    battle.mines = battle.mines.filter((m) => {
      if (Math.hypot(m.x - p.x, m.y - p.y) <= rad) {
        spawnParticles(m.x, m.y, '#c084fc', 5, 90, 4);
        return false;
      }
      return true;
    });

    battle.nodes.forEach((n) => {
      if (Math.hypot(n.x - p.x, n.y - p.y) <= rad) {
        n.hitsLeft -= 4 + battle.stats.ultLv;
        n.hitFlash = 0.12;
      }
    });
    battle.nodes = battle.nodes.filter((n) => {
      if (n.hitsLeft <= 0) {
        spawnParticles(n.x, n.y, '#facc15', 10, 140, 4);
        return false;
      }
      return true;
    });

    for (let i = 0; i < 14; i++) {
      const a = (Math.PI * 2 * i) / 14;
      battle.pBullets.push({
        x: p.x, y: p.y,
        vx: Math.cos(a) * 460,
        vy: Math.sin(a) * 460,
        size: 8,
        color: '#facc15',
        dmg: Math.round(battle.stats.ultDamage * 0.25),
        pierceArmor: true
      });
    }

    const b = battle.boss;
    if (Math.hypot(b.x - p.x, b.y - p.y) <= rad + b.size) {
      damageBoss(Math.round(battle.stats.ultDamage), true, true);
    }
    spawnText(p.x, p.y - 22, 'OVERDRIVE!', '#facc15', 11);
  }

  function firePlayerWeapon() {
    const p = battle.player;
    const st = battle.stats;
    const baseAngle = Math.atan2(mouse.y - p.y, mouse.x - p.x);
    const speed = 530 + (st.shots - 1) * 30;
    const bSize = st.atkLv >= 7 ? 7 : st.atkLv >= 3 ? 6 : 5;
    const bColor = st.atkLv >= 8 ? '#facc15' : st.atkLv >= 4 ? '#38bdf8' : '#38f9d7';

    const shots = st.shots;
    const spread = shots === 2 ? 0.08 : shots === 3 ? 0.125 : shots === 4 ? 0.105 : 0;

    for (let i = 0; i < shots; i++) {
      const offset = shots === 1 ? 0 : (i - (shots - 1) / 2) * spread;
      const ang = baseAngle + offset;
      battle.pBullets.push({
        x: p.x + Math.cos(ang) * 14,
        y: p.y + Math.sin(ang) * 14,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed,
        size: bSize,
        color: bColor,
        dmg: st.bulletDmg,
        pierceArmor: false
      });
    }
    window.retroAudio.shoot(shots);
  }

  function damageBoss(rawDmg, pierceArmor = false, isUlt = false) {
    if (!battle || battle.status !== 'playing') return;
    const b = battle.boss;
    const def = battle.def;
    const st = battle.stats;

    let finalDmg = rawDmg;
    let blockedByArmor = false;
    let blockedByNodes = false;
    let isCrit = false;

    if (!pierceArmor && st.atk < def.armor) {
      finalDmg = Math.max(1, Math.floor(rawDmg * 0.12));
      blockedByArmor = true;
      battle.armorBlockedCount += 1;
    } else if (battle.nodes.length > 0 && !isUlt) {
      finalDmg = Math.max(1, Math.floor(rawDmg * 0.2));
      blockedByNodes = true;
      battle.shieldHitCount += 1;
    } else if (!isUlt && Math.random() < st.critChance) {
      finalDmg = Math.round(rawDmg * 1.45);
      isCrit = true;
    }

    b.hp = Math.max(0, b.hp - finalDmg);
    b.hitFlash = 0.08;
    battle.shotsLanded += 1;

    if (!isUlt && st.ultUnlocked) {
      const ultPerShot = st.ultChargePerHit / Math.pow(st.shots, 0.55);
      battle.player.ult = Math.min(100, battle.player.ult + (blockedByArmor || blockedByNodes ? 0.6 : ultPerShot));
    }

    if (blockedByArmor) {
      window.retroAudio.armorClink();
      spawnParticles(b.x, b.y, '#94a3b8', 3, 85, 3);
      const label = battle.armorBlockedCount % 3 === 1 ? `${finalDmg} BLINDADO!` : `${finalDmg}`;
      spawnText(b.x + (Math.random() * 20 - 10), b.y - b.size / 2, label, '#94a3b8', 8);
    } else if (blockedByNodes) {
      window.retroAudio.armorClink();
      spawnParticles(b.x, b.y, '#c084fc', 3, 85, 3);
      const label = battle.shieldHitCount % 3 === 1 ? 'QUEBRE OS NÓDULOS!' : `${finalDmg}`;
      spawnText(b.x + (Math.random() * 20 - 10), b.y - b.size / 2, label, '#e879f9', 8);
    } else {
      window.retroAudio.hitBoss(isCrit || isUlt);
      battle.shake = Math.max(battle.shake, isUlt ? 8 : isCrit ? 4 : 2);
      spawnParticles(b.x, b.y, isCrit ? '#facc15' : def.accent, isCrit ? 8 : 5, 130, 4);
      spawnText(
        b.x + (Math.random() * 24 - 12),
        b.y - b.size / 2 - 4,
        isUlt ? `-${finalDmg}!!` : isCrit ? `${finalDmg}!` : `${finalDmg}`,
        isUlt ? '#e879f9' : isCrit ? '#facc15' : '#ffffff',
        isUlt || isCrit ? 11 : 9
      );
    }

    if (!b.phase2 && b.hp > 0 && b.hp <= b.maxHp * 0.55) {
      b.phase2 = true;
      battle.shake = 10;
      window.retroAudio.bossPhase();
      el.hudBossPhase.textContent = battle.missingStudy ? '⚠ FASE 2 — FÚRIA TOTAL!' : 'FASE 2 !!';
      el.hudBossPhase.classList.add('enraged');
      spawnParticles(b.x, b.y, '#f43f5e', 24, 210, 5);
      spawnText(b.x, b.y - b.size, 'FASE 2 ENFURECIDA!', '#f43f5e', 11);
      battle.rings.push({
        x: b.x, y: b.y, r: 10, maxR: 130, color: '#f43f5e', life: 0.4, maxLife: 0.4
      });
    }

    if (b.hp <= 0) {
      triggerVictorySequence();
    }
  }

  function damagePlayer(amount) {
    if (!battle || battle.status !== 'playing') return;
    const p = battle.player;
    if (p.invuln > 0) return;

    p.hp = Math.max(0, p.hp - amount);
    p.invuln = 0.62;
    battle.shake = 9;
    window.retroAudio.playerHit();
    spawnParticles(p.x, p.y, '#f43f5e', 14, 160, 4);
    spawnText(p.x, p.y - 18, `-${amount} ❤`, '#f43f5e', 11);

    if (p.hp <= 0) {
      onDefeat();
    }
  }

  function triggerVictorySequence() {
    battle.status = 'victory_wait';
    battle.postDelay = 0.85;
    battle.shake = 14;
    battle.eBullets = [];
    battle.mines = [];
    battle.hazards = [];
    battle.nodes = [];
    mouse.down = false;
    window.retroAudio.bossDefeat();
    spawnParticles(battle.boss.x, battle.boss.y, battle.def.color, 40, 260, 6);
    spawnParticles(battle.boss.x, battle.boss.y, '#facc15', 24, 200, 5);
  }

  function startPostBattleDialogue() {
    if (!battle) return;
    battle.status = 'dialogue_post';
    const def = battle.def;
    const alreadyDefeated = !!state.defeated[def.id];

    // Save victory now so logbook records it cleanly!
    state.defeated[def.id] = true;
    let unlockedNext = false;
    if (def.id >= state.unlockedBoss && def.id < window.BOSS_ROSTER.length) {
      state.unlockedBoss = def.id + 1;
      state.selectedBoss = state.unlockedBoss;
      unlockedNext = true;
    }
    saveState();
    renderAllUI();

    startDialogue({
      lines: def.postDialogue,
      phaseLabel: `CHEFE ${String(def.id).padStart(2, '0')} // DEPOIS DA LUTA`,
      bossColor: def.color,
      allowSkip: alreadyDefeated,
      onComplete: () => showVictoryCard(unlockedNext)
    });
  }

  function showVictoryCard(unlockedNext) {
    if (!battle) return;
    battle.status = 'victory';
    const def = battle.def;
    const nextTopic = window.REACT_CURRICULUM.find((t) => t.id === def.id + 1);

    el.overlayCard.className = 'overlay-card victory';
    if (def.id === 26) {
      el.overlayTitle.textContent = '★ CAMPANHA PRINCIPAL CONCLUÍDA! ★';
      el.overlayTitle.style.color = '#4ade80';
      el.overlayText.textContent = window.STORY_META.mainEndingSummary;
      el.overlayStats.innerHTML = `
        26/26 CHEFES PRINCIPAIS DERROTADOS!<br/>
        🌌 OS 7 PROTOCOLOS DO VAZIO (27–33) FORAM DESBLOQUEADOS!
      `;
      el.btnOverlayRetry.textContent = '🌌 VER PROTOCOLOS EXTRAS';
    } else if (def.id === 33) {
      el.overlayTitle.textContent = '👑 PROTOCOLO HORIZONTE ZERO: 100%! 👑';
      el.overlayTitle.style.color = '#facc15';
      el.overlayText.textContent = 'Você superou todas as 33 provações e completou toda a jornada de React + Especialização! O novo mundo é seu.';
      el.overlayStats.innerHTML = `33/33 CHEFES DERROTADOS! | TEMPO: ${battle.elapsed.toFixed(1)}s`;
      el.btnOverlayRetry.textContent = '↻ REJOGAR DESAFIO FINAL';
    } else {
      el.overlayTitle.textContent = '★ CHEFE DERROTADO! ★';
      el.overlayTitle.style.color = '#4ade80';
      el.overlayText.textContent = unlockedNext && nextTopic
        ? `Diálogo salvo no Diário de Bordo! O Chefe ${String(def.id + 1).padStart(2, '0')} foi desbloqueado. Estude o Tópico #${nextTopic.id} ("${nextTopic.topic}") para ganhar ${nextTopic.upgradeLabel}!`
        : `Vitória sobre ${def.name} em ${battle.elapsed.toFixed(1)}s!`;
      el.overlayStats.innerHTML = `
        TEMPO: ${battle.elapsed.toFixed(1)}s | VIDA: ${battle.player.hp}/${battle.player.maxHp}<br/>
        ${unlockedNext && nextTopic ? `PRÓXIMO ESTUDO: #${nextTopic.id} (${nextTopic.upgradeLabel})` : 'DIÁLOGO SALVO NO DIÁRIO DE BORDO'}
      `;
      el.btnOverlayRetry.textContent = unlockedNext ? `⚔ IR P/ CHEFE ${String(def.id + 1).padStart(2, '0')}` : '↻ LUTAR DE NOVO';
    }
    el.battleOverlay.classList.remove('hidden');
  }

  function onDefeat() {
    battle.status = 'defeat';
    mouse.down = false;
    window.retroAudio.defeat();

    const hpPercent = Math.round(((battle.boss.maxHp - battle.boss.hp) / battle.boss.maxHp) * 100);
    const topic = window.REACT_CURRICULUM.find((t) => t.id === battle.def.id);

    el.overlayCard.className = 'overlay-card defeat';
    el.overlayTitle.textContent = '✕ SISTEMAS CRÍTICOS! ✕';
    el.overlayTitle.style.color = '#f43f5e';
    el.overlayText.textContent = battle.missingStudy && topic
      ? `Sem dominar o Tópico #${topic.id} ("${topic.topic}"), ${battle.def.name} fica furioso e quase impossível! Estude esse tópico e marque como aprendido para liberar ${topic.upgradeLabel}.`
      : `${battle.def.name} levou a melhor (${hpPercent}% de dano causado). Observe os padrões e abuse do Dash [SHIFT/ESPAÇO]!`;
    el.overlayStats.innerHTML = `
      DANO NO CHEFE: ${hpPercent}%<br/>
      ${battle.missingStudy && topic ? `FALTA: TÓPICO #${topic.id} → ${topic.upgradeEffect}` : 'VOCÊ TEM O UPGRADE — TENTE NOVAMENTE!'}
    `;
    el.btnOverlayRetry.textContent = '↻ TENTAR DE NOVO';
    el.battleOverlay.classList.remove('hidden');
  }

  // ==========================================================
  // BOSS AI PATTERNS & SHIELD NODES
  // ==========================================================
  function spawnEnemyBullet(x, y, vx, vy, opts = {}) {
    battle.eBullets.push({
      x, y, vx, vy,
      size: opts.size || 8,
      color: opts.color || battle.def.color,
      homing: opts.homing || 0,
      life: opts.life || 5.5
    });
  }

  function shootRadial(cx, cy, count, speed, offsetAngle = 0, color = null, size = 8) {
    for (let i = 0; i < count; i++) {
      const a = offsetAngle + (Math.PI * 2 * i) / count;
      spawnEnemyBullet(cx, cy, Math.cos(a) * speed, Math.sin(a) * speed, {
        color: color || battle.def.color, size
      });
    }
  }

  function shootAimedSpread(cx, cy, count, spreadRad, speed, color = null, size = 8) {
    const base = Math.atan2(battle.player.y - cy, battle.player.x - cx);
    for (let i = 0; i < count; i++) {
      const off = count === 1 ? 0 : (i - (count - 1) / 2) * spreadRad;
      const a = base + off;
      spawnEnemyBullet(cx, cy, Math.cos(a) * speed, Math.sin(a) * speed, {
        color: color || battle.def.color, size
      });
    }
  }

  function keepBossInBounds(b) {
    const pad = b.size / 2 + 12;
    let hitWall = false;
    if (b.x < pad) { b.x = pad; hitWall = true; }
    if (b.x > ARENA_W - pad) { b.x = ARENA_W - pad; hitWall = true; }
    if (b.y < pad) { b.y = pad; hitWall = true; }
    if (b.y > ARENA_H - pad) { b.y = ARENA_H - pad; hitWall = true; }
    return hitWall;
  }

  function updateBossNodes(dt) {
    const b = battle.boss;
    const def = battle.def;
    if (!def.hasNodes) return;

    if (battle.nodes.length === 0) {
      b.nodeRespawnTimer -= dt;
      if (b.nodeRespawnTimer <= 0) spawnBossNodes();
      return;
    }

    const healPerNode = def.hp * (battle.missingStudy ? 0.026 : 0.005);
    b.hp = Math.min(b.maxHp, b.hp + battle.nodes.length * healPerNode * dt);

    battle.nodes.forEach((n) => {
      n.orbitAngle += (b.phase2 ? 1.25 : 0.92) * dt;
      n.x = Math.max(24, Math.min(ARENA_W - 24, b.x + Math.cos(n.orbitAngle) * n.orbitRadius));
      n.y = Math.max(24, Math.min(ARENA_H - 24, b.y + Math.sin(n.orbitAngle) * n.orbitRadius));
      n.hitFlash = Math.max(0, n.hitFlash - dt);
      n.shootTimer -= dt;
      if (n.shootTimer <= 0) {
        shootAimedSpread(n.x, n.y, 1, 0, def.bulletSpeed * 0.78, '#facc15', 7);
        n.shootTimer = (b.phase2 ? 2.6 : 3.4) / battle.aggression;
      }
    });
  }

  function updateBossAI(dt) {
    const b = battle.boss;
    const p = battle.player;
    const def = battle.def;
    const p2 = b.phase2;
    const ag = battle.aggression;
    const extra = battle.bonusBullets;
    const spd = def.speed * (p2 ? 1.26 : 1.0) * ag;
    const bSpd = def.bulletSpeed * (p2 ? 1.17 : 1.0) * (1 + (ag - 1) * 0.7);

    b.aiTimer -= dt;
    b.subTimer -= dt;
    updateBossNodes(dt);

    const toPlayerAngle = Math.atan2(p.y - b.y, p.x - b.x);
    const distToPlayer = Math.hypot(p.x - b.x, p.y - b.y);

    const driftToward = (preferredDist) => {
      const targetDist = battle.missingStudy ? Math.max(85, preferredDist * 0.62) : preferredDist;
      if (distToPlayer > targetDist + 24) {
        b.x += Math.cos(toPlayerAngle) * spd * dt;
        b.y += Math.sin(toPlayerAngle) * spd * dt;
      } else if (distToPlayer < targetDist - 28) {
        b.x -= Math.cos(toPlayerAngle) * spd * 0.55 * dt;
        b.y -= Math.sin(toPlayerAngle) * spd * 0.55 * dt;
      } else {
        b.x += Math.cos(toPlayerAngle + Math.PI / 2) * spd * 0.8 * dt;
        b.y += Math.sin(toPlayerAngle + Math.PI / 2) * spd * 0.8 * dt;
      }
    };

    switch (def.pattern) {
      case 'slime_hop': {
        driftToward(175);
        if (b.aiTimer <= 0) {
          shootAimedSpread(b.x, b.y, (p2 ? 5 : 3) + extra, 0.21, bSpd, def.accent, 8);
          b.aiTimer = (p2 ? 0.74 : 0.96) / ag;
        }
        if (b.subTimer <= 0) {
          const hopSpd = (p2 ? 310 : 265) * ag;
          b.vx = Math.cos(toPlayerAngle) * hopSpd;
          b.vy = Math.sin(toPlayerAngle) * hopSpd;
          if (p2) shootRadial(b.x, b.y, 6, bSpd * 0.8, toPlayerAngle, def.color, 7);
          b.subTimer = (p2 ? 1.85 : 2.45) / ag;
        }
        b.x += b.vx * dt; b.y += b.vy * dt;
        b.vx *= Math.pow(0.08, dt); b.vy *= Math.pow(0.08, dt);
        break;
      }

      case 'fire_cross': {
        driftToward(190);
        if (b.aiTimer <= 0) {
          b.angle += 0.34;
          shootRadial(b.x, b.y, (p2 ? 8 : 6) + extra * 2, bSpd, b.angle, def.color, 9);
          b.aiTimer = (p2 ? 0.58 : 0.78) / ag;
        }
        if (b.subTimer <= 0) {
          shootAimedSpread(b.x, b.y, (p2 ? 5 : 3) + extra, 0.17, bSpd * 1.15, '#facc15', 8);
          if (p2 || battle.missingStudy) {
            b.vx = Math.cos(toPlayerAngle) * 290 * ag;
            b.vy = Math.sin(toPlayerAngle) * 290 * ag;
          }
          b.subTimer = (p2 ? 1.5 : 2.1) / ag;
        }
        b.x += b.vx * dt; b.y += b.vy * dt;
        b.vx *= Math.pow(0.07, dt); b.vy *= Math.pow(0.07, dt);
        break;
      }

      case 'prism_blink': {
        if (b.subTimer <= 0) {
          spawnParticles(b.x, b.y, def.color, 12, 130, 4);
          const spots = [
            [105, 85], [ARENA_W - 105, 85],
            [105, ARENA_H - 85], [ARENA_W - 105, ARENA_H - 85],
            [ARENA_W / 2, 80], [ARENA_W / 2, ARENA_H - 80]
          ];
          const farSpots = spots.filter(([sx, sy]) => Math.hypot(sx - p.x, sy - p.y) > 195);
          const pick = farSpots[Math.floor(Math.random() * farSpots.length)] || spots[0];
          b.x = pick[0]; b.y = pick[1];
          spawnParticles(b.x, b.y, def.accent, 14, 150, 4);
          shootAimedSpread(b.x, b.y, (p2 ? 6 : 4) + extra, 0.14, bSpd, def.color, 8);
          b.subTimer = (p2 ? 1.65 : 2.3) / ag;
        }
        if (b.aiTimer <= 0) {
          const homingCount = p2 || extra > 0 ? 2 : 1;
          for (let i = 0; i < homingCount; i++) {
            const off = homingCount === 1 ? 0 : (i === 0 ? -0.35 : 0.35);
            spawnEnemyBullet(b.x, b.y, Math.cos(toPlayerAngle + off) * (165 * ag), Math.sin(toPlayerAngle + off) * (165 * ag), {
              color: def.accent, size: 10, homing: (p2 ? 2.4 : 1.8) * ag, life: 3.7
            });
          }
          b.aiTimer = (p2 ? 0.85 : 1.18) / ag;
        }
        break;
      }

      case 'data_spiral': {
        const orbitAng = battle.elapsed * (p2 ? 1.28 : 0.92) * ag;
        const tx = ARENA_W / 2 + Math.cos(orbitAng) * 205;
        const ty = ARENA_H / 2 + Math.sin(orbitAng) * 130;
        b.x += (tx - b.x) * Math.min(1, dt * 3.5);
        b.y += (ty - b.y) * Math.min(1, dt * 3.5);

        if (b.aiTimer <= 0) {
          b.angle += 0.36;
          shootRadial(b.x, b.y, (p2 ? 5 : 4) + extra, bSpd, b.angle, def.color, 8);
          b.aiTimer = (p2 ? 0.35 : 0.46) / ag;
        }
        if (b.subTimer <= 0) {
          battle.mines.push({ x: b.x, y: b.y, timer: 1.9 / ag, color: def.accent });
          shootAimedSpread(b.x, b.y, 2 + extra, 0.16, bSpd * 1.0, def.accent, 7);
          b.subTimer = (p2 ? 2.1 : 2.75) / ag;
        }
        break;
      }

      case 'iron_charge': {
        if (b.state === 'idle') {
          driftToward(195);
          if (b.subTimer <= 0) {
            shootAimedSpread(b.x, b.y, 3 + extra, 0.2, bSpd * 0.95, def.accent, 8);
            b.subTimer = (p2 ? 1.0 : 1.45) / ag;
          }
          if (b.aiTimer <= 0) {
            b.state = 'telegraph';
            b.aiTimer = (p2 ? 0.34 : 0.48) / ag;
            b.angle = toPlayerAngle;
            spawnText(b.x, b.y - b.size, 'INVESTIDA!', '#facc15', 9);
          }
        } else if (b.state === 'telegraph') {
          b.hitFlash = 0.05;
          if (b.aiTimer <= 0) {
            b.state = 'charge';
            const cSpd = (p2 ? 500 : 420) * ag;
            b.chargeVx = Math.cos(b.angle) * cSpd;
            b.chargeVy = Math.sin(b.angle) * cSpd;
            b.aiTimer = 1.05;
          }
        } else if (b.state === 'charge') {
          b.x += b.chargeVx * dt;
          b.y += b.chargeVy * dt;
          const hit = keepBossInBounds(b);
          if (hit || b.aiTimer <= 0) {
            battle.shake = 7;
            shootRadial(b.x, b.y, (p2 ? 16 : 12) + extra * 2, bSpd * 0.95, Math.random(), def.accent, 9);
            b.state = 'idle';
            b.aiTimer = (p2 ? 0.72 : 1.1) / ag;
          }
        }
        break;
      }

      case 'shadow_duel': {
        driftToward(140);
        if (b.aiTimer <= 0) {
          shootAimedSpread(b.x, b.y, (p2 ? 5 : 3) + extra, 0.1, bSpd, def.color, 8);
          b.aiTimer = (p2 ? 0.5 : 0.7) / ag;
        }
        if (b.subTimer <= 0) {
          const side = Math.random() < 0.5 ? 1 : -1;
          const dashAng = toPlayerAngle + side * (Math.PI / 2.4);
          b.vx = Math.cos(dashAng) * 420 * ag;
          b.vy = Math.sin(dashAng) * 420 * ag;
          battle.mines.push({ x: b.x, y: b.y, timer: 1.35 / ag, color: def.color });
          b.subTimer = (p2 ? 1.15 : 1.65) / ag;
        }
        b.x += b.vx * dt; b.y += b.vy * dt;
        b.vx *= Math.pow(0.05, dt); b.vy *= Math.pow(0.05, dt);
        break;
      }

      case 'cryo_zones': {
        driftToward(200);
        if (b.aiTimer <= 0) {
          b.angle += 0.22;
          shootRadial(b.x, b.y, (p2 ? 14 : 10) + extra * 2, bSpd * 0.9, b.angle, def.color, 8);
          if (p2 || battle.missingStudy) {
            shootAimedSpread(b.x, b.y, 3 + extra, 0.16, bSpd * 1.05, def.accent, 7);
          }
          b.aiTimer = (p2 ? 0.62 : 0.85) / ag;
        }
        if (b.subTimer <= 0) {
          battle.hazards.push({
            x: p.x + (Math.random() * 34 - 17),
            y: p.y + (Math.random() * 34 - 17),
            r: p2 ? 70 : 58,
            warn: Math.max(0.45, 0.78 / ag),
            active: 2.9,
            color: def.color
          });
          b.subTimer = (p2 ? 1.3 : 1.85) / ag;
        }
        break;
      }

      case 'binary_breath': {
        const tx = ARENA_W / 2 + Math.cos(battle.elapsed * 1.02 * ag) * 235;
        const ty = ARENA_H / 2 + Math.sin(battle.elapsed * 2.0 * ag) * 135;
        b.x += (tx - b.x) * Math.min(1, dt * 3.5);
        b.y += (ty - b.y) * Math.min(1, dt * 3.5);

        if (b.aiTimer <= 0) {
          shootAimedSpread(b.x, b.y, (p2 ? 5 : 3) + extra, 0.14, bSpd, def.color, 8);
          b.aiTimer = (p2 ? 0.5 : 0.7) / ag;
        }
        if (b.subTimer <= 0) {
          b.angle += 0.48;
          shootRadial(b.x, b.y, (p2 ? 14 : 10) + extra * 2, bSpd * 0.84, b.angle, def.accent, 8);
          b.subTimer = (p2 ? 1.55 : 2.1) / ag;
        }
        break;
      }

      case 'chaos_shift': {
        b.stanceTimer -= dt;
        if (b.stanceTimer <= 0) {
          b.stance = (b.stance + 1) % 3;
          b.stanceTimer = (p2 ? 2.8 : 3.7) / ag;
          const labels = ['MODO ESPIRAL', 'MODO SNIPER', 'MODO MINAS'];
          spawnText(b.x, b.y - b.size, labels[b.stance], '#f0abfc', 9);
        }
        driftToward(180);
        if (b.stance === 0 && b.aiTimer <= 0) {
          b.angle += 0.34;
          shootRadial(b.x, b.y, (p2 ? 7 : 5) + extra, bSpd, b.angle, def.color, 8);
          b.aiTimer = 0.22 / ag;
        } else if (b.stance === 1 && b.aiTimer <= 0) {
          shootAimedSpread(b.x, b.y, (p2 ? 6 : 4) + extra, 0.11, bSpd * 1.18, '#facc15', 8);
          b.aiTimer = 0.44 / ag;
        } else if (b.stance === 2 && b.aiTimer <= 0) {
          battle.mines.push({ x: b.x, y: b.y, timer: 1.25 / ag, color: '#38bdf8' });
          shootRadial(b.x, b.y, (p2 ? 12 : 10) + extra * 2, bSpd * 0.86, Math.random(), '#38bdf8', 8);
          b.aiTimer = 0.78 / ag;
        }
        break;
      }

      case 'architect_final': {
        driftToward(200);
        if (b.aiTimer <= 0) {
          b.angle += 0.26;
          shootRadial(b.x, b.y, (p2 ? 10 : 8) + extra * 2, bSpd * 0.94, b.angle, def.color, 8);
          shootAimedSpread(b.x, b.y, (p2 ? 4 : 3) + extra, 0.15, bSpd * 1.12, '#f43f5e', 8);
          b.aiTimer = (p2 ? 0.45 : 0.62) / ag;
        }
        if (b.subTimer <= 0) {
          spawnParticles(b.x, b.y, def.color, 14, 160, 4);
          b.x = 120 + Math.random() * (ARENA_W - 240);
          b.y = 85 + Math.random() * (ARENA_H - 170);
          spawnParticles(b.x, b.y, '#ffffff', 14, 160, 4);
          battle.hazards.push({ x: p.x, y: p.y, r: 62, warn: Math.max(0.45, 0.75 / ag), active: 2.4, color: '#f43f5e' });
          spawnEnemyBullet(b.x, b.y, Math.cos(toPlayerAngle) * 185 * ag, Math.sin(toPlayerAngle) * 185 * ag, {
            color: '#facc15', size: 10, homing: 2.5 * ag, life: 3.8
          });
          b.subTimer = (p2 ? 1.75 : 2.4) / ag;
        }
        break;
      }
    }

    keepBossInBounds(b);
  }

  // ==========================================================
  // MAIN GAME LOOP
  // ==========================================================
  function updateBattle(dt) {
    if (!battle) return;

    battle.shake = Math.max(0, battle.shake - dt * 28);

    battle.particles = battle.particles.filter((pt) => {
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt;
      return pt.life > 0;
    });
    battle.rings = battle.rings.filter((r) => {
      r.life -= dt;
      r.r = 12 + (r.maxR - 12) * (1 - r.life / r.maxLife);
      return r.life > 0;
    });
    battle.texts = battle.texts.filter((t) => {
      t.y += t.vy * dt; t.life -= dt;
      return t.life > 0;
    });
    battle.ghosts = battle.ghosts.filter((g) => {
      g.life -= dt; return g.life > 0;
    });

    if (battle.status === 'victory_wait') {
      battle.postDelay -= dt;
      if (battle.postDelay <= 0) {
        startPostBattleDialogue();
      }
      return;
    }

    if (battle.status === 'intro') {
      battle.introTimer -= dt;
      if (battle.introTimer <= 0) battle.status = 'playing';
      return;
    }

    if (battle.status !== 'playing') return;

    battle.elapsed += dt;
    const p = battle.player;
    const b = battle.boss;
    const st = battle.stats;

    p.invuln = Math.max(0, p.invuln - dt);
    p.dashCd = Math.max(0, p.dashCd - dt);
    p.fireTimer = Math.max(0, p.fireTimer - dt);
    b.hitFlash = Math.max(0, b.hitFlash - dt);

    let inHazard = false;
    battle.hazards.forEach((h) => {
      if (h.warn <= 0 && Math.hypot(p.x - h.x, p.y - h.y) < h.r) inHazard = true;
    });

    if (p.dashTimer > 0) {
      p.dashTimer -= dt;
      const dashSpd = st.moveSpeed * 3.1;
      p.x += p.dashDirX * dashSpd * dt;
      p.y += p.dashDirY * dashSpd * dt;
      p.isMoving = true;
      battle.ghosts.push({
        x: p.x,
        y: p.y,
        angle: Math.atan2(mouse.y - p.y, mouse.x - p.x),
        life: 0.16,
        maxLife: 0.16
      });
    } else {
      let mx = 0;
      let my = 0;
      if (keys.KeyW || keys.ArrowUp) my -= 1;
      if (keys.KeyS || keys.ArrowDown) my += 1;
      if (keys.KeyA || keys.ArrowLeft) mx -= 1;
      if (keys.KeyD || keys.ArrowRight) mx += 1;
      p.isMoving = mx !== 0 || my !== 0;
      if (p.isMoving) {
        const len = Math.hypot(mx, my);
        const speedMod = inHazard ? 0.65 : 1;
        p.x += (mx / len) * st.moveSpeed * speedMod * dt;
        p.y += (my / len) * st.moveSpeed * speedMod * dt;
      }
    }

    const halfP = PLAYER_SIZE / 2;
    p.x = Math.max(halfP + 8, Math.min(ARENA_W - halfP - 8, p.x));
    p.y = Math.max(halfP + 8, Math.min(ARENA_H - halfP - 8, p.y));

    if ((mouse.down || state.autoFire || keys.KeyJ) && p.fireTimer <= 0) {
      firePlayerWeapon();
      p.fireTimer = st.fireCd;
    }

    updateBossAI(dt);

    const contactDist = halfP + b.size / 2 - 2;
    if (Math.abs(p.x - b.x) < contactDist && Math.abs(p.y - b.y) < contactDist) {
      damagePlayer(battle.bossDamage);
    }

    battle.pBullets = battle.pBullets.filter((bl) => {
      bl.x += bl.vx * dt; bl.y += bl.vy * dt;
      if (bl.x < -20 || bl.x > ARENA_W + 20 || bl.y < -20 || bl.y > ARENA_H + 20) return false;

      for (let i = 0; i < battle.nodes.length; i++) {
        const n = battle.nodes[i];
        if (Math.hypot(bl.x - n.x, bl.y - n.y) < 18 + bl.size / 2) {
          n.hitsLeft -= 1;
          n.hitFlash = 0.07;
          window.retroAudio.hitBoss(false);
          spawnParticles(n.x, n.y, '#facc15', 3, 95, 3);
          if (n.hitsLeft <= 0) {
            battle.nodes.splice(i, 1);
            battle.shake = 5;
            spawnParticles(n.x, n.y, '#e879f9', 14, 170, 5);
            spawnText(n.x, n.y - 12, 'NÓDULO QUEBRADO!', '#4ade80', 9);
            if (battle.nodes.length === 0) {
              b.nodeRespawnTimer = (battle.def.nodeRespawn || 8.5) * (battle.missingStudy ? 0.65 : 1);
              spawnText(b.x, b.y - b.size, 'ESCUDO CAIU! ATAQUE!', '#4ade80', 10);
            }
          }
          return false;
        }
      }

      const hitHalf = b.size / 2 + bl.size / 2;
      if (Math.abs(bl.x - b.x) < hitHalf && Math.abs(bl.y - b.y) < hitHalf) {
        damageBoss(bl.dmg, bl.pierceArmor, false);
        return false;
      }
      return true;
    });

    battle.eBullets = battle.eBullets.filter((bl) => {
      if (bl.homing > 0) {
        const curAng = Math.atan2(bl.vy, bl.vx);
        const targetAng = Math.atan2(p.y - bl.y, p.x - bl.x);
        let diff = targetAng - curAng;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const nextAng = curAng + Math.max(-bl.homing * dt, Math.min(bl.homing * dt, diff));
        const spd = Math.hypot(bl.vx, bl.vy);
        bl.vx = Math.cos(nextAng) * spd;
        bl.vy = Math.sin(nextAng) * spd;
      }

      bl.x += bl.vx * dt; bl.y += bl.vy * dt; bl.life -= dt;
      if (bl.life <= 0 || bl.x < -24 || bl.x > ARENA_W + 24 || bl.y < -24 || bl.y > ARENA_H + 24) return false;

      if (Math.hypot(bl.x - p.x, bl.y - p.y) < halfP - 2 + bl.size / 2) {
        damagePlayer(battle.bossDamage);
        return false;
      }
      return true;
    });

    battle.mines = battle.mines.filter((m) => {
      m.timer -= dt;
      if (m.timer <= 0) {
        shootRadial(m.x, m.y, 4, battle.def.bulletSpeed * 0.82, Math.PI / 4, m.color, 8);
        spawnParticles(m.x, m.y, m.color, 8, 120, 4);
        return false;
      }
      return true;
    });

    battle.hazards = battle.hazards.filter((h) => {
      if (h.warn > 0) h.warn -= dt;
      else {
        h.active -= dt;
        if (Math.hypot(p.x - h.x, p.y - h.y) < h.r - 4) {
          damagePlayer(Math.max(1, Math.floor(battle.bossDamage * 0.8)));
        }
      }
      return h.active > 0;
    });

    updateBattleHud();
  }

  function updateBattleHud() {
    if (!battle) return;
    const p = battle.player;
    const b = battle.boss;

    el.hudHearts.innerHTML = '';
    const maxShow = Math.min(p.maxHp, 24);
    for (let i = 0; i < maxShow; i++) {
      const pip = document.createElement('span');
      pip.className = i < p.hp ? 'heart-pip' : 'heart-pip empty';
      el.hudHearts.appendChild(pip);
    }

    if (!battle.stats.ultUnlocked) {
      el.hudUltFill.style.width = '0%';
      el.hudUltFill.classList.remove('ready');
      el.hudUltPct.textContent = 'BLOQ.';
    } else {
      const ultPct = Math.floor(p.ult);
      el.hudUltFill.style.width = `${ultPct}%`;
      el.hudUltFill.classList.toggle('ready', ultPct >= 100);
      el.hudUltPct.textContent = ultPct >= 100 ? 'PRONTO!' : `${ultPct}%`;
    }

    const dashPct = p.dashCd <= 0 ? 100 : Math.round((1 - p.dashCd / battle.stats.dashCd) * 100);
    el.hudDashFill.style.width = `${dashPct}%`;

    const hpPct = Math.max(0, (b.hp / b.maxHp) * 100);
    el.hudBossHpFill.style.width = `${hpPct}%`;
    el.hudBossHpText.textContent = `${Math.ceil(b.hp)} / ${b.maxHp}`;
  }

  function renderBattle() {
    if (!battle) return;
    ctx.save();

    if (battle.shake > 0.2) {
      ctx.translate(
        Math.round((Math.random() * 2 - 1) * battle.shake),
        Math.round((Math.random() * 2 - 1) * battle.shake)
      );
    }

    // Neutral Deep-Space / Starship Deck 8-Bit Arena Floor
    ctx.fillStyle = '#111317';
    ctx.fillRect(0, 0, ARENA_W, ARENA_H);

    ctx.strokeStyle = '#1c1f26';
    ctx.lineWidth = 1;
    for (let gx = 0; gx <= ARENA_W; gx += 36) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, ARENA_H); ctx.stroke();
    }
    for (let gy = 0; gy <= ARENA_H; gy += 36) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(ARENA_W, gy); ctx.stroke();
    }

    // Subtle muted pixel starfield dust
    ctx.fillStyle = '#2d323d';
    for (let s = 0; s < 28; s++) {
      const sx = ((s * 97 + 41) % (ARENA_W - 20)) + 10;
      const sy = ((s * 61 + 29) % (ARENA_H - 20)) + 10;
      ctx.fillRect(sx, sy, 2, 2);
    }

    ctx.strokeStyle = battle.boss.phase2 || battle.missingStudy ? '#cf6679' : '#4a5160';
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, ARENA_W - 8, ARENA_H - 8);
    ctx.globalAlpha = 1;

    battle.hazards.forEach((h) => {
      ctx.save();
      if (h.warn > 0) {
        ctx.strokeStyle = h.color; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2); ctx.stroke();
      } else {
        ctx.fillStyle = h.color; ctx.globalAlpha = 0.25 + Math.sin(battle.elapsed * 14) * 0.08;
        ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.85; ctx.strokeStyle = h.color; ctx.lineWidth = 2; ctx.stroke();
      }
      ctx.restore();
    });

    battle.mines.forEach((m) => {
      const blink = Math.floor(m.timer * 12) % 2 === 0;
      ctx.fillStyle = blink ? '#ffffff' : m.color;
      ctx.fillRect(Math.round(m.x - 6), Math.round(m.y - 6), 12, 12);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1;
      ctx.strokeRect(Math.round(m.x - 8), Math.round(m.y - 8), 16, 16);
    });

    battle.rings.forEach((r) => {
      ctx.save();
      ctx.strokeStyle = r.color; ctx.globalAlpha = Math.max(0, r.life / r.maxLife); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    });

    battle.ghosts.forEach((g) => {
      ctx.save();
      ctx.globalAlpha = (g.life / g.maxLife) * 0.38;
      window.pixelSprites.drawPlayerShip(ctx, g.x, g.y, g.angle || 0, battle.elapsed, true, true);
      ctx.restore();
    });

    const b = battle.boss;

    if (b.state === 'telegraph') {
      ctx.save();
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.7)'; ctx.setLineDash([8, 6]); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x + Math.cos(b.angle) * 420, b.y + Math.sin(b.angle) * 420);
      ctx.stroke();
      ctx.restore();
    }

    if (battle.nodes.length > 0 && b.hp > 0) {
      ctx.save();
      battle.nodes.forEach((n) => {
        ctx.strokeStyle = '#e879f9'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.size * 0.82, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    if (b.hp > 0) {
      const bossAngle =
        battle.status === 'dialogue_pre'
          ? Math.PI
          : b.state === 'charge' || b.state === 'telegraph'
            ? b.angle
            : Math.atan2(battle.player.y - b.y, battle.player.x - b.x);
      drawBossSprite(ctx, battle.def, b.x, b.y, b.size, battle.elapsed, b.phase2 || battle.missingStudy, b.hitFlash, bossAngle);
    }

    battle.nodes.forEach((n) => {
      const nx = Math.round(n.x); const ny = Math.round(n.y);
      ctx.fillStyle = n.hitFlash > 0 ? '#ffffff' : '#a855f7';
      ctx.fillRect(nx - 10, ny - 10, 20, 20);
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
      ctx.strokeRect(nx - 10, ny - 10, 20, 20);
      ctx.font = '8px "Press Start 2P", monospace';
      ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff';
      ctx.fillText(`${n.hitsLeft}`, nx, ny + 3);
    });

    const p = battle.player;
    if (p.hp > 0) {
      const blinkSkip = p.invuln > 0 && Math.floor(battle.elapsed * 22) % 2 === 0;
      if (!blinkSkip) {
        const aimAng = battle.status === 'dialogue_pre' ? 0 : Math.atan2(mouse.y - p.y, mouse.x - p.x);
        window.pixelSprites.drawPlayerShip(ctx, p.x, p.y, aimAng, battle.elapsed, p.dashTimer > 0, !!p.isMoving);
      }
    }

    battle.pBullets.forEach((bl) => {
      ctx.fillStyle = bl.color;
      ctx.fillRect(Math.round(bl.x - bl.size / 2), Math.round(bl.y - bl.size / 2), bl.size, bl.size);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(bl.x - 1), Math.round(bl.y - 1), 2, 2);
    });

    battle.eBullets.forEach((bl) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(bl.x - bl.size / 2 - 1), Math.round(bl.y - bl.size / 2 - 1), bl.size + 2, bl.size + 2);
      ctx.fillStyle = bl.color;
      ctx.fillRect(Math.round(bl.x - bl.size / 2), Math.round(bl.y - bl.size / 2), bl.size, bl.size);
    });

    battle.particles.forEach((pt) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x - pt.size / 2), Math.round(pt.y - pt.size / 2), pt.size, pt.size);
      ctx.restore();
    });

    battle.texts.forEach((t) => {
      ctx.save();
      ctx.globalAlpha = Math.min(1, t.life * 2);
      ctx.font = `${t.size}px "Press Start 2P", monospace`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000000';
      ctx.fillText(t.text, Math.round(t.x) + 2, Math.round(t.y) + 2);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, Math.round(t.x), Math.round(t.y));
      ctx.restore();
    });

    if (battle.status === 'intro') {
      ctx.fillStyle = 'rgba(7, 8, 17, 0.72)';
      ctx.fillRect(0, ARENA_H / 2 - 38, ARENA_W, 76);
      ctx.strokeStyle = battle.missingStudy ? '#f43f5e' : battle.def.color;
      ctx.lineWidth = 3;
      ctx.strokeRect(0, ARENA_H / 2 - 38, ARENA_W, 76);

      ctx.textAlign = 'center';
      ctx.font = '9px "Press Start 2P", monospace';
      ctx.fillStyle = battle.missingStudy ? '#f43f5e' : '#facc15';
      ctx.fillText(
        battle.missingStudy ? `⚠ SEM TÓPICO #${battle.def.id} — CHEFE FURIOSO! ⚠` : '⚔ CONFRONTO INICIADO! ⚔',
        ARENA_W / 2, ARENA_H / 2 - 8
      );
      ctx.font = '13px "Press Start 2P", monospace';
      ctx.fillStyle = battle.def.color;
      ctx.fillText(battle.def.name, ARENA_W / 2, ARENA_H / 2 + 18);
    }

    ctx.restore();
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    updateBattle(dt);
    renderBattle();
    if (battle) rafId = requestAnimationFrame(loop);
  }

  // ==========================================================
  // EVENTS & SAVE BACKUP (EXPORT / IMPORT JSON)
  // ==========================================================
  function toggleSound() {
    const on = window.retroAudio.toggle();
    el.btnSound.textContent = on ? '🔊 SOM' : '🔇 MUDO';
  }

  el.btnSound.addEventListener('click', toggleSound);

  el.btnCrt.addEventListener('click', () => {
    state.crt = !state.crt;
    saveState();
    el.crtOverlay.classList.toggle('off', !state.crt);
    window.retroAudio.uiClick();
  });

  [el.tabBtnCampaign, el.tabBtnPlan, el.tabBtnStory].forEach((btn) => {
    btn.addEventListener('click', () => {
      window.retroAudio.uiClick();
      switchTab(btn.dataset.tab);
    });
  });

  el.btnGoToPlan.addEventListener('click', () => {
    window.retroAudio.uiClick();
    if (battle) exitBattleToHub();
    switchTab('plan');
  });

  el.btnCompleteNextTopic.addEventListener('click', () => {
    const nextTopic = window.REACT_CURRICULUM.find((t) => !state.learnedTopics[t.id]);
    if (nextTopic) toggleTopicLearned(nextTopic.id);
  });

  el.btnFight.addEventListener('click', () => startBattle(state.selectedBoss));
  el.btnRetreat.addEventListener('click', () => { window.retroAudio.uiClick(); exitBattleToHub(); });
  el.btnOverlayHub.addEventListener('click', () => { window.retroAudio.uiClick(); exitBattleToHub(); });

  el.btnOverlayRetry.addEventListener('click', () => {
    window.retroAudio.uiClick();
    if (battle && battle.def.id === 26 && battle.status === 'victory') {
      exitBattleToHub();
      switchTab('campaign');
      return;
    }
    startBattle(state.selectedBoss);
  });

  el.btnNextDialogue.addEventListener('click', advanceDialogue);
  el.btnSkipDialogue.addEventListener('click', () => {
    window.retroAudio.uiClick();
    finishDialogue();
  });

  el.chkAutoFire.addEventListener('change', () => {
    state.autoFire = el.chkAutoFire.checked;
    saveState();
  });

  // Export Save JSON
  el.btnExportSave.addEventListener('click', () => {
    window.retroAudio.uiClick();
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'protocolo-horizonte-zero-save.json';
    a.click();
    URL.revokeObjectURL(url);
    showAutoUpToast('💾 Backup exportado! Guarde no Google Drive ou pendrive.');
  });

  // Import Save JSON
  el.btnImportSave.addEventListener('click', () => {
    el.fileImportSave.value = '';
    el.fileImportSave.click();
  });

  el.fileImportSave.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (typeof parsed !== 'object' || !parsed) throw new Error('inválido');
        state = {
          ...defaultState(),
          ...parsed,
          learnedTopics: { ...(parsed.learnedTopics || {}) },
          defeated: { ...(parsed.defeated || {}) },
          seenPre: { ...(parsed.seenPre || {}) }
        };
        saveState();
        window.retroAudio.upgrade();
        if (battle) exitBattleToHub();
        else renderAllUI();
        showAutoUpToast('📂 Backup importado com sucesso!');
      } catch {
        alert('Arquivo de backup inválido! Selecione um arquivo .json exportado por este jogo.');
      }
    };
    reader.readAsText(file);
  });

  el.btnResetSave.addEventListener('click', () => {
    if (confirm('Resetar TODO o progresso da história e dos tópicos de React?')) {
      state = defaultState();
      saveState();
      window.retroAudio.uiClick();
      if (battle) exitBattleToHub();
      else renderAllUI();
    }
  });

  renderAllUI();
})();
