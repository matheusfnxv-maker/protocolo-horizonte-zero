// 8-Bit Pixel-Art Spaceships & Character Portraits Engine
(function () {
  // Helper: renders a character-grid pixel matrix centered at (0, 0)
  function drawMatrix(ctx, rows, palette, pixelSize) {
    const h = rows.length;
    const w = rows[0].length;
    const ox = -Math.floor((w * pixelSize) / 2);
    const oy = -Math.floor((h * pixelSize) / 2);

    for (let r = 0; r < h; r++) {
      const row = rows[r];
      for (let c = 0; c < w; c++) {
        const ch = row[c];
        if (ch === '.' || ch === ' ') continue;
        const col = palette[ch];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(
          Math.round(ox + c * pixelSize),
          Math.round(oy + r * pixelSize),
          Math.ceil(pixelSize),
          Math.ceil(pixelSize)
        );
      }
    }
  }

  // ==========================================================
  // 1. PLAYER 8-BIT SPACESHIP (Faces right = 0 rad, rotates to aim)
  // ==========================================================
  const PLAYER_SHIP = [
    '....DD.....',
    '...DMMD....',
    '..DMMMD....',
    '.DMMMMMD...',
    'DTMMMCCMM..',
    'DTMMMCCMMWW',
    'DTMMMCCMM..',
    '.DMMMMMD...',
    '..DMMMD....',
    '...DMMD....',
    '....DD.....'
  ];

  function drawPlayerShip(ctx, x, y, angle, time, isDashing, isMoving) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.rotate(angle);

    // Thruster flame behind ship
    const flick = Math.floor(time * 24) % 2;
    const flameLen = isDashing ? 11 + flick * 4 : isMoving ? 6 + flick * 3 : 3 + flick * 2;
    ctx.fillStyle = isDashing ? '#f8fafc' : '#d9b86c';
    ctx.fillRect(-13 - flameLen, -3, flameLen, 6);
    ctx.fillStyle = isDashing ? '#8ab4c9' : '#d48c5d';
    ctx.fillRect(-12 - Math.floor(flameLen * 0.65), -2, Math.floor(flameLen * 0.65), 4);

    // Pixel ship body (pixelSize = 2.4 -> ~26px wide crisp fighter)
    const palette = isDashing
      ? { D: '#cbd5e1', M: '#ffffff', C: '#8ab4c9', W: '#ffffff', T: '#ffffff' }
      : { D: '#4a5568', M: '#cfd8e3', C: '#63b3ed', W: '#f7fafc', T: '#718096' };

    drawMatrix(ctx, PLAYER_SHIP, palette, 2.3);
    ctx.restore();
  }

  // ==========================================================
  // 2. 10 DISTINCT 8-BIT ENEMY SPACESHIP CLASSES (Face right = 0 rad)
  // ==========================================================
  const BOSS_SHIPS = {
    // Patrol Pod / Security Drone Ship
    slime: [
      '...DDDD....',
      '..DMMMMD...',
      '.DMMCCMMD..',
      'DTMMMMMMMD.',
      'DTMMCCCCMWW',
      'DTMMCCCCMWW',
      'DTMMMMMMMD.',
      '.DMMCCMMD..',
      '..DMMMMD...',
      '...DDDD....'
    ],
    // Heavy Armored Dreadnought
    golem: [
      '..DDDDDD...',
      '.DMMMMMMWW.',
      'DTMMAAAMMD.',
      'DTMMMMMMMD.',
      'DTMMCCCMMWW',
      'DTMMCCCMMWW',
      'DTMMMMMMMD.',
      'DTMMAAAMMD.',
      '.DMMMMMMWW.',
      '..DDDDDD...'
    ],
    // Swept Assault Gunship
    flame: [
      '....DDD....',
      '...DMMMD...',
      '..DMMAMMW..',
      '.DMMMMMD...',
      'DTMMCCCMMWW',
      'DTMMCCCMMWW',
      '.DMMMMMD...',
      '..DMMAMMW..',
      '...DMMMD...',
      '....DDD....'
    ],
    // Diamond Stealth Interceptor
    prism: [
      '....DD.....',
      '...DAAD....',
      '..DAMMAD...',
      '.DAMCCMAD..',
      'DTAMCCMMMWW',
      'DTAMCCMMMWW',
      '.DAMCCMAD..',
      '..DAMMAD...',
      '...DAAD....',
      '....DD.....'
    ],
    // Carrier / Swarm Mothership
    spider: [
      '.DD....DD..',
      'DMMD..DMMD.',
      '.DMMD.DMD..',
      '..DMMMMMD..',
      'DTMMCCCMMWW',
      'DTMMCCCMMWW',
      '..DMMMMMD..',
      '.DMMD.DMD..',
      'DMMD..DMMD.',
      '.DD....DD..'
    ],
    // Agile Razor Fighter
    shadow: [
      '.DDD.......',
      '..DMMD.....',
      '...DMMMD...',
      '.DDMMMMMWW.',
      'DTMMCCMMMWW',
      'DTMMCCMMMWW',
      '.DDMMMMMWW.',
      '...DMMMD...',
      '..DMMD.....',
      '.DDD.......'
    ],
    // Cryo Frigate (Wide Stabilizers)
    cryo: [
      '....DDD....',
      '.DD.DMD.DD.',
      'DAADMMMDAAW',
      '..DMMMMMD..',
      'DTMMCCCMMWW',
      'DTMMCCCMMWW',
      '..DMMMMMD..',
      'DAADMMMDAAW',
      '.DD.DMD.DD.',
      '....DDD....'
    ],
    // Valkyrie Heavy Strike Wing
    dragon: [
      'DD.........',
      'DMMD.......',
      '.DMMMD..WW.',
      '..DMMMMMMD.',
      'DTMMCCCMMWW',
      'DTMMCCCMMWW',
      '..DMMMMMMD.',
      '.DMMMD..WW.',
      'DMMD.......',
      'DD.........'
    ],
    // Tri-Core Experimental Warship
    chimera: [
      '..DD..DD...',
      '.DMMD.DMW..',
      'DTMMMMMMD..',
      '.DMMCCMMD..',
      'DTMMCCCMMWW',
      'DTMMCCCMMWW',
      '.DMMCCMMD..',
      'DTMMMMMMD..',
      '.DMMD.DMW..',
      '..DD..DD...'
    ],
    // Orbital Command Core Mothership
    architect: [
      '...DDDDD...',
      '.DDAMMMAD..',
      'DAAMCCCMWW.',
      '.DMMCCCMMD.',
      'DTMMCCCCMWW',
      'DTMMCCCCMWW',
      '.DMMCCCMMD.',
      'DAAMCCCMWW.',
      '.DDAMMMAD..',
      '...DDDDD...'
    ]
  };

  function drawBossShip(ctx, def, cx, cy, size, time, enraged, hitFlash, angle = Math.PI) {
    const matrix = BOSS_SHIPS[def.style] || BOSS_SHIPS.golem;
    const px = Math.max(2.6, size / 10);

    ctx.save();
    ctx.translate(Math.round(cx), Math.round(cy));

    // Enraged / Furious subtle warning reticle ring
    if (enraged) {
      const pulse = 3 + Math.sin(time * 12) * 2;
      ctx.strokeStyle = '#cf6679';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, Math.round(size * 0.65 + pulse), 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.rotate(angle);

    // Dual engine thruster exhaust pixels at rear (-X)
    const flick = Math.floor(time * 20) % 2;
    const tLen = Math.round(px * (1.8 + flick * 0.9));
    ctx.fillStyle = enraged ? '#cf6679' : def.accent;
    ctx.fillRect(Math.round(-size * 0.56 - tLen), Math.round(-px * 1.4), tLen, Math.round(px * 0.9));
    ctx.fillRect(Math.round(-size * 0.56 - tLen), Math.round(px * 0.5), tLen, Math.round(px * 0.9));

    const palette = hitFlash > 0
      ? { D: '#ffffff', M: '#ffffff', A: '#ffffff', C: '#1f2937', W: '#ffffff', T: '#ffffff' }
      : {
          D: '#2a2f3a',
          M: def.color,
          A: def.accent,
          C: enraged ? '#e05263' : def.eyeColor,
          W: '#e5e7eb',
          T: '#525968'
        };

    drawMatrix(ctx, matrix, palette, px);
    ctx.restore();
  }

  // ==========================================================
  // 3. 8-BIT PIXEL-ART CHARACTER PORTRAITS FOR EVERY SPEAKER
  // ==========================================================
  const PORTRAIT_PROFILES = {
    // Protagonist
    'LUCAS':     { kind: 'human', skin: '#e8be9e', hair: '#4a3222', hairStyle: 'messy', suit: '#4a6b7c', accent: '#8ab4c9', eyes: '#1e293b' },
    'O CRIADOR': { kind: 'human', skin: '#b8d8e6', hair: '#5f8799', hairStyle: 'messy', suit: '#2c4c5c', accent: '#8ab4c9', eyes: '#e0f2fe', holo: true, beard: true },

    // Act I
    'CERBERUS':  { kind: 'robot', hull: '#64748b', trim: '#cbd5e1', visor: '#72b38a', antenna: true },
    'HELENA':    { kind: 'human', skin: '#ebc4a8', hair: '#3b2418', hairStyle: 'bun', suit: '#d8dde6', accent: '#60a5fa', eyes: '#1e293b', glasses: true },
    'MARCOS':    { kind: 'human', skin: '#c9936d', hair: '#2b2d30', hairStyle: 'buzz', suit: '#4b5563', accent: '#cf6679', eyes: '#111827', scar: true },
    'SATO':      { kind: 'human', skin: '#e3bb98', hair: '#cbd5e1', hairStyle: 'short', suit: '#3d634d', accent: '#72b38a', eyes: '#1f2937', beard: true },
    'VÂNIA':     { kind: 'human', skin: '#b97e56', hair: '#1e1b24', hairStyle: 'long', suit: '#9a5a32', accent: '#d9b86c', eyes: '#111827', headset: true },
    'VESPA-REI': { kind: 'drone', hull: '#b89635', trim: '#272a30', visor: '#fef08a' },
    'BRUNO':     { kind: 'human', skin: '#d19a72', hair: '#3d2817', hairStyle: 'short', suit: '#a35629', accent: '#f59e0b', eyes: '#1e293b', goggles: true, beard: true },
    'CLARA':     { kind: 'human', skin: '#f0ceba', hair: '#1f2430', hairStyle: 'bob', suit: '#4c7585', accent: '#a5f3fc', eyes: '#0f172a', visor: true },

    // Act II
    'KAITO':     { kind: 'helmet', hull: '#cbd5e1', trim: '#cf6679', visor: '#38bdf8' },
    'REN':       { kind: 'helmet', hull: '#374151', trim: '#cf6679', visor: '#f43f5e' },
    'ARTUR':     { kind: 'human', skin: '#d9ad8b', hair: '#525968', hairStyle: 'short', suit: '#364b6e', accent: '#93c5fd', eyes: '#111827', glasses: true, headset: true },
    'ÁRBITRO':   { kind: 'robot', hull: '#4e3f6e', trim: '#c4b5fd', visor: '#e9d5ff', monolith: true },
    'SOFIA':     { kind: 'human', skin: '#e2b696', hair: '#2e2236', hairStyle: 'bob', suit: '#3e4770', accent: '#a5b4fc', eyes: '#1e1b4b', beret: true },
    'DANTE':     { kind: 'human', skin: '#c48d68', hair: '#1f1d20', hairStyle: 'messy', suit: '#6e2c32', accent: '#e5e7eb', eyes: '#111827', scar: true, headband: true },
    'BEATRIZ':   { kind: 'human', skin: '#eed0be', hair: '#475569', hairStyle: 'bun', suit: '#3b6475', accent: '#cffafe', eyes: '#0f172a', glasses: true },
    'TITÃ-7':    { kind: 'robot', hull: '#785a2a', trim: '#d9b86c', visor: '#facc15', heavy: true },
    'CALEB':     { kind: 'human', skin: '#bd855e', hair: '#262328', hairStyle: 'hood', suit: '#5c343e', accent: '#cbd5e1', eyes: '#111827', beard: true },
    'ECO-09':    { kind: 'ai', hull: '#3b2454', trim: '#c084fc', visor: '#f8fafc', glitch: true },
    'VICTOR':    { kind: 'human', skin: '#d1a17e', hair: '#cbd5e1', hairStyle: 'cap', suit: '#63292d', accent: '#d9b86c', eyes: '#111827', beard: true },

    // Act III
    'MAYA':      { kind: 'human', skin: '#e6c2a8', hair: '#4a3659', hairStyle: 'hood', suit: '#59426b', accent: '#f0abfc', eyes: '#1e1b4b' },
    'HÉLIO':     { kind: 'human', skin: '#dec0a4', hair: '#e5e7eb', hairStyle: 'short', suit: '#6b5a34', accent: '#facc15', eyes: '#1f2937', monocle: true, beard: true },
    'LÍVIA':     { kind: 'human', skin: '#e8c1a5', hair: '#2c3d40', hairStyle: 'long', suit: '#2e5e5a', accent: '#5eead4', eyes: '#0f172a', glasses: true },
    'ÔMEGA':     { kind: 'robot', hull: '#9ca3af', trim: '#f3f4f6', visor: '#ef4444', heavy: true },
    'GABRIEL':   { kind: 'human', skin: '#d8a682', hair: '#3b281c', hairStyle: 'short', suit: '#2f496e', accent: '#d9b86c', eyes: '#1e293b' },
    'SARA':      { kind: 'human', skin: '#ebc5ab', hair: '#522c24', hairStyle: 'long', suit: '#693b52', accent: '#f9a8d4', eyes: '#1e293b', beret: true },
    'AURA':      { kind: 'ai', hull: '#1f3640', trim: '#8ab4c9', visor: '#a5f3fc' },

    // Extra Void Protocols (27-33)
    'VÁCUO-01':       { kind: 'ai', hull: '#262930', trim: '#94a3b8', visor: '#e2e8f0' },
    'FÚRIA SOLAR':    { kind: 'robot', hull: '#8c441c', trim: '#facc15', visor: '#fef08a', heavy: true },
    'PARADOXO':       { kind: 'human', skin: '#94b8c7', hair: '#2a3e47', hairStyle: 'messy', suit: '#26343d', accent: '#8ab4c9', eyes: '#ffffff', holo: true },
    'MURALHA':        { kind: 'robot', hull: '#4b5563', trim: '#cbd5e1', visor: '#cf6679', heavy: true },
    'SUSSURRO':       { kind: 'ai', hull: '#2e1f40', trim: '#a594c7', visor: '#e9d5ff', glitch: true },
    'ARQUITETO ZERO': { kind: 'ai', hull: '#4a2330', trim: '#8ab4c9', visor: '#facc15', glitch: true },
    'HORIZONTE':      { kind: 'ai', hull: '#1f232b', trim: '#f8fafc', visor: '#c084fc' }
  };

  function drawPortrait(canvas, speaker, fallbackColor = '#8ab4c9', talkingFrame = 0) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const p = 4; // 14x14 pixel grid on 56x56 canvas

    ctx.clearRect(0, 0, w, h);

    // Neutral dark sci-fi portrait backdrop + subtle frame lines
    ctx.fillStyle = '#13151a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1b1e25';
    for (let y = 0; y < 14; y += 2) {
      ctx.fillRect(0, y * p, w, p);
    }

    const px = (x, y, cw, ch, col) => {
      ctx.fillStyle = col;
      ctx.fillRect(x * p, y * p, cw * p, ch * p);
    };

    const prof = PORTRAIT_PROFILES[speaker] || {
      kind: 'robot',
      hull: '#4b5563',
      trim: fallbackColor,
      visor: '#e5e7eb'
    };

    const mouthOpen = talkingFrame % 2 === 1;

    if (prof.kind === 'human') {
      // Shoulders / Uniform
      px(2, 11, 10, 3, prof.suit);
      px(5, 11, 4, 3, prof.accent);
      px(6, 10, 2, 2, prof.skin); // Neck

      // Back hair (long/bob/hood)
      if (prof.hairStyle === 'long') {
        px(3, 3, 8, 9, prof.hair);
      } else if (prof.hairStyle === 'bob') {
        px(3, 3, 8, 7, prof.hair);
      } else if (prof.hairStyle === 'hood') {
        px(2, 2, 10, 10, prof.suit);
        px(3, 3, 8, 8, '#13151a');
      }

      // Face
      px(4, 4, 6, 6, prof.skin);

      // Hair top
      if (prof.hairStyle === 'messy') {
        px(4, 2, 6, 2, prof.hair);
        px(3, 3, 2, 2, prof.hair);
        px(9, 3, 2, 2, prof.hair);
        px(5, 3, 2, 1, prof.hair);
      } else if (prof.hairStyle === 'bun') {
        px(5, 1, 4, 2, prof.hair);
        px(4, 3, 6, 1, prof.hair);
        px(3, 4, 1, 2, prof.hair);
        px(10, 4, 1, 2, prof.hair);
      } else if (prof.hairStyle === 'buzz') {
        px(4, 3, 6, 1, prof.hair);
      } else if (prof.hairStyle === 'short') {
        px(4, 2, 6, 2, prof.hair);
        px(3, 3, 1, 2, prof.hair);
        px(10, 3, 1, 2, prof.hair);
      } else if (prof.hairStyle === 'cap') {
        px(3, 2, 8, 2, prof.suit);
        px(4, 1, 6, 1, prof.accent);
        px(3, 4, 8, 1, '#1f232a');
      } else if (prof.hairStyle === 'long' || prof.hairStyle === 'bob') {
        px(4, 2, 6, 2, prof.hair);
      }

      if (prof.beret) {
        px(3, 2, 8, 2, prof.suit);
        px(9, 2, 1, 1, prof.accent);
      }
      if (prof.headband) {
        px(4, 4, 6, 1, prof.accent);
      }
      if (prof.goggles) {
        px(4, 3, 2, 2, '#d9b86c');
        px(8, 3, 2, 2, '#d9b86c');
        px(6, 3, 2, 1, '#374151');
      }

      // Eyes
      px(5, 6, 1, 1, prof.eyes);
      px(8, 6, 1, 1, prof.eyes);

      if (prof.glasses) {
        px(4, 6, 3, 1, 'rgba(255,255,255,0.28)');
        px(7, 6, 3, 1, 'rgba(255,255,255,0.28)');
        px(6, 6, 2, 1, '#4b5563');
      }
      if (prof.monocle) {
        px(7, 5, 3, 3, 'rgba(250,204,21,0.22)');
        px(8, 6, 1, 1, prof.eyes);
        px(9, 7, 1, 3, '#d9b86c');
      }
      if (prof.visor) {
        px(4, 5, 6, 2, 'rgba(165,243,252,0.35)');
        px(5, 6, 1, 1, prof.eyes);
        px(8, 6, 1, 1, prof.eyes);
      }
      if (prof.scar) {
        px(8, 5, 1, 3, '#9c4a4a');
      }
      if (prof.headset) {
        px(3, 6, 1, 3, '#d9b86c');
        px(4, 8, 2, 1, '#9ca3af');
      }

      // Beard
      if (prof.beard) {
        px(4, 8, 6, 2, prof.hair);
      }

      // Talking mouth!
      if (mouthOpen) {
        px(6, 8, 2, 2, '#3b1d1e');
        px(6, 8, 2, 1, '#e6e8ec');
      } else {
        px(6, 8, 2, 1, prof.beard ? '#1f232a' : '#7a4b44');
      }

      // Hologram subtle scanlines
      if (prof.holo) {
        ctx.fillStyle = 'rgba(138, 180, 201, 0.18)';
        for (let y = 0; y < 14; y += 2) ctx.fillRect(0, y * p, w, p);
      }
    } else if (prof.kind === 'helmet') {
      // Fighter Pilot Helmet
      px(2, 11, 10, 3, prof.hull);
      px(5, 11, 4, 3, prof.trim);
      px(3, 3, 8, 8, prof.hull);
      px(5, 2, 4, 1, prof.trim);
      px(4, 5, 6, 3, prof.visor);
      px(5, 5, 2, 1, '#ffffff'); // Glint
      px(5, 9, 4, 1, mouthOpen ? prof.trim : '#1f2937');
    } else if (prof.kind === 'drone') {
      // Insectoid Industrial Drone
      px(4, 2, 1, 2, prof.trim);
      px(9, 2, 1, 2, prof.trim);
      px(3, 4, 8, 6, prof.hull);
      px(2, 5, 10, 4, prof.hull);
      px(4, 6, 2, 2, prof.visor);
      px(8, 6, 2, 2, prof.visor);
      px(6, 5, 2, 1, prof.visor);
      px(5, 9, 4, 1, mouthOpen ? prof.visor : '#181a20');
      px(3, 11, 8, 3, prof.trim);
    } else if (prof.kind === 'ai') {
      // Ethereal AI / Void Core Visage
      px(3, 2, 8, 10, prof.hull);
      px(4, 3, 6, 8, '#13151a');
      px(4, 3, 6, 1, prof.trim);
      px(4, 10, 6, 1, prof.trim);
      // Glowing digital eyes / core
      px(5, 5, 1, 2, prof.visor);
      px(8, 5, 1, 2, prof.visor);
      // Voice equalizer bars animate while speaking!
      if (mouthOpen) {
        px(5, 8, 1, 2, prof.trim);
        px(6, 7, 2, 3, prof.visor);
        px(8, 8, 1, 2, prof.trim);
      } else {
        px(5, 8, 4, 1, prof.trim);
      }
      if (prof.glitch && mouthOpen) {
        px(2, 5, 2, 1, prof.trim);
        px(10, 8, 2, 1, prof.visor);
      }
    } else {
      // Sci-Fi Robot / Armored Mech
      if (prof.antenna) {
        px(6, 1, 2, 2, prof.trim);
      }
      px(2, 11, 10, 3, prof.hull);
      px(4, 11, 6, 2, prof.trim);
      px(3, 3, 8, 8, prof.hull);
      px(3, 3, 8, 1, prof.trim);
      if (prof.heavy) {
        px(2, 4, 1, 6, prof.trim);
        px(11, 4, 1, 6, prof.trim);
      }
      if (prof.monolith) {
        px(6, 4, 2, 5, prof.visor);
      } else {
        px(4, 5, 6, 2, prof.visor);
        px(5, 5, 2, 1, '#ffffff');
      }
      // Robot speaker grill
      px(5, 8, 4, 2, '#1f232a');
      if (mouthOpen) {
        px(5, 8, 1, 2, prof.visor);
        px(7, 8, 2, 1, prof.visor);
      }
    }
  }

  window.pixelSprites = {
    drawPlayerShip,
    drawBossShip,
    drawPortrait
  };
})();
