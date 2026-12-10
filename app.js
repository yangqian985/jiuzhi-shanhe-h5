(() => {
  'use strict';

  /* ========================================================================
     1. 五重山河历史数据与寻史手札彩蛋
     ======================================================================== */
  const STATIONS = [
    {
      index: 0,
      num: '壹',
      seal: '启',
      sealType: 'yin',
      title: '星火启程',
      era: '1934年10月',
      place: '江西瑞金 · 于都河',
      hudText: '壹 · 瑞金启程（1934）',
      barText: '01 / 瑞金 · 星火启程',
      beaconLitLabel: '已点亮 · 启字印',
      storyHtml:
        '<strong class="hist-key">1934年10月</strong>中旬，中央红军主力<strong class="hist-key">8.6万余人</strong>从江西于都河畔集结出发，踏上战略转移征程。当地百姓拆下自家门板、床板架起浮桥，提灯在寒风中送别子弟兵，点亮了长征最初的微光。',
      spirit: '“每一座浮桥背后，都是军民鱼水情深的起点。”',
      easter: {
        title: '于都河夜渡手札',
        excerpt: '“一连数个秋夜，于都河上浮桥星灯绵延。七旬老翁把准备做寿材的松木板扛到河边，只说一句：红军走了还会回来的。”',
        source: '—— 长征出发地口述史料摘录（1934.10）'
      },
      quiz: {
        question: '1934年10月，中央红军长征出发时集结渡过的第一条大河是？',
        options: ['于都河', '大渡河', '金沙江'],
        answer: 0,
        explain: '答对了！于都河被称为“长征第一渡”，已为你盖下「启」字阴刻朱砂印。'
      }
    },
    {
      index: 1,
      num: '贰',
      seal: '明',
      sealType: 'yang',
      title: '转折之光',
      era: '1935年1月',
      place: '贵州遵义 · 琵琶桥畔',
      hudText: '贰 · 遵义转折（1935）',
      barText: '02 / 遵义 · 转折之光',
      beaconLitLabel: '已点亮 · 明字印',
      storyHtml:
        '<strong class="hist-key">1935年1月15日至17日</strong>，中共中央在遵义老城这座二层砖木拱廊小楼召开政治局扩大会议。会议在最危急关头挽救了党、挽救了红军、挽救了中国革命，成为生死攸关的<strong class="hist-key">伟大转折点</strong>。',
      spirit: '“实事求是、独立自主，如二楼窗格透出的明灯照亮前路。”',
      easter: {
        title: '遵义会址灯火纪实',
        excerpt: '“二楼二十七平方米的会议室里，一张栗色长桌、一盏煤油挂灯，三昼夜的坦诚争鸣，决定了中国革命走向胜利的航向。”',
        source: '—— 遵义会议纪念馆陈列档案摘录（1935.01）'
      },
      quiz: {
        question: '遵义会议在中国革命历史上被公认为什么关键节点？',
        options: ['生死攸关的伟大转折点', '长征胜利会师之地', '土地革命开端'],
        answer: 0,
        explain: '回答正确！遵义会议开启了党独立自主解决中国革命实际问题的新阶段，已盖下「明」字阳刻朱砂印。'
      }
    },
    {
      index: 2,
      num: '叁',
      seal: '勇',
      sealType: 'yin',
      title: '铁索飞渡',
      era: '1935年5月',
      place: '四川泸定 · 大渡河',
      hudText: '叁 · 飞夺泸定（1935）',
      barText: '03 / 泸定 · 铁索飞渡',
      beaconLitLabel: '已点亮 · 勇字印',
      storyHtml:
        '<strong class="hist-key">1935年5月29日</strong>，红四团冒雨强行军一昼夜奔袭<strong class="hist-key">240华里</strong>抵达泸定桥。面对仅剩<strong class="hist-key">十三根</strong>光铁索的绝险，<strong class="hist-key">22名勇士</strong>攀援铁索冒火冲锋，一举夺桥开辟北上通道。',
      spirit: '“金沙水拍云崖暖，大渡桥横铁索寒。”',
      easter: {
        title: '红四团行军电报摘录',
        excerpt: '“一昼夜强行军二百四十里，大雨滂沱、山路泥泞，战士们仅凭火把与双脚跑赢了时间，硬是从十三根冰冷铁索上趟出一条生路。”',
        source: '—— 飞夺泸定桥战史资料摘录（1935.05）'
      },
      quiz: {
        question: '飞夺泸定桥战斗中，冒着枪林弹雨攀援铁索突击的勇士共有多少位？',
        options: ['12位勇士', '22位勇士', '36位勇士'],
        answer: 1,
        explain: '答对了！22位勇士以大无畏英雄气概飞夺泸定桥，已为你盖下「勇」字阴刻朱砂印。'
      }
    },
    {
      index: 3,
      num: '肆',
      seal: '坚',
      sealType: 'yang',
      title: '雪岭丹心',
      era: '1935年6月—8月',
      place: '四川夹金山 · 松潘草地',
      hudText: '肆 · 雪岭丹心（1935）',
      barText: '04 / 夹金山 · 雪岭丹心',
      beaconLitLabel: '已点亮 · 坚字印',
      storyHtml:
        '身穿单薄衣衫的红军迎着风雪翻越海拔<strong class="hist-key">4000多米</strong>的夹金山，又在泥潭遍布的茫茫草地艰难跋涉。凭着钢铁信念与彼此搀扶的战友情，革命火种在<strong class="hist-key">极寒绝境</strong>中生生不息、愈烧愈旺。',
      spirit: '“纵使风雪漫漫、草泽无边，信仰永远是最滚烫的火光。”',
      easter: {
        title: '翻越夹金山军需手记',
        excerpt: '“山顶空气稀薄、风雪如刀。行前每人发一把辣椒姜汤驱寒，战友们手挽手喊着号子一步步跨过雪线，没有一个人轻言放弃。”',
        source: '—— 红军翻雪山过草地回忆录摘录（1935.06）'
      },
      quiz: {
        question: '中央红军在长征途中翻越的第一座大雪山是哪一座？',
        options: ['夹金山', '长白山', '昆仑山'],
        answer: 0,
        explain: '答对了！夹金山是中央红军翻越的第一座大雪山，已为你盖下「坚」字阳刻朱砂印。'
      }
    },
    {
      index: 4,
      num: '伍',
      seal: '汇',
      sealType: 'yin',
      title: '三军会师',
      era: '1936年10月',
      place: '甘肃会宁 · 会师楼',
      hudText: '伍 · 会宁会师（1936）',
      barText: '05 / 会宁 · 三军会师',
      beaconLitLabel: '已点亮 · 汇字印',
      storyHtml:
        '<strong class="hist-key">1936年10月</strong>，红一、红二、红四方面军在甘肃会宁及宁夏将台堡胜利会师，为<strong class="hist-key">两万五千里</strong>长征画上壮丽句号。如今恰逢胜利<strong class="hist-key">90周年</strong>，长征精神在新时代青年手中接续奔涌。',
      spirit: '“每一代人有每一代人的长征路，每一代人都要走好自己的长征路。”',
      easter: {
        title: '会宁会师捷报记事',
        excerpt: '“西津门城楼下锣鼓喧天，历经两年风霜的三军将士紧紧相拥。这一刻，两万五千里的星火汇成照耀新中国黎明的火炬。”',
        source: '—— 红军三大主力会师纪念馆史料摘录（1936.10）'
      },
      quiz: {
        question: '2026年是中国工农红军长征胜利多少周年？',
        options: ['80周年', '90周年', '100周年'],
        answer: 1,
        explain: '答对了！1936—2026，恰逢红军长征胜利90周年，已为你盖下「汇」字阴刻朱砂印！'
      }
    }
  ];

  const SCENES = [
    { id: 0, name: '九秩山河', sub: '1936 — 2026', src: 'assets/00_cover.jpg', webp: 'assets/00_cover.webp', bg: '#f3dcc2' },
    { id: 1, name: '星火启程', sub: '1934 · 瑞金', src: 'assets/01_ruijin.jpg', webp: 'assets/01_ruijin.webp', bg: '#f0cfa8' },
    { id: 2, name: '转折之光', sub: '1935 · 遵义', src: 'assets/02_zunyi.jpg', webp: 'assets/02_zunyi.webp', bg: '#f7e0c7' },
    { id: 3, name: '铁索飞渡', sub: '1935 · 泸定', src: 'assets/03_luding.jpg', webp: 'assets/03_luding.webp', bg: '#f7dec3' },
    { id: 4, name: '雪岭丹心', sub: '1935 · 夹金山', src: 'assets/04_snow_grass.jpg', webp: 'assets/04_snow_grass.webp', bg: '#f9e2c9' },
    { id: 5, name: '三军会师', sub: '1936 · 会宁', src: 'assets/05_huining.jpg', webp: 'assets/05_huining.webp', bg: '#f9e0c6' }
  ];

  const PAGE_LABELS = [
    '序卷 · 1936—2026',
    ...STATIONS.map((s) => s.hudText),
    '终章 · 文创明信片'
  ];

  const BAR_LABELS = [
    '纸雕长征卷 · 五景漫游',
    ...STATIONS.map((s) => s.barText),
    '终章 · 薪火传卷'
  ];

  const DESKTOP_STEP_LABELS = ['序卷', '第 1 / 5 站', '第 2 / 5 站', '第 3 / 5 站', '第 4 / 5 站', '第 5 / 5 站', '终章'];

  const FLIGHT_CAPTIONS_FWD = [
    '星火者，可以燎原',
    '山重水复，拨云见日',
    '铁索横江，飞夺天堑',
    '更喜岷山千里雪',
    '三军过后尽开颜'
  ];
  const FLIGHT_CAPTIONS_BWD = [
    '回溯 · 薪火初燃',
    '回溯 · 转折之光',
    '回溯 · 铁索飞渡',
    '回溯 · 雪岭丹心',
    '回溯 · 三军会师'
  ];

  /* ========================================================================
     2. 状态与持久化（真实跨设备接力编号 · 从 00001 起）
     ======================================================================== */
  const STORAGE_KEY = 'jiuzhi_longmarch_h5_v2';
  const IS_ECS_OR_LOCAL =
    window.location.hostname.endsWith('mywk.online') ||
    window.location.hostname === '118.31.220.194' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname === 'localhost';
  const RELAY_API_CLAIM = IS_ECS_OR_LOCAL
    ? '/api/relay/claim'
    : 'https://h5.mywk.online/api/relay/claim';

  function generateClientId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'jz-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
  }

  let state = {
    lit: [false, false, false, false, false],
    clientId: '',
    relayNumber: null,
    relayClaimed: false
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && Array.isArray(saved.lit) && saved.lit.length === 5) {
      state.lit = saved.lit.map(Boolean);
    }
    if (saved && typeof saved.clientId === 'string' && saved.clientId.length >= 8) {
      state.clientId = saved.clientId;
    } else {
      state.clientId = generateClientId();
    }
    if (saved && saved.relayClaimed === true && Number.isInteger(saved.relayNumber) && saved.relayNumber >= 1) {
      state.relayNumber = saved.relayNumber;
      state.relayClaimed = true;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {
    if (!state.clientId) state.clientId = generateClientId();
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      /* ignore */
    }
  }

  function getEffectiveRelayNumber() {
    return Number.isInteger(state.relayNumber) && state.relayNumber >= 1 ? state.relayNumber : 1;
  }

  function updateRelayDisplay() {
    if (!relayNumberDisplay) return;
    relayNumberDisplay.textContent = String(getEffectiveRelayNumber()).padStart(5, '0');
  }

  let relayClaimPromise = null;
  function ensureRelayClaimed() {
    if (state.relayClaimed && Number.isInteger(state.relayNumber) && state.relayNumber >= 1) {
      updateRelayDisplay();
      return Promise.resolve(state.relayNumber);
    }
    if (relayClaimPromise) return relayClaimPromise;

    relayClaimPromise = (async () => {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 2500) : null;
      try {
        const res = await fetch(RELAY_API_CLAIM, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ clientId: state.clientId }),
          cache: 'no-store',
          signal: controller ? controller.signal : undefined
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        const num = Number(data && data.relayNumber);
        if (Number.isInteger(num) && num >= 1) {
          state.relayNumber = num;
          state.relayClaimed = true;
          persistState();
          updateRelayDisplay();
          return num;
        }
      } catch (_) {
        /* 静态镜像或离线环境下静默兜底，保证零报错与秒开体验 */
      } finally {
        if (timer) clearTimeout(timer);
        relayClaimPromise = null;
      }
      updateRelayDisplay();
      return getEffectiveRelayNumber();
    })();
    return relayClaimPromise;
  }

  let currentChapter = 0; // 0=序卷, 1..5=五站, 6=终章
  let isFlying = false;
  let activeStationIndex = 0;
  let selectedSceneId = 5;
  let selectedQuote = '走好新时代的长征路，青春与山河同行。';
  let bgmPlaying = false;
  let userMutedBgm = false;
  let bgmTimer = null;
  let audioCtx = null;
  let noiseBuffer = null;
  let paperNoiseBuffer = null;
  let reverbNode = null;
  let bgmBus = null;
  let currentPostcardBlobUrl = null;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     3. 庄重展厅级声景体系：低沉大提琴展厅长音 + 高清晰物理材质拟音（宣纸翻页/竹木轻叩/实木印章/硬卡翻面）
     ======================================================================== */
  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    if (audioCtx && !noiseBuffer) {
      // 低中频棕噪（用于印章落纸厚重底噪与微风底衬）
      const len = Math.floor(audioCtx.sampleRate * 1.2);
      noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.045 * white) / 1.045;
        data[i] = last * 3.2;
      }
    }
    if (audioCtx && !paperNoiseBuffer) {
      // 高频清晰宣纸纤维噪波（保留 1.2kHz~6kHz 真实纸张沙沙摩擦频段，手机/电脑扬声器均清晰可辨）
      const len = Math.floor(audioCtx.sampleRate * 1.5);
      paperNoiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = paperNoiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.03;
        b1 = 0.985 * b1 + w * 0.05;
        b2 = 0.950 * b2 + w * 0.09;
        const grain = 0.85 + 0.15 * Math.sin(i * 0.017) * Math.cos(i * 0.043);
        data[i] = Math.max(-1, Math.min(1, (w * 0.62 + (b0 + b1 + b2) * 0.55) * grain));
      }
    }
    if (audioCtx && !reverbNode) {
      // 生成 2.0 秒温暖展厅混响脉冲，消除干涩电子味
      const rate = audioCtx.sampleRate;
      const len = Math.floor(rate * 2.0);
      const impulse = audioCtx.createBuffer(2, len, rate);
      for (let ch = 0; ch < 2; ch++) {
        const buf = impulse.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const decay = Math.pow(1 - i / len, 2.9);
          lp = lp * 0.72 + (Math.random() * 2 - 1) * 0.28;
          buf[i] = lp * decay * 0.42;
        }
      }
      const conv = audioCtx.createConvolver();
      conv.buffer = impulse;
      const wet = audioCtx.createGain();
      wet.gain.value = 0.48;
      conv.connect(wet);
      wet.connect(audioCtx.destination);
      reverbNode = conv;
    }
  }

  // 首次触摸/点击即刻唤醒 WebAudio，保证未开背景音乐时交互音效也立刻清脆可闻
  ['pointerdown', 'touchstart', 'keydown'].forEach((evName) => {
    window.addEventListener(evName, () => ensureAudio(), { once: true, passive: true });
  });

  // 高清晰宣纸 / 卡纸摩擦拟音（物理双极点带通 + 真实纸张包络）
  function playCrispPaper(duration = 0.36, volume = 0.28, startFreq = 1600, midFreq = 3200, endFreq = 1100, delay = 0, q = 1.15) {
    ensureAudio();
    if (!audioCtx || !paperNoiseBuffer) return;
    try {
      const now = audioCtx.currentTime + delay;
      const src = audioCtx.createBufferSource();
      src.buffer = paperNoiseBuffer;

      const hp = audioCtx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 520;

      const bp = audioCtx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(startFreq, now);
      bp.frequency.exponentialRampToValueAtTime(Math.max(300, midFreq), now + duration * 0.36);
      bp.frequency.exponentialRampToValueAtTime(Math.max(260, endFreq), now + duration);
      bp.Q.value = q;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.045, duration * 0.22));
      gain.gain.exponentialRampToValueAtTime(volume * 0.48, now + duration * 0.65);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(hp);
      hp.connect(bp);
      bp.connect(gain);
      gain.connect(audioCtx.destination);
      if (reverbNode) {
        const wetSend = audioCtx.createGain();
        wetSend.gain.value = 0.24;
        gain.connect(wetSend);
        wetSend.connect(reverbNode);
      }
      src.start(now, Math.random() * 0.45, duration + 0.06);
    } catch (_) {
      /* ignore */
    }
  }

  // 竹木/玉石轻叩拟音（按钮/选项/缩略图/进度点清脆触感）
  function playWoodClick(pitch = 720, volume = 0.22, delay = 0) {
    ensureAudio();
    if (!audioCtx) return;
    try {
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.46, now + 0.052);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.08);

      const over = audioCtx.createOscillator();
      const og = audioCtx.createGain();
      over.type = 'sine';
      over.frequency.setValueAtTime(pitch * 2.15, now);
      og.gain.setValueAtTime(0.0001, now);
      og.gain.linearRampToValueAtTime(volume * 0.42, now + 0.003);
      og.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
      over.connect(og);
      og.connect(audioCtx.destination);
      over.start(now);
      over.stop(now + 0.06);

      playCrispPaper(0.042, volume * 0.45, 2400, 3200, 1600, delay, 1.5);
    } catch (_) {
      /* ignore */
    }
  }

  // 实木印章落纸闷响（扎实木质冲击 + 清晰印泥压纸摩擦）
  function playSealThud() {
    ensureAudio();
    if (!audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const lp = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);

      lp.type = 'lowpass';
      lp.frequency.value = 320;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.34, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

      osc.connect(lp);
      lp.connect(gain);
      gain.connect(audioCtx.destination);
      if (reverbNode) gain.connect(reverbNode);
      osc.start(now);
      osc.stop(now + 0.24);

      playCrispPaper(0.11, 0.24, 1900, 1400, 720, 0.005, 1.2);
      playWoodClick(420, 0.18, 0);
    } catch (_) {
      /* ignore */
    }
  }

  // 温润古琴/古筝/柔音钢琴泛音拨奏（庄严雅正，带自然木质衰减）
  function playWarmPluck(freq = 293.66, duration = 3.2, volume = 0.06, delay = 0, targetBus = null) {
    ensureAudio();
    if (!audioCtx) return;
    try {
      const now = audioCtx.currentTime + delay;
      const master = audioCtx.createGain();
      const lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(2400, freq * 5.2), now);
      lp.frequency.exponentialRampToValueAtTime(Math.max(260, freq * 1.35), now + duration * 0.72);
      lp.Q.value = 0.65;

      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(volume, now + 0.018);
      master.gain.exponentialRampToValueAtTime(volume * 0.34, now + duration * 0.3);
      master.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      const partials = [
        [1, 1.0, 'sine'],
        [2, 0.24, 'sine'],
        [3, 0.065, 'sine'],
        [0.5, 0.14, 'sine']
      ];
      partials.forEach(([ratio, amp, type]) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq * ratio, now);
        g.gain.value = amp;
        osc.connect(g);
        g.connect(lp);
        osc.start(now);
        osc.stop(now + duration + 0.08);
      });

      const dest = targetBus || audioCtx.destination;
      lp.connect(master);
      master.connect(dest);
      if (reverbNode && !targetBus) master.connect(reverbNode);
    } catch (_) {
      /* ignore */
    }
  }

  // 确保背景音乐独立总线（支持丝滑渐入渐出与一键秒静音）
  function ensureBgmBus() {
    ensureAudio();
    if (!audioCtx) return null;
    if (!bgmBus) {
      bgmBus = audioCtx.createGain();
      bgmBus.gain.value = 0.0001;
      bgmBus.connect(audioCtx.destination);
      if (reverbNode) bgmBus.connect(reverbNode);
    }
    return bgmBus;
  }

  // 宏阔温暖的展厅弦乐铺底和弦（纯正弦+柔三角波，无锯齿波杂音）
  function playHallChord(freqs, duration = 5.4, volume = 0.1) {
    const bus = ensureBgmBus();
    if (!audioCtx || !bus) return;
    try {
      const now = audioCtx.currentTime;
      const master = audioCtx.createGain();
      const lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(780, now);
      lp.Q.value = 0.55;

      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(volume, now + 1.35);
      master.gain.setValueAtTime(volume, now + duration - 1.65);
      master.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      const perVoice = 1 / Math.max(1, freqs.length);
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, now);
        g.gain.value = idx === 0 ? perVoice * 0.85 : perVoice * 1.0;
        osc.connect(g);
        g.connect(lp);
        osc.start(now);
        osc.stop(now + duration + 0.15);
      });

      lp.connect(master);
      master.connect(bus);
    } catch (_) {
      /* ignore */
    }
  }

  let turnStep = 0;
  const TURN_NOTES = [293.66, 329.63, 369.99, 440.0, 587.33];

  const sfx = {
    // 真实三层宣纸翻页声（起页轻弹 + 纸面拂动主扫频 + 落纸伏贴 + 极轻五声雅韵）
    pageTurn(dir = 1) {
      if (dir >= 0) {
        playCrispPaper(0.085, 0.26, 2600, 4200, 2900, 0, 1.35);
        playCrispPaper(0.36, 0.34, 1350, 3300, 980, 0.035, 1.05);
        playCrispPaper(0.14, 0.16, 860, 580, 380, 0.28, 1.1);
      } else {
        playCrispPaper(0.085, 0.24, 2100, 3400, 2200, 0, 1.35);
        playCrispPaper(0.34, 0.32, 1050, 2700, 1550, 0.035, 1.05);
        playCrispPaper(0.13, 0.15, 920, 620, 420, 0.27, 1.1);
      }
      const note = TURN_NOTES[turnStep % TURN_NOTES.length];
      turnStep += 1;
      playWarmPluck(note, 1.8, 0.07, 0.05);
    },
    // 指尖刚滑动纸面时的轻微搓纸声
    paperRustle() {
      playCrispPaper(0.15, 0.17, 1700, 2900, 1400, 0, 1.25);
    },
    // 通用按钮 / 选项卡 / 缩略图 / 寄语芯片的竹木轻叩声
    tap(pitch = 720) {
      playWoodClick(pitch, 0.22, 0);
    },
    // 宣纸卷轴展开（展卷弹窗）
    scrollOpen() {
      playWoodClick(540, 0.18, 0);
      playCrispPaper(0.34, 0.28, 1100, 2900, 1600, 0.02, 1.1);
      playWarmPluck(440.0, 1.5, 0.065, 0.05);
    },
    // 收卷轻合（关闭弹窗）
    scrollClose() {
      playCrispPaper(0.22, 0.22, 2500, 1500, 820, 0, 1.15);
      playWoodClick(460, 0.15, 0.07);
    },
    // 3D 烫金硬卡纸爽脆翻面
    cardFlip() {
      playCrispPaper(0.26, 0.3, 1900, 4100, 1200, 0, 1.15);
      playWoodClick(860, 0.16, 0.02);
      playWarmPluck(1174.66, 0.9, 0.05, 0.04);
    },
    flapUp() {
      playCrispPaper(0.22, 0.22, 1500, 2800, 1200, 0, 1.15);
    },
    flapDown() {
      playCrispPaper(0.18, 0.18, 2000, 1200, 760, 0, 1.15);
    },
    // 朱砂篆印重落 + 编钟清鸣
    stamp() {
      playSealThud();
      playWarmPluck(587.33, 2.2, 0.095, 0.05);
      playWarmPluck(880.0, 2.0, 0.07, 0.14);
    },
    // 答题未中轻柔木鱼闷叩
    wrong() {
      playWoodClick(240, 0.24, 0);
      playWoodClick(190, 0.18, 0.085);
    },
    // 空白宣纸轻触涟漪
    gentle() {
      playCrispPaper(0.09, 0.16, 2100, 2600, 1300, 0, 1.3);
      playWarmPluck(1174.66, 0.65, 0.055, 0.01);
    },
    complete() {
      playWarmPluck(293.66, 3.6, 0.085, 0);
      playWarmPluck(440.0, 3.6, 0.08, 0.18);
      playWarmPluck(587.33, 4.0, 0.09, 0.36);
      playWarmPluck(739.99, 4.2, 0.08, 0.56);
    }
  };

  // D 宫调式持续流淌的东方山水展厅配乐（弦乐和弦铺底 + 古筝分解琶音 + 庄严抒情主旋律）
  // 8 个小节循环，每小节 4 拍（每拍 0.72 秒 ≈ 83 BPM，舒缓大气不急促）
  const BGM_BARS = [
    { chord: [146.83, 220.0, 293.66, 369.99], arp: [146.83, 220.0, 293.66, 369.99], mel: [293.66, null, 369.99, 440.0] },
    { chord: [123.47, 185.0, 246.94, 369.99], arp: [123.47, 185.0, 246.94, 369.99], mel: [493.88, null, 440.0, 369.99] },
    { chord: [196.0, 246.94, 293.66, 369.99], arp: [196.0, 246.94, 293.66, 369.99], mel: [329.63, null, 293.66, 246.94] },
    { chord: [110.0, 220.0, 293.66, 329.63],  arp: [110.0, 164.81, 220.0, 329.63], mel: [293.66, null, 220.0, null] },
    { chord: [146.83, 220.0, 293.66, 440.0],  arp: [146.83, 220.0, 293.66, 440.0],  mel: [329.63, 369.99, 440.0, null] },
    { chord: [196.0, 246.94, 369.99, 440.0],  arp: [196.0, 246.94, 293.66, 440.0],  mel: [587.33, null, 493.88, 440.0] },
    { chord: [164.81, 246.94, 293.66, 369.99],arp: [164.81, 220.0, 293.66, 369.99], mel: [369.99, null, 329.63, 293.66] },
    { chord: [146.83, 220.0, 293.66, 369.99], arp: [146.83, 220.0, 293.66, 369.99], mel: [293.66, null, null, null] }
  ];
  let bgmBeatIdx = 0;

  function playBgmStep() {
    if (!bgmPlaying) return;
    const bus = ensureBgmBus();
    if (!bus) return;
    const bar = BGM_BARS[Math.floor(bgmBeatIdx / 4) % BGM_BARS.length];
    const beatInBar = bgmBeatIdx % 4;

    // 每小节第 1 拍铺开温暖宏阔的展厅弦乐和弦
    if (beatInBar === 0) {
      playHallChord(bar.chord, 3.6, 0.095);
    }

    // 每一拍都流淌柔和的古筝/钢琴分解琶音伴奏（让背景音乐始终连贯不断层）
    const arpFreq = bar.arp[beatInBar];
    if (arpFreq) {
      playWarmPluck(arpFreq, 2.3, 0.048, 0.02, bus);
    }

    // 抒情庄严的五声主旋律
    const melFreq = bar.mel[beatInBar];
    if (melFreq) {
      playWarmPluck(melFreq, 3.1, 0.088, 0.05, bus);
    }

    bgmBeatIdx += 1;
  }

  function setBgm(on) {
    bgmPlaying = on;
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
    const bus = ensureBgmBus();
    if (bgmPlaying && bus && audioCtx) {
      const now = audioCtx.currentTime;
      bus.gain.cancelScheduledValues(now);
      bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), now);
      // 展厅配乐控制在 0.72，留出充裕动态余量让交互点击与宣纸翻页声清晰通透
      bus.gain.linearRampToValueAtTime(0.72, now + 0.9);
      bgmBeatIdx = 0;
      playBgmStep();
      bgmTimer = setInterval(playBgmStep, 720);
    } else if (bus && audioCtx) {
      const now = audioCtx.currentTime;
      bus.gain.cancelScheduledValues(now);
      bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), now);
      bus.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
    if (bgmToggleBtn) {
      bgmToggleBtn.classList.toggle('is-playing', bgmPlaying);
      bgmToggleBtn.setAttribute('aria-label', bgmPlaying ? '静音展厅庄重雅韵' : '开启展厅庄重雅韵');
    }
  }

  /* ========================================================================
     4. DOM 引用
     ======================================================================== */
  const scrollLoader = document.getElementById('scrollLoader');
  const h5Stage = document.getElementById('h5Stage');
  const journeyViewport = document.getElementById('journeyViewport');
  const sceneStills = Array.from(document.querySelectorAll('.scene-still[data-still]'));
  const transitionCanvas = document.getElementById('transitionCanvas');
  const tCtx =
    transitionCanvas.getContext('2d', { alpha: false, desynchronized: true }) ||
    transitionCanvas.getContext('2d', { alpha: false }) ||
    transitionCanvas.getContext('2d');
  const isWeChat = /MicroMessenger/i.test(navigator.userAgent || '');
  const canvasParallaxWrap = document.getElementById('canvasParallaxWrap');
  const sparkDustLayer = document.getElementById('sparkDustLayer');
  const tapRippleLayer = document.getElementById('tapRippleLayer');
  const overlays = Array.from(document.querySelectorAll('.scene-overlay'));
  const finaleOverlay = document.getElementById('finaleOverlay');
  const finaleScrollInner = document.getElementById('finaleScrollInner');
  const flightCaption = document.getElementById('flightCaption');

  const journeyBar = document.getElementById('journeyBar');
  const journeyBarTitle = document.getElementById('journeyBarTitle');
  const journeyBarStatus = document.getElementById('journeyBarStatus');
  const journeyBarFill = document.getElementById('journeyBarFill');

  const sideRail = document.getElementById('sideRail');
  const railDots = Array.from(document.querySelectorAll('.rail-dot'));
  const railCompleteTag = document.getElementById('railCompleteTag');
  const desktopNavBtns = Array.from(document.querySelectorAll('.dq-btn'));
  const hudChapterText = document.getElementById('hudChapterText');
  const hudSparkCount = document.getElementById('hudSparkCount');
  const hudResetBtn = document.getElementById('hudResetBtn');
  const desktopProgressText = document.getElementById('desktopProgressText');
  const desktopJourneyPct = document.getElementById('desktopJourneyPct');
  const bgmToggleBtn = document.getElementById('bgmToggleBtn');
  const startJourneyBtn = document.getElementById('startJourneyBtn');
  const relayNumberDisplay = document.getElementById('relayNumberDisplay');
  const sealSummaryText = document.getElementById('sealSummaryText');
  const sealSlots = Array.from(document.querySelectorAll('.seal-slot'));
  const toastBanner = document.getElementById('toastBanner');

  // 弹窗
  const stationDialog = document.getElementById('stationDialog');
  const dialogEra = document.getElementById('dialogEra');
  const dialogTitle = document.getElementById('dialogTitle');
  const dialogPlace = document.getElementById('dialogPlace');
  const dialogSealBadge = document.getElementById('dialogSealBadge');
  const dialogSealChar = document.getElementById('dialogSealChar');
  const dialogStory = document.getElementById('dialogStory');
  const dialogSpirit = document.getElementById('dialogSpirit');
  const quizQuestion = document.getElementById('quizQuestion');
  const quizOptions = document.getElementById('quizOptions');
  const quizFeedback = document.getElementById('quizFeedback');
  const dialogNextBtn = document.getElementById('dialogNextBtn');

  const easterDialog = document.getElementById('easterDialog');
  const easterTitle = document.getElementById('easterTitle');
  const easterExcerpt = document.getElementById('easterExcerpt');
  const easterSource = document.getElementById('easterSource');

  const postcardForm = document.getElementById('postcardForm');
  const sceneThumbs = Array.from(document.querySelectorAll('.scene-thumb'));
  const quoteChips = Array.from(document.querySelectorAll('.quote-chip'));
  const relayNameInput = document.getElementById('relayNameInput');
  const postcardCanvas = document.getElementById('postcardCanvas');
  const postcardDialog = document.getElementById('postcardDialog');
  const postcardPreviewWrap = document.getElementById('postcardPreviewWrap');
  const postcardPreviewImg = document.getElementById('postcardPreviewImg');
  const holoStageBox = document.getElementById('holoStageBox');
  const holoCardStage = document.getElementById('holoCardStage');
  const holoStageLoader = document.getElementById('holoStageLoader');
  const holoSideBadge = document.getElementById('holoSideBadge');
  const holoFlipBtn = document.getElementById('holoFlipBtn');
  const holoResetBtn = document.getElementById('holoResetBtn');
  const modeHoloBtn = document.getElementById('modeHoloBtn');
  const modeFlatBtn = document.getElementById('modeFlatBtn');
  const postcardSaveTipText = document.getElementById('postcardSaveTipText');
  const downloadPostcardLink = document.getElementById('downloadPostcardLink');
  const copyShareBtn = document.getElementById('copyShareBtn');
  let holoViewer = null;
  let holoModulePromise = null;
  let latestCardData = null;
  let holoMode = '3d'; // '3d' | 'flat'

  function preloadHoloModule() {
    if (!holoModulePromise) {
      holoModulePromise = import('./holo-postcard.js?v=13').catch((err) => {
        holoModulePromise = null;
        throw err;
      });
    }
    return holoModulePromise;
  }

  function scheduleHoloPrewarm() {
    if (holoModulePromise || holoViewer) return;
    const run = () => {
      preloadHoloModule().catch(() => {});
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run, { timeout: 2500 });
    } else {
      setTimeout(run, 650);
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    toastBanner.textContent = msg;
    toastBanner.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.hidden = true;
    }, 2400);
  }

  /* ========================================================================
     5. 多节点 CDN 加速 + 高清雪碧图（每段 36 帧拆为 2 张 2808×2496，单帧 468×832）
        - GitHub Pages 自动优先走 jsDelivr 三节点并记住最快节点，失败自动切换至原站
        - 国内云 / 本地自动优先走同源直连
        - 后台顺序预载全部 5 段进浏览器缓存，同时仅保留当前前后两段解码态，兼顾零卡顿与省内存
     ======================================================================== */
  const SPRITE_COLS = 6;
  const SPRITE_ROWS = 3;
  const SHEETS_PER_SEG = 2;
  const FRAMES_PER_SHEET = SPRITE_COLS * SPRITE_ROWS; // 18
  const SPRITE_FRAMES = FRAMES_PER_SHEET * SHEETS_PER_SEG; // 36 帧
  const CELL_W = 468;
  const CELL_H = 832;
  const SPRITE_VER = 9;
  const CAN_IMAGE_BITMAP = typeof window.createImageBitmap === 'function';

  function disposeSpriteSheet(sheet) {
    if (!sheet) return;
    if (typeof sheet.close === 'function') {
      try { sheet.close(); } catch (_) { /* ignore */ }
    } else if ('src' in sheet) {
      sheet.src = '';
    }
  }

  async function promoteToGpuSheet(im) {
    if (!im) return null;
    if (CAN_IMAGE_BITMAP) {
      try {
        const bmp = await window.createImageBitmap(im);
        im.src = '';
        return bmp;
      } catch (_) {
        return im;
      }
    }
    return im;
  }

  const ASSET_HOSTS = Array.isArray(window.ASSET_HOSTS) && window.ASSET_HOSTS.length
    ? window.ASSET_HOSTS
    : [''];

  function getHostOrder() {
    const start = Math.max(0, Math.min(ASSET_HOSTS.length - 1, Number(window.ACTIVE_HOST_IDX) || 0));
    const order = [];
    for (let i = start; i < ASSET_HOSTS.length; i++) order.push(i);
    for (let i = 0; i < start; i++) order.push(i);
    return order;
  }

  function tryLoadSingleImage(url, { crossOrigin = false, timeoutMs = 6500 } = {}) {
    return new Promise((resolve) => {
      const im = new Image();
      let settled = false;
      const done = (val) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(val);
      };
      const timer = setTimeout(() => {
        im.onload = im.onerror = null;
        im.src = '';
        done(null);
      }, timeoutMs);

      if (crossOrigin && /^https?:\/\//i.test(url)) {
        im.crossOrigin = 'anonymous';
      }
      im.decoding = 'async';
      im.onload = () => {
        if (typeof im.decode === 'function') {
          im.decode().then(() => done(im)).catch(() => done(im));
        } else {
          done(im);
        }
      };
      im.onerror = () => done(null);
      im.src = url;
    });
  }

  async function loadAssetImage(relPath, { crossOrigin = false, timeoutMs = 6500, bustVer = false } = {}) {
    const order = getHostOrder();
    for (const hostIdx of order) {
      const prefix = ASSET_HOSTS[hostIdx] || '';
      // jsDelivr 已锁定精确 commit，无需 query string；本地相对路径附带版本号防微信缓存
      const url = prefix
        ? `${prefix}${relPath}`
        : (bustVer ? `${relPath}?v=${SPRITE_VER}` : relPath);
      const im = await tryLoadSingleImage(url, { crossOrigin, timeoutMs });
      if (im) {
        window.ACTIVE_HOST_IDX = hostIdx;
        return im;
      }
    }
    return null;
  }

  function ensureStillLoaded(sceneIdx) {
    const el = sceneStills[sceneIdx];
    if (!el || el.getAttribute('src')) return;
    const rel = el.getAttribute('data-asset');
    if (!rel) return;
    const idx = Math.max(0, Math.min(ASSET_HOSTS.length - 1, Number(window.ACTIVE_HOST_IDX) || 0));
    el.setAttribute('data-host', String(idx));
    el.src = (ASSET_HOSTS[idx] || '') + rel;
  }

  const spriteCache = new Array(5).fill(null); // 每项为 [sheet0, sheet1]
  const spritePromises = new Array(5).fill(null);
  const spriteCachedOnDisk = new Array(5).fill(false);
  let firstSegProgress = 0; // 0, 50, 100
  let bgWarmStarted = false;

  function updatePreloadHint() {
    if (isFlying || currentChapter !== 0 || !journeyBarStatus) return;
    if (spriteCache[0]) {
      journeyBarStatus.textContent = '高清立体转场已就绪 · 轻触启卷';
    } else if (firstSegProgress > 0) {
      journeyBarStatus.textContent = `展卷预载中 ${firstSegProgress}%…`;
    } else {
      journeyBarStatus.textContent = '正在展卷 · 准备立体转场…';
    }
  }

  function loadSprite(segIdx) {
    if (segIdx < 0 || segIdx > 4) return Promise.resolve(null);
    if (spriteCache[segIdx]) return Promise.resolve(spriteCache[segIdx]);
    if (spritePromises[segIdx]) return spritePromises[segIdx];

    const p = (async () => {
      let loadedInSeg = 0;
      const tasks = [];
      for (let s = 0; s < SHEETS_PER_SEG; s++) {
        const rel = `assets/transitions/t${segIdx + 1}_${s}.webp`;
        tasks.push(
          loadAssetImage(rel, { timeoutMs: 7000, bustVer: true }).then(async (im) => {
            const gpuSheet = await promoteToGpuSheet(im);
            if (gpuSheet && segIdx === 0) {
              loadedInSeg += 1;
              firstSegProgress = Math.round((loadedInSeg / SHEETS_PER_SEG) * 100);
              updatePreloadHint();
            }
            return gpuSheet;
          })
        );
      }
      const sheets = await Promise.all(tasks);
      if (sheets.some((im) => !im)) {
        sheets.forEach(disposeSpriteSheet);
        spritePromises[segIdx] = null;
        return null;
      }
      spriteCache[segIdx] = sheets;
      spriteCachedOnDisk[segIdx] = true;
      if (segIdx === 0) {
        firstSegProgress = 100;
        updatePreloadHint();
      }
      return sheets;
    })();

    spritePromises[segIdx] = p;
    return p;
  }

  // 保留当前站附近 3 段 GPU 解码态，其余释放显存（磁盘缓存仍在，二次加载几乎瞬开）
  function releaseFarSprites(chapter) {
    for (let i = 0; i < 5; i++) {
      if (Math.abs(i - chapter) <= 1 || i === chapter - 1) continue;
      if (spriteCache[i]) {
        spriteCache[i].forEach(disposeSpriteSheet);
        spriteCache[i] = null;
        spritePromises[i] = null;
      }
    }
  }

  // 后台按序将所有站高清图和转场素材预热到浏览器缓存，避免访客翻到后面卡成 PPT
  async function warmAllInBackground() {
    if (bgWarmStarted) return;
    bgWarmStarted = true;
    // 优先保证第 1 段转场与第 1 站原图秒就绪
    ensureStillLoaded(1);
    await loadSprite(0);

    for (let seg = 1; seg < 5; seg++) {
      ensureStillLoaded(seg + 1);
      if (!spriteCachedOnDisk[seg]) {
        // 后台轻量化拉取到浏览器磁盘缓存，不长期占用 GPU 显存
        let ok = 0;
        for (let s = 0; s < SHEETS_PER_SEG; s++) {
          const im = await loadAssetImage(`assets/transitions/t${seg + 1}_${s}.webp`, { timeoutMs: 8500, bustVer: true });
          if (im) {
            ok += 1;
            if (seg !== currentChapter && seg !== currentChapter - 1) {
              im.src = '';
            }
          }
        }
        if (ok === SHEETS_PER_SEG) spriteCachedOnDisk[seg] = true;
      }
    }
    // 同步把明信片缩略图切到最快线路
    document.querySelectorAll('.scene-thumb img').forEach((img) => {
      const rel = img.getAttribute('data-asset') || img.getAttribute('src');
      if (rel && !/^https?:\/\//i.test(rel)) {
        const prefix = ASSET_HOSTS[window.ACTIVE_HOST_IDX] || '';
        if (prefix) img.src = prefix + rel;
      }
    });
  }

  async function warmAhead(chapter) {
    ensureStillLoaded(Math.min(5, chapter));
    ensureStillLoaded(Math.min(5, chapter + 1));
    releaseFarSprites(chapter);
    const priority = [chapter, chapter - 1].filter((i) => i >= 0 && i < 5);
    for (const seg of priority) {
      if (!spriteCache[seg]) {
        await loadSprite(seg);
      }
    }
    warmAllInBackground();
    if (chapter >= 3) {
      scheduleHoloPrewarm();
    }
  }

  function waitForSprite(segIdx, timeoutMs = 4500) {
    if (spriteCache[segIdx]) return Promise.resolve(spriteCache[segIdx]);
    return Promise.race([
      loadSprite(segIdx),
      new Promise((resolve) => setTimeout(() => resolve(spriteCache[segIdx] || null), timeoutMs))
    ]);
  }

  /* ========================================================================
     6. 60fps 零卡顿点击跳转 + 高清雪碧图电影穿梭引擎
     ======================================================================== */
  let canvasW = 0;
  let canvasH = 0;
  let activeAnimId = null;

  function resizeTransitionCanvas() {
    const rect = canvasParallaxWrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // 与源画幅高密度匹配，同时控制移动端填像素开销以稳锁 60fps
    canvasW = Math.min(940, Math.max(1, Math.round(rect.width * dpr)));
    canvasH = Math.min(1672, Math.max(1, Math.round(rect.height * dpr)));
    if (transitionCanvas.width !== canvasW || transitionCanvas.height !== canvasH) {
      transitionCanvas.width = canvasW;
      transitionCanvas.height = canvasH;
    }
    tCtx.imageSmoothingEnabled = true;
    tCtx.imageSmoothingQuality = 'medium';
  }

  function drawSpriteCell(sheets, frameIdx, alpha = 1) {
    if (!sheets || !canvasW || !canvasH) return;
    const k = Math.max(0, Math.min(SPRITE_FRAMES - 1, frameIdx));
    const sheet = sheets[Math.floor(k / FRAMES_PER_SHEET)];
    if (!sheet) return;
    const local = k % FRAMES_PER_SHEET;
    const col = local % SPRITE_COLS;
    const row = Math.floor(local / SPRITE_COLS);
    const sx = col * CELL_W;
    const sy = row * CELL_H;

    // object-fit: cover 居中满铺
    const scale = Math.max(canvasW / CELL_W, canvasH / CELL_H);
    const dw = CELL_W * scale;
    const dh = CELL_H * scale;
    const dx = (canvasW - dw) * 0.5;
    const dy = (canvasH - dh) * 0.5;

    tCtx.globalAlpha = alpha;
    tCtx.drawImage(sheet, sx, sy, CELL_W, CELL_H, dx, dy, dw, dh);
  }

  // 60fps 光学帧间微融：单帧保真占 72%，仅中段 28% 丝滑衔接，兼顾锐度与流畅
  function drawSpriteInterpolated(sheet, fFloat) {
    const clamped = Math.max(0, Math.min(SPRITE_FRAMES - 1, fFloat));
    const baseIdx = Math.floor(clamped);
    const nextIdx = Math.min(SPRITE_FRAMES - 1, baseIdx + 1);
    const blendRaw = clamped - baseIdx;
    const b = Math.max(0, Math.min(1, (blendRaw - 0.36) / 0.28));
    const blend = b * b * (3 - 2 * b);

    drawSpriteCell(sheet, baseIdx, 1);
    if (nextIdx !== baseIdx && blend > 0.015) {
      drawSpriteCell(sheet, nextIdx, blend);
    }
    tCtx.globalAlpha = 1;
  }

  function setJourneyProgress(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    journeyBarFill.style.transform = `scaleX(${(clamped / 100).toFixed(4)})`;
  }

  function swapStillImage(sceneIdx) {
    const safeIdx = Math.max(0, Math.min(5, sceneIdx));
    ensureStillLoaded(safeIdx);
    const targetEl = sceneStills[safeIdx];
    const apply = () => {
      sceneStills.forEach((el, idx) => {
        el.classList.toggle('is-shown', idx === safeIdx);
      });
    };
    if (targetEl && !targetEl.complete && typeof targetEl.decode === 'function') {
      targetEl.decode().then(apply).catch(apply);
    } else {
      apply();
    }
  }

  function updateChrome(ch, progressPct = null) {
    if (hudChapterText) hudChapterText.textContent = PAGE_LABELS[ch] || PAGE_LABELS[0];
    if (journeyBarTitle) journeyBarTitle.textContent = BAR_LABELS[ch] || BAR_LABELS[0];
    if (desktopJourneyPct) desktopJourneyPct.textContent = DESKTOP_STEP_LABELS[ch] || '序卷';
    railDots.forEach((dot, i) => dot.classList.toggle('is-active', i === ch));
    desktopNavBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === ch));

    const litN = state.lit.filter(Boolean).length;
    if (hudResetBtn) hudResetBtn.hidden = litN === 0 && ch === 0;

    const pct = progressPct != null ? progressPct : (ch / 6) * 100;
    setJourneyProgress(pct);

    if (journeyBarStatus) {
      if (isFlying) {
        journeyBarStatus.textContent = '镜头穿梭中…';
      } else if (ch === 0) {
        updatePreloadHint();
      } else {
        journeyBarStatus.textContent = `已集 ${litN}/5 印 · 上滑赴下站`;
      }
    }

    journeyBar.classList.toggle('is-hidden', ch === 6 && !isFlying);
  }

  function setVisibleOverlay(ch) {
    overlays.forEach((el, idx) => {
      const on = idx === ch;
      el.classList.toggle('is-active', on);
    });
    if (ch === 6) {
      ensureRelayClaimed();
    }
  }

  function spawnTapRipple(clientX, clientY) {
    if (prefersReducedMotion || !tapRippleLayer) return;
    const rect = journeyViewport.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const dot = document.createElement('span');
    dot.className = 'tap-ripple';
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    tapRippleLayer.appendChild(dot);
    setTimeout(() => dot.remove(), 520);
  }

  let transitionToken = 0;
  let isWaitingSprite = false;

  async function goToChapter(targetCh, { silent = false, instant = false } = {}) {
    const nextCh = Math.max(0, Math.min(6, targetCh));
    if (nextCh === currentChapter && !isFlying) return;
    if (isWaitingSprite && nextCh === currentChapter + 1) return;

    const myToken = ++transitionToken;

    if (activeAnimId !== null) {
      cancelAnimationFrame(activeAnimId);
      activeAnimId = null;
    }

    const fromCh = currentChapter;
    const diff = nextCh - fromCh;
    const isAdjacentSceneFlight =
      !instant &&
      Math.abs(diff) === 1 &&
      fromCh <= 5 &&
      nextCh <= 5;

    const segIdx = diff > 0 ? fromCh : nextCh; // 0..4
    if (!silent) sfx.pageTurn(diff >= 0 ? 1 : -1);

    let sheet = null;
    if (isAdjacentSceneFlight) {
      ensureStillLoaded(nextCh);
      // 若尚未预载完，给出柔和“云墨展卷中”提示并最多等待 4.5s，避免网速稍慢就草率退化成静态切图
      let waitHintTimer = null;
      if (!spriteCache[segIdx]) {
        waitHintTimer = setTimeout(() => {
          if (myToken !== transitionToken || spriteCache[segIdx]) return;
          if (flightCaption) {
            flightCaption.textContent = '云墨展卷中 · 请稍候…';
            flightCaption.classList.add('is-visible');
          }
          if (journeyBarStatus) journeyBarStatus.textContent = '正在加载立体动画…';
        }, 180);
      }
      isWaitingSprite = true;
      sheet = await waitForSprite(segIdx, 4500);
      isWaitingSprite = false;
      if (waitHintTimer) clearTimeout(waitHintTimer);
      if (myToken !== transitionToken) return;
    }

    // 情况 A：相邻纸雕站且雪碧图就绪 -> 2.15s 从容舒缓的 60fps 电影级纸雕穿梭转场
    if (isAdjacentSceneFlight && sheet) {
      resizeTransitionCanvas();
      isFlying = true;
      h5Stage.classList.add('is-flying');
      setVisibleOverlay(-1);

      if (flightCaption) {
        flightCaption.textContent = (diff > 0 ? FLIGHT_CAPTIONS_FWD : FLIGHT_CAPTIONS_BWD)[segIdx];
        flightCaption.classList.add('is-visible');
      }

      drawSpriteInterpolated(sheet, diff > 0 ? 0 : SPRITE_FRAMES - 1);
      transitionCanvas.style.opacity = '0';
      transitionCanvas.classList.add('is-playing');
      let swappedToNext = false;

      const startPct = (fromCh / 6) * 100;
      const endPct = (nextCh / 6) * 100;
      const duration = 2050;
      const startTime = performance.now();

      updateChrome(nextCh, startPct);

      const tick = (now) => {
        if (myToken !== transitionToken) return;
        const rawT = Math.min(1, (now - startTime) / duration);
        // 舒缓正弦缓入缓出：起步轻柔、中段匀速沉稳、落位如缓推展卷
        const ease = 0.5 - 0.5 * Math.cos(Math.PI * rawT);

        // 首尾与 941×1672 超清底图丝滑叠化，彻底消除“高清→转场→高清”清晰度跳变
        let canvasAlpha = 1;
        if (rawT < 0.10) {
          canvasAlpha = rawT / 0.10;
        } else {
          if (!swappedToNext) {
            swappedToNext = true;
            swapStillImage(nextCh);
          }
          if (rawT > 0.82) {
            canvasAlpha = Math.max(0, 1 - (rawT - 0.82) / 0.18);
          }
        }
        transitionCanvas.style.opacity = canvasAlpha.toFixed(3);

        const fFloat = diff > 0
          ? ease * (SPRITE_FRAMES - 1)
          : (1 - ease) * (SPRITE_FRAMES - 1);
        if (canvasAlpha > 0.01) {
          drawSpriteInterpolated(sheet, fFloat);
        }

        const curPct = startPct + (endPct - startPct) * ease;
        setJourneyProgress(curPct);

        if (rawT > 0.78 && flightCaption) {
          flightCaption.classList.remove('is-visible');
        }
        if (rawT >= 0.88) {
          setVisibleOverlay(nextCh);
        }

        if (rawT < 1) {
          activeAnimId = requestAnimationFrame(tick);
        } else {
          activeAnimId = null;
          if (!swappedToNext) swapStillImage(nextCh);
          currentChapter = nextCh;
          isFlying = false;
          h5Stage.classList.remove('is-flying');
          if (flightCaption) flightCaption.classList.remove('is-visible');
          transitionCanvas.style.opacity = '0';
          transitionCanvas.classList.remove('is-playing');
          setVisibleOverlay(nextCh);
          updateChrome(nextCh);
          warmAhead(nextCh);
        }
      };

      activeAnimId = requestAnimationFrame(tick);
      return;
    }

    // 情况 B：跨站直达 / 进出终章 / 极慢网兜底 -> 景深柔滑缩放淡入切场（绝不生硬硬切）
    isFlying = false;
    h5Stage.classList.remove('is-flying');
    transitionCanvas.style.opacity = '0';
    transitionCanvas.classList.remove('is-playing');
    if (flightCaption) flightCaption.classList.remove('is-visible');

    currentChapter = nextCh;
    if (nextCh <= 5) {
      swapStillImage(nextCh);
    } else {
      swapStillImage(5);
    }
    setVisibleOverlay(nextCh);
    updateChrome(nextCh);
    warmAhead(nextCh);
  }

  /* ========================================================================
     7. 核心交互：防误触空白跳站 + 轻滑/底部指引/键盘/侧边轴全方式畅行
     ======================================================================== */
  let lastNudgeToastAt = 0;
  function pulseCurrentStationGuides(ch) {
    const ov = overlays[ch];
    if (!ov) return;
    const beacon = ov.querySelector('.spark-beacon');
    const cue = ov.querySelector('.swipe-cue');
    [beacon, cue].forEach((el) => {
      if (!el) return;
      el.classList.remove('is-nudged');
      void el.offsetWidth;
      el.classList.add('is-nudged');
    });
    const now = Date.now();
    if (now - lastNudgeToastAt > 3600) {
      lastNudgeToastAt = now;
      showToast('轻触中间坐标展卷 · 上滑赴下一站');
    }
  }

  journeyViewport.addEventListener('click', (e) => {
    if (stationDialog.open || postcardDialog.open || easterDialog.open) return;
    if (currentChapter === 6) return; // 终章表单页不误触跳转
    if (isFlying) return;

    // 凡是点在按钮、链接、输入框、导航轴、弹窗、底部条上的，保留其原生功能
    if (e.target.closest('button, a, input, dialog, .top-hud, .side-rail, .journey-bar, .overlay-finale')) {
      return;
    }

    spawnTapRipple(e.clientX, e.clientY);
    if (currentChapter === 0) {
      // 序卷封面保持零门槛轻触启卷
      goToChapter(1);
    } else {
      // 各历史站点防误触跳站：轻柔引导点当前坐标或上滑/点底部前进
      sfx.gentle();
      pulseCurrentStationGuides(currentChapter);
    }
  });

  // 兼容习惯性上下轻滑手势（刚拖动即有宣纸摩擦微响，松手切站触发完整翻页声）
  let touchStartY = 0;
  let touchStartX = 0;
  let touchRustled = false;
  journeyViewport.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
      touchRustled = false;
    },
    { passive: true }
  );

  journeyViewport.addEventListener(
    'touchmove',
    (e) => {
      if (touchRustled || e.touches.length !== 1) return;
      if (stationDialog.open || postcardDialog.open || easterDialog.open || isFlying || currentChapter === 6) return;
      const dy = e.touches[0].clientY - touchStartY;
      const dx = e.touches[0].clientX - touchStartX;
      if (Math.abs(dy) >= 24 && Math.abs(dy) > Math.abs(dx)) {
        touchRustled = true;
        sfx.paperRustle();
      }
    },
    { passive: true }
  );

  // 电脑端滚轮轻滑翻页（带防抖，不干扰终章滚动与弹窗滚动）
  let lastWheelFlipAt = 0;
  journeyViewport.addEventListener(
    'wheel',
    (e) => {
      if (stationDialog.open || postcardDialog.open || easterDialog.open || isFlying) return;
      if (currentChapter === 6) {
        if (e.deltaY < -36 && finaleScrollInner.scrollTop <= 2) {
          const now = Date.now();
          if (now - lastWheelFlipAt > 700) {
            lastWheelFlipAt = now;
            goToChapter(5);
          }
        }
        return;
      }
      if (Math.abs(e.deltaY) < 28) return;
      const now = Date.now();
      if (now - lastWheelFlipAt < 650) return;
      lastWheelFlipAt = now;
      if (e.deltaY > 0) goToChapter(currentChapter + 1);
      else goToChapter(currentChapter - 1);
    },
    { passive: true }
  );

  journeyViewport.addEventListener(
    'touchend',
    (e) => {
      if (stationDialog.open || postcardDialog.open || easterDialog.open || isFlying) return;
      const dy = e.changedTouches[0].clientY - touchStartY;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dy) < 52 || Math.abs(dy) < Math.abs(dx)) return;

      if (currentChapter === 6) {
        if (dy > 56 && finaleScrollInner.scrollTop <= 3) {
          goToChapter(5);
        }
        return;
      }

      if (dy < -52) goToChapter(currentChapter + 1);
      else if (dy > 52) goToChapter(currentChapter - 1);
    },
    { passive: true }
  );

  // 键盘上下键 / 空格键直达
  document.addEventListener('keydown', (e) => {
    if (stationDialog.open || postcardDialog.open || easterDialog.open) return;
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && currentChapter < 6)) {
      e.preventDefault();
      goToChapter(currentChapter + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToChapter(currentChapter - 1);
    }
  });

  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      goToChapter(Number(el.dataset.goto));
    });
  });

  sealSlots.forEach((slot) => {
    slot.addEventListener('click', (e) => {
      e.stopPropagation();
      goToChapter(Number(slot.dataset.jumpStation) + 1);
    });
  });

  startJourneyBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setBgm(true);
    sfx.pageTurn();
    goToChapter(1, { silent: true });
  });

  bgmToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sfx.tap(780);
    userMutedBgm = bgmPlaying;
    setBgm(!bgmPlaying);
  });

  // 首次任意轻触或按键即自动柔缓开启背景配乐（兼容浏览器自动播放策略，手动静音后不再打扰）
  const autoStartBgmOnGesture = (ev) => {
    if (ev && ev.target && ev.target.closest && ev.target.closest('#bgmToggleBtn')) return;
    if (!userMutedBgm && !bgmPlaying) {
      setBgm(true);
    }
  };
  document.addEventListener('pointerdown', autoStartBgmOnGesture, { passive: true });
  document.addEventListener('keydown', autoStartBgmOnGesture, { passive: true });

  /* ========================================================================
     8. 轻量微视差（单帧 rAF 节流）
     ======================================================================== */
  if (!prefersReducedMotion) {
    let px = 0, py = 0, pRaf = null;
    const flushParallax = () => {
      pRaf = null;
      canvasParallaxWrap.style.transform = `translate3d(${(-px * 4.5).toFixed(1)}px, ${(-py * 3.5).toFixed(1)}px, 0)`;
      if (sparkDustLayer) {
        sparkDustLayer.style.transform = `translate3d(${(px * 9).toFixed(1)}px, ${(py * 6).toFixed(1)}px, 0)`;
      }
    };
    const queueParallax = (nx, ny) => {
      px = nx;
      py = ny;
      if (!pRaf) pRaf = requestAnimationFrame(flushParallax);
    };

    h5Stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = h5Stage.getBoundingClientRect();
      queueParallax(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    });
    h5Stage.addEventListener('pointerleave', () => queueParallax(0, 0));

    window.addEventListener('deviceorientation', (e) => {
      if (e.gamma == null || e.beta == null) return;
      queueParallax(
        Math.max(-1, Math.min(1, e.gamma / 28)),
        Math.max(-1, Math.min(1, (e.beta - 45) / 28))
      );
    });
  }

  /* ========================================================================
     9. 星火集章状态同步 & 一键归零恢复
     ======================================================================== */
  const DEFAULT_BEACON_LABELS = [
    '轻触展卷 · 于都渡口',
    '轻触展卷 · 会址明灯',
    '轻触展卷 · 十三铁索',
    '轻触展卷 · 冰峰红迹',
    '轻触展卷 · 会师城楼'
  ];

  function updateSparkUI(newlyLitIdx = -1) {
    const count = state.lit.filter(Boolean).length;
    if (hudSparkCount) hudSparkCount.textContent = `${count}/5`;
    if (journeyBarStatus && currentChapter > 0 && currentChapter < 6 && !isFlying) {
      journeyBarStatus.textContent = `已集 ${count}/5 印 · 轻触下一站`;
    }
    if (hudResetBtn) hudResetBtn.hidden = count === 0 && currentChapter === 0;
    if (desktopProgressText) desktopProgressText.textContent = `${count} / 5 枚已盖印`;
    if (sealSummaryText) sealSummaryText.textContent = `已盖印 ${count} / 5 枚`;

    state.lit.forEach((isLit, idx) => {
      const section = document.querySelector(`.overlay-station[data-station="${idx}"]`);
      if (section) {
        section.classList.toggle('is-lit', isLit);
        const btnText = section.querySelector('.btn-station-text');
        const beaconLabel = section.querySelector('.beacon-label');
        const topSeal = section.querySelector('.station-seal-stamp');
        if (btnText) {
          btnText.textContent = isLit
            ? `已盖「${STATIONS[idx].seal}」印 · 重温卷轴史话`
            : `展开卷轴史话 · 集「${STATIONS[idx].seal}」印`;
        }
        if (beaconLabel) {
          beaconLabel.textContent = isLit ? STATIONS[idx].beaconLitLabel : DEFAULT_BEACON_LABELS[idx];
        }
        if (topSeal) {
          if (!isLit) topSeal.classList.remove('just-stamped');
          else if (idx === newlyLitIdx) {
            topSeal.classList.remove('just-stamped');
            void topSeal.offsetWidth;
            topSeal.classList.add('just-stamped');
          }
        }
      }

      const railDot = document.querySelector(`.rail-dot[data-station-dot="${idx}"]`);
      if (railDot) {
        railDot.style.setProperty('--star-i', String(idx));
        railDot.classList.toggle('is-lit', isLit);
        if (!isLit) railDot.classList.remove('just-lit');
        else if (idx === newlyLitIdx) {
          railDot.classList.remove('just-lit');
          void railDot.offsetWidth;
          railDot.classList.add('just-lit');
        }
      }

      if (sealSlots[idx]) sealSlots[idx].classList.toggle('is-lit', isLit);
    });

    const allLit = count === 5;
    if (railCompleteTag) railCompleteTag.hidden = !allLit;
    if (!allLit) sideRail.classList.remove('all-lit-celebrate');
    if (allLit && newlyLitIdx !== -1) {
      sideRail.classList.remove('all-lit-celebrate');
      void sideRail.offsetWidth;
      sideRail.classList.add('all-lit-celebrate');
      sfx.complete();
    }
  }

  function resetAllExperience(e) {
    if (e) e.stopPropagation();
    state.lit = [false, false, false, false, false];
    persistState();

    if (stationDialog.open) stationDialog.close();
    if (easterDialog.open) easterDialog.close();
    if (postcardDialog.open) postcardDialog.close();

    selectedSceneId = 5;
    selectedQuote = '走好新时代的长征路，青春与山河同行。';
    relayNameInput.value = '';
    sceneThumbs.forEach((b) => {
      const isDef = Number(b.dataset.scene) === 5;
      b.classList.toggle('is-selected', isDef);
      b.setAttribute('aria-checked', String(isDef));
    });
    quoteChips.forEach((c, idx) => c.classList.toggle('is-selected', idx === 0));
    finaleScrollInner.scrollTop = 0;

    goToChapter(0, { silent: true, instant: true });
    updateSparkUI(-1);
    sfx.pageTurn();
    showToast('已一键归零，欢迎重归序卷再次赏游！');
  }

  document.querySelectorAll('[data-reset-all]').forEach((btn) => {
    btn.addEventListener('click', resetAllExperience);
  });

  /* ========================================================================
     10. 宣纸卷轴史话弹窗 + 雕版问答 + 长按寻史手札彩蛋
     ======================================================================== */
  function openStationModal(index) {
    activeStationIndex = index;
    const st = STATIONS[index];
    const alreadyLit = state.lit[index];

    dialogEra.textContent = `${st.num} · ${st.era}`;
    dialogTitle.textContent = st.title;
    dialogPlace.textContent = st.place;
    dialogSealChar.textContent = st.seal;
    dialogSealBadge.classList.remove('seal-yin', 'seal-yang', 'just-stamped');
    dialogSealBadge.classList.add(st.sealType === 'yang' ? 'seal-yang' : 'seal-yin');
    dialogSealBadge.classList.toggle('is-stamped', alreadyLit);
    dialogStory.innerHTML = st.storyHtml;
    dialogSpirit.textContent = st.spirit;

    quizQuestion.textContent = st.quiz.question;
    quizOptions.innerHTML = '';
    quizFeedback.textContent = alreadyLit ? st.quiz.explain : '';

    st.quiz.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = `${['A', 'B', 'C'][optIdx]}. ${optText}`;
      if (alreadyLit && optIdx === st.quiz.answer) {
        btn.classList.add('is-correct');
      }
      btn.addEventListener('click', () => handleQuizAnswer(index, optIdx, btn));
      quizOptions.appendChild(btn);
    });

    dialogNextBtn.textContent = index < STATIONS.length - 1 ? '飞赴下一重山河' : '赴终章 · 定制明信片';
    sfx.scrollOpen();
    stationDialog.showModal();
  }

  function handleQuizAnswer(stationIdx, chosenIdx, clickedBtn) {
    const st = STATIONS[stationIdx];
    const allBtns = Array.from(quizOptions.querySelectorAll('.quiz-opt'));
    allBtns.forEach((b) => b.classList.remove('is-wrong', 'is-correct'));

    if (chosenIdx === st.quiz.answer) {
      const wasLit = state.lit[stationIdx];
      clickedBtn.classList.add('is-correct');
      quizFeedback.textContent = st.quiz.explain;
      state.lit[stationIdx] = true;
      persistState();

      dialogSealBadge.classList.add('is-stamped');
      dialogSealBadge.classList.remove('just-stamped');
      void dialogSealBadge.offsetWidth;
      dialogSealBadge.classList.add('just-stamped');

      updateSparkUI(wasLit ? -1 : stationIdx);
      sfx.stamp();
    } else {
      clickedBtn.classList.add('is-wrong');
      quizFeedback.textContent = '差一点点，看看上面朱砂标注的史料再选一次吧。';
      sfx.wrong();
    }
  }

  document.querySelectorAll('[data-open-station]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openStationModal(Number(btn.dataset.openStation));
    });
  });

  dialogNextBtn.addEventListener('click', () => {
    const targetCh = activeStationIndex + 2;
    stationDialog.close();
    goToChapter(targetCh);
  });

  document.querySelectorAll('[data-easter]').forEach((trigger) => {
    const idx = Number(trigger.dataset.easter);
    let holdTimer = null;

    const startHold = (e) => {
      e.stopPropagation();
      trigger.classList.add('is-holding');
      holdTimer = setTimeout(() => {
        trigger.classList.remove('is-holding');
        const info = STATIONS[idx].easter;
        easterTitle.textContent = info.title;
        easterExcerpt.textContent = info.excerpt;
        easterSource.textContent = info.source;
        sfx.stamp();
        easterDialog.showModal();
      }, 650);
    };

    const cancelHold = () => {
      trigger.classList.remove('is-holding');
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
    };

    trigger.addEventListener('click', (e) => e.stopPropagation());
    trigger.addEventListener('pointerdown', startHold);
    trigger.addEventListener('pointerup', cancelHold);
    trigger.addEventListener('pointerleave', cancelHold);
    trigger.addEventListener('pointercancel', cancelHold);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const info = STATIONS[idx].easter;
        easterTitle.textContent = info.title;
        easterExcerpt.textContent = info.excerpt;
        easterSource.textContent = info.source;
        easterDialog.showModal();
      }
    });
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }

  [stationDialog, easterDialog, postcardDialog].forEach((dlg) => {
    dlg.addEventListener('close', () => {
      dlg.returnValue = '';
      sfx.scrollClose();
    });
  });

  /* ========================================================================
     11. 终章实体文创明信片 Canvas 1080×1920 高清合成
     ======================================================================== */
  sceneThumbs.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSceneId = Number(btn.dataset.scene);
      sceneThumbs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-checked', String(active));
      });
      sfx.tap(740);
    });
  });

  quoteChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedQuote = chip.dataset.quote;
      quoteChips.forEach((c) => c.classList.toggle('is-selected', c === chip));
      sfx.tap(680);
    });
  });

  async function loadPostcardImage(relPath) {
    const im = await loadAssetImage(relPath, { crossOrigin: true, timeoutMs: 8000 });
    if (im) return im;
    // 最终兜底：同源直连加载，确保 Canvas 导出不跨域报错
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = relPath;
    });
  }

  function traceStampPerforation(ctx, x, y, w, h, r = 6, step = 18) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let px = x + step; px <= x + w - step / 2; px += step) {
      ctx.lineTo(px - r, y);
      ctx.arc(px, y, r, Math.PI, 0, true);
    }
    ctx.lineTo(x + w, y);
    for (let py = y + step; py <= y + h - step / 2; py += step) {
      ctx.lineTo(x + w, py - r);
      ctx.arc(x + w, py, r, -Math.PI / 2, Math.PI / 2, true);
    }
    ctx.lineTo(x + w, y + h);
    for (let px = x + w - step; px >= x + step / 2; px -= step) {
      ctx.lineTo(px + r, y + h);
      ctx.arc(px, y + h, r, 0, Math.PI, true);
    }
    ctx.lineTo(x, y + h);
    for (let py = y + h - step; py >= y + step / 2; py -= step) {
      ctx.lineTo(x, py + r);
      ctx.arc(x, py, r, Math.PI / 2, -Math.PI / 2, true);
    }
    ctx.closePath();
  }

  function drawPostmark(ctx, cx, cy, radius) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.22);
    ctx.strokeStyle = 'rgba(127, 28, 21, 0.56)';
    ctx.fillStyle = 'rgba(127, 28, 21, 0.58)';

    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, radius - 10, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-radius + 12, -16);
    ctx.lineTo(radius - 12, -16);
    ctx.moveTo(-radius + 12, 16);
    ctx.lineTo(radius - 12, 16);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 20px "Songti SC", "STSong", serif';
    ctx.fillText('1936—2026', 0, 1);

    const topChars = ['长', '征', '胜', '利', '九', '十', '周', '年'];
    ctx.font = '700 17px "KaiTi", "STKaiti", "Songti SC", serif';
    const topSpan = Math.PI * 0.72;
    const topStart = -Math.PI / 2 - topSpan / 2;
    topChars.forEach((ch, i) => {
      const angle = topStart + (i / (topChars.length - 1)) * topSpan;
      ctx.save();
      ctx.rotate(angle + Math.PI / 2);
      ctx.fillText(ch, 0, -(radius - 26));
      ctx.restore();
    });

    const botChars = ['吉', '林', '建', '科', '·', '长', '春'];
    const botSpan = Math.PI * 0.56;
    const botStart = Math.PI / 2 + botSpan / 2;
    botChars.forEach((ch, i) => {
      const angle = botStart - (i / (botChars.length - 1)) * botSpan;
      ctx.save();
      ctx.rotate(angle - Math.PI / 2);
      ctx.fillText(ch, 0, radius - 26);
      ctx.restore();
    });

    ctx.lineWidth = 2;
    for (let row = -1; row <= 1; row++) {
      ctx.beginPath();
      for (let t = 0; t <= 72; t += 6) {
        const wx = -radius - 14 - t;
        const wy = row * 12 + Math.sin(t * 0.25) * 4;
        if (t === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawMiniSeal(ctx, cx, cy, size, char, isLit, type) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(type === 'yang' ? 0.05 : -0.06);
    const half = size / 2;
    if (!isLit) {
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(184, 135, 63, 0.52)';
      ctx.lineWidth = 2;
      ctx.strokeRect(-half, -half, size, size);
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(140, 119, 103, 0.45)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(size * 0.5)}px "KaiTi", "STKaiti", "Songti SC", serif`;
      ctx.fillText(char, 0, 2);
    } else if (type === 'yang') {
      ctx.fillStyle = '#fdf7ec';
      ctx.fillRect(-half, -half, size, size);
      ctx.strokeStyle = '#b52d23';
      ctx.lineWidth = 3.2;
      ctx.strokeRect(-half, -half, size, size);
      ctx.strokeStyle = 'rgba(181, 45, 35, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-half + 5, -half + 5, size - 10, size - 10);
      ctx.fillStyle = '#b52d23';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(size * 0.54)}px "KaiTi", "STKaiti", "Songti SC", serif`;
      ctx.fillText(char, 0, 2);
    } else {
      ctx.fillStyle = '#b52d23';
      ctx.beginPath();
      ctx.roundRect(-half, -half, size, size, 6);
      ctx.fill();
      ctx.strokeStyle = 'rgba(253, 247, 236, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(-half + 5, -half + 5, size - 10, size - 10);
      ctx.fillStyle = '#fdf7ec';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(size * 0.54)}px "KaiTi", "STKaiti", "Songti SC", serif`;
      ctx.fillText(char, 0, 2);
    }
    ctx.restore();
  }

  async function renderPostcard() {
    const scene = SCENES[selectedSceneId] || SCENES[5];
    const userName = (relayNameInput.value || '').trim() || '建科青年';
    const relayNum = getEffectiveRelayNumber();
    const relayStr = String(relayNum).padStart(5, '0');

    const W = 1080;
    const H = 1920;
    const ctx = postcardCanvas.getContext('2d');

    ctx.fillStyle = '#f6e4ca';
    ctx.fillRect(0, 0, W, H);

    const img = await loadPostcardImage(scene.src);
    ctx.save();
    ctx.beginPath();
    ctx.rect(42, 42, W - 84, 1140);
    ctx.clip();
    ctx.drawImage(img, 0, 120, img.width, img.height - 260, 42, 42, W - 84, 1140);
    ctx.restore();

    const topGrad = ctx.createLinearGradient(0, 42, 0, 360);
    topGrad.addColorStop(0, 'rgba(246, 228, 202, 0.94)');
    topGrad.addColorStop(0.65, 'rgba(246, 228, 202, 0.42)');
    topGrad.addColorStop(1, 'rgba(246, 228, 202, 0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(42, 42, W - 84, 320);

    const midGrad = ctx.createLinearGradient(0, 1020, 0, 1190);
    midGrad.addColorStop(0, 'rgba(246, 228, 202, 0)');
    midGrad.addColorStop(1, '#f6e4ca');
    ctx.fillStyle = midGrad;
    ctx.fillRect(42, 1020, W - 84, 170);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#8c6a43';
    ctx.font = '600 26px "FangSong", "Songti SC", serif';
    ctx.fillText('纪念中国工农红军长征胜利九十周年  ·  1936—2026', W / 2, 122);

    ctx.fillStyle = '#7f1c15';
    ctx.font = '700 84px "KaiTi", "STKaiti", "Songti SC", serif';
    ctx.fillText('九 秩 山 河', W / 2, 224);

    ctx.fillStyle = '#2b211a';
    ctx.font = '600 30px "KaiTi", "STKaiti", "Songti SC", serif';
    ctx.fillText(`纸雕长征卷 · ${scene.name}（${scene.sub}）`, W / 2, 276);

    const cardX = 76;
    const cardY = 1178;
    const cardW = W - 152;
    const cardH = 618;

    ctx.fillStyle = '#fdf7ec';
    ctx.fillRect(cardX, cardY, cardW, cardH);
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.65)';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(cardX, cardY, cardW, cardH);

    const splitX = cardX + 548;
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.36)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(splitX, cardY + 34);
    ctx.lineTo(splitX, cardY + 464);
    ctx.stroke();

    const colTop = cardY + 56;
    const colBottom = cardY + 382;
    const quoteParts = selectedQuote.includes('，')
      ? selectedQuote.split('，').map((s, i) => (i === 0 ? s + '，' : s))
      : [selectedQuote];

    ctx.strokeStyle = 'rgba(184, 135, 63, 0.24)';
    ctx.lineWidth = 1.2;
    for (let c = 0; c <= 5; c++) {
      const lx = splitX - 48 - c * 82;
      ctx.beginPath();
      ctx.moveTo(lx, colTop - 10);
      ctx.lineTo(lx, colBottom + 10);
      ctx.stroke();
    }

    ctx.fillStyle = '#2b211a';
    ctx.font = '600 35px "KaiTi", "STKaiti", "Songti SC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    quoteParts.forEach((colStr, colIdx) => {
      const cx = splitX - 89 - colIdx * 82;
      const chars = Array.from(colStr);
      const stepY = Math.min(37, (colBottom - colTop) / Math.max(chars.length, 1));
      chars.forEach((ch, rIdx) => {
        const isPunct = ch === '，' || ch === '。';
        const px = isPunct ? cx + 10 : cx;
        const py = colTop + 16 + rIdx * stepY + (isPunct ? -4 : 0);
        ctx.fillText(ch, px, py);
      });
    });

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#b52d23';
    ctx.font = '600 24px "FangSong", "Songti SC", serif';
    ctx.fillText(`NO.${relayStr} · 第 ${relayNum} 位建科接力青年`, cardX + 38, cardY + 424);

    ctx.fillStyle = '#2b211a';
    ctx.font = '700 32px "KaiTi", "STKaiti", "Songti SC", serif';
    ctx.fillText(`题款：${userName}`, cardX + 38, cardY + 464);

    const stampW = 196;
    const stampH = 246;
    const stampX = cardX + cardW - stampW - 42;
    const stampY = cardY + 34;

    ctx.save();
    traceStampPerforation(ctx, stampX, stampY, stampW, stampH, 6, 18);
    ctx.fillStyle = '#f6e3c9';
    ctx.fill();
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.72)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.rect(stampX + 14, stampY + 14, stampW - 28, stampH - 54);
    ctx.clip();
    ctx.drawImage(img, 0, 260, img.width, img.height - 520, stampX + 14, stampY + 14, stampW - 28, stampH - 54);
    ctx.restore();

    ctx.strokeStyle = 'rgba(184, 135, 63, 0.55)';
    ctx.lineWidth = 1;
    ctx.strokeRect(stampX + 14, stampY + 14, stampW - 28, stampH - 54);

    ctx.fillStyle = '#7f1c15';
    ctx.textAlign = 'center';
    ctx.font = '700 17px "Songti SC", serif';
    ctx.fillText('长征九秩纪念邮票', stampX + stampW / 2, stampY + stampH - 16);
    ctx.restore();

    drawPostmark(ctx, stampX - 6, stampY + stampH + 14, 84);

    ctx.save();
    ctx.translate(cardX + cardW - 102, cardY + 394);
    ctx.rotate(-0.07);
    ctx.fillStyle = '#b52d23';
    ctx.beginPath();
    ctx.roundRect(-48, -48, 96, 96, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(253, 247, 236, 0.72)';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(-40, -40, 80, 80);
    ctx.fillStyle = '#fdf7ec';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 32px "KaiTi", "STKaiti", "Songti SC", serif';
    ctx.fillText('薪火', 0, -17);
    ctx.fillText('相传', 0, 19);
    ctx.restore();

    const barY = cardY + 494;
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.4)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cardX + 34, barY);
    ctx.lineTo(cardX + cardW - 34, barY);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#645245';
    ctx.font = '600 24px "FangSong", "Songti SC", serif';
    const litCount = state.lit.filter(Boolean).length;
    ctx.fillText(`五重山河印鉴（已集 ${litCount}/5）`, cardX + 38, barY + 62);

    STATIONS.forEach((st, idx) => {
      const sx = cardX + 412 + idx * 96;
      const sy = barY + 62;
      drawMiniSeal(ctx, sx, sy, 66, st.seal, state.lit[idx], st.sealType);
    });

    ctx.strokeStyle = 'rgba(184, 135, 63, 0.68)';
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.3)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(50, 50, W - 100, H - 100);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#735f50';
    ctx.font = '600 24px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('#九秩山河 #长征胜利90周年 · 吉林建筑科技学院', W / 2, 1848);

    // 微信内置浏览器使用高画质 DataURL 以保证 iOS/安卓长按原图 100% 可保存；常规浏览器使用无损 PNG Blob 下载
    let previewUrl;
    let downloadUrl;
    if (isWeChat) {
      previewUrl = postcardCanvas.toDataURL('image/jpeg', 0.96);
      downloadUrl = previewUrl;
    } else {
      downloadUrl = await new Promise((resolve) => {
        if (postcardCanvas.toBlob) {
          postcardCanvas.toBlob((blob) => {
            if (blob) {
              if (currentPostcardBlobUrl) URL.revokeObjectURL(currentPostcardBlobUrl);
              currentPostcardBlobUrl = URL.createObjectURL(blob);
              resolve(currentPostcardBlobUrl);
            } else {
              resolve(postcardCanvas.toDataURL('image/png'));
            }
          }, 'image/png');
        } else {
          resolve(postcardCanvas.toDataURL('image/png'));
        }
      });
      previewUrl = downloadUrl;
    }

    return {
      url: downloadUrl,
      previewUrl,
      cardData: {
        img,
        sceneBg: scene.bg,
        sceneName: scene.name,
        sceneSub: scene.sub,
        userName,
        relayStr,
        quote: selectedQuote,
        seals: STATIONS.map((s) => s.seal),
        lit: [...state.lit]
      }
    };
  }

  function applyPostcardViewMode(mode) {
    holoMode = mode;
    const is3d = mode === '3d';
    if (holoStageBox) holoStageBox.hidden = !is3d;
    if (postcardPreviewWrap) postcardPreviewWrap.hidden = is3d;
    if (modeHoloBtn) {
      modeHoloBtn.classList.toggle('is-active', is3d);
      modeHoloBtn.setAttribute('aria-selected', String(is3d));
    }
    if (modeFlatBtn) {
      modeFlatBtn.classList.toggle('is-active', !is3d);
      modeFlatBtn.setAttribute('aria-selected', String(!is3d));
    }
    if (postcardSaveTipText) {
      postcardSaveTipText.textContent = is3d
        ? '拖动卡片赏鉴暗金流光 · 点击「翻转看背面」查看寄语与邮戳'
        : '长按上方平面原图 · 保存到手机相册';
    }
    if (holoViewer) {
      if (is3d && postcardDialog.open) holoViewer.start();
      else holoViewer.pause();
    }
  }

  async function ensureHoloViewer(cardData) {
    if (!holoCardStage) return false;
    if (!holoViewer) {
      if (holoStageLoader) holoStageLoader.hidden = false;
      try {
        const mod = await preloadHoloModule();
        if (!holoViewer) {
          holoViewer = new mod.HoloPostcardViewer(holoCardStage, {
            onFlipChange: (isBack) => {
              if (holoSideBadge) {
                holoSideBadge.textContent = isBack ? '背面 · 寄语与纪念邮戳' : '正面 · 纸雕山河';
              }
              if (holoFlipBtn) {
                holoFlipBtn.textContent = isBack ? '翻转看正面' : '翻转看背面';
              }
              if (postcardSaveTipText && holoMode === '3d') {
                postcardSaveTipText.textContent = isBack
                  ? '拖动赏鉴背面暗金流光 · 点击「翻转看正面」回看纸雕山河'
                  : '拖动卡片赏鉴暗金流光 · 点击「翻转看背面」查看寄语与邮戳';
              }
            }
          });
        }
      } finally {
        if (holoStageLoader) holoStageLoader.hidden = true;
      }
    }
    if (holoViewer && cardData) {
      holoViewer.updateCard(cardData);
      holoViewer.start();
    }
    return Boolean(holoViewer);
  }

  if (modeHoloBtn) {
    modeHoloBtn.addEventListener('click', async () => {
      sfx.tap(760);
      applyPostcardViewMode('3d');
      if (!holoViewer && latestCardData) {
        try {
          await ensureHoloViewer(latestCardData);
        } catch (err) {
          console.warn('重试加载 3D 立体卡失败，回退平面模式:', err);
          applyPostcardViewMode('flat');
          showToast('当前设备暂不支持 3D 渲染，已切换为高清平面原图');
        }
      }
    });
  }
  if (modeFlatBtn) {
    modeFlatBtn.addEventListener('click', () => {
      sfx.tap(680);
      applyPostcardViewMode('flat');
    });
  }
  if (holoFlipBtn) {
    holoFlipBtn.addEventListener('click', () => {
      sfx.cardFlip();
      if (holoViewer) holoViewer.flip();
    });
  }
  if (holoResetBtn) {
    holoResetBtn.addEventListener('click', () => {
      sfx.tap(640);
      if (holoViewer) holoViewer.reset(true);
    });
  }
  postcardDialog.addEventListener('close', () => {
    if (holoViewer) holoViewer.pause();
  });

  postcardForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await ensureRelayClaimed();
      const { url, previewUrl, cardData } = await renderPostcard();
      latestCardData = cardData;
      postcardPreviewImg.src = previewUrl || url;
      downloadPostcardLink.href = url;
      sfx.stamp();
      applyPostcardViewMode('3d');
      postcardDialog.showModal();

      try {
        const ok = await ensureHoloViewer(cardData);
        if (!ok) applyPostcardViewMode('flat');
      } catch (webglErr) {
        console.warn('3D 立体卡降级为高清平面模式:', webglErr);
        applyPostcardViewMode('flat');
      }
    } catch (err) {
      console.error('生成明信片失败:', err);
      showToast('明信片生成受阻，请重试');
    }
  });

  if (downloadPostcardLink) {
    downloadPostcardLink.addEventListener('click', (e) => {
      sfx.tap(760);
      if (isWeChat) {
        e.preventDefault();
        applyPostcardViewMode('flat');
        if (postcardSaveTipText) {
          postcardSaveTipText.textContent = '微信内请直接长按上方高清明信片，保存到手机相册';
        }
        const tipEl = document.getElementById('postcardSaveTip');
        if (tipEl) {
          tipEl.style.color = '#B52D23';
          tipEl.style.fontWeight = '600';
        }
      }
    });
  }

  copyShareBtn.addEventListener('click', async () => {
    sfx.tap(720);
    const shareUrl = `${window.location.origin}${window.location.pathname}`;
    const shareText = `我在《九秩山河 · 纸雕长征卷》完成了第 ${getEffectiveRelayNumber()} 号青春接力，轻触画面一镜穿梭五重立体纸雕山河：${shareUrl}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
        showToast('分享文案与链接已复制，快发给好友吧！');
      } else {
        throw new Error('no clipboard');
      }
    } catch (_) {
      showToast('请点击右上角直接分享本页给好友');
    }
  });

  // 切后台自动暂停音频与 3D 渲染循环，回到前台恢复
  let bgmPausedByHide = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (bgmPlaying) {
        bgmPausedByHide = true;
        setBgm(false);
      }
      if (holoViewer) holoViewer.pause();
    } else {
      if (bgmPausedByHide) {
        bgmPausedByHide = false;
        setBgm(true);
      }
      if (holoViewer && postcardDialog.open && holoMode === '3d') {
        holoViewer.start();
      }
    }
  });

  /* ========================================================================
     12. 初始化与预加载
     ======================================================================== */
  updateRelayDisplay();
  updateSparkUI();
  resizeTransitionCanvas();
  setVisibleOverlay(0);
  updateChrome(0);
  warmAhead(0);

  window.addEventListener('resize', resizeTransitionCanvas);

  const finishLoader = () => {
    document.body.classList.add('is-ready');
    scrollLoader.classList.add('is-done');
  };

  if (document.readyState === 'complete') {
    setTimeout(finishLoader, prefersReducedMotion ? 50 : 380);
  } else {
    window.addEventListener('load', () => {
      setTimeout(finishLoader, prefersReducedMotion ? 50 : 320);
    }, { once: true });
    setTimeout(finishLoader, 1100);
  }
})();
