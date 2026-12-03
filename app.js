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
    { id: 0, name: '九秩山河', sub: '1936 — 2026', src: 'assets/00_cover.jpg', bg: '#f3dcc2' },
    { id: 1, name: '星火启程', sub: '1934 · 瑞金', src: 'assets/01_ruijin.jpg', bg: '#f0cfa8' },
    { id: 2, name: '转折之光', sub: '1935 · 遵义', src: 'assets/02_zunyi.jpg', bg: '#f7e0c7' },
    { id: 3, name: '铁索飞渡', sub: '1935 · 泸定', src: 'assets/03_luding.jpg', bg: '#f7dec3' },
    { id: 4, name: '雪岭丹心', sub: '1935 · 夹金山', src: 'assets/04_snow_grass.jpg', bg: '#f9e2c9' },
    { id: 5, name: '三军会师', sub: '1936 · 会宁', src: 'assets/05_huining.jpg', bg: '#f9e0c6' }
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
     2. 状态与持久化
     ======================================================================== */
  const STORAGE_KEY = 'jiuzhi_longmarch_h5_v2';
  let state = {
    lit: [false, false, false, false, false],
    relayNumber: 9026
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && Array.isArray(saved.lit) && saved.lit.length === 5) {
      state.lit = saved.lit.map(Boolean);
    }
    if (saved && Number.isInteger(saved.relayNumber)) {
      state.relayNumber = saved.relayNumber;
    } else {
      state.relayNumber = 9001 + Math.floor(Math.random() * 88);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch (_) {
    /* ignore */
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      /* ignore */
    }
  }

  let activeChapter = 0;
  let activeStationIndex = 0;
  let selectedSceneId = 5;
  let selectedQuote = '走好新时代的长征路，青春与山河同行。';
  let bgmPlaying = false;
  let bgmTimer = null;
  let audioCtx = null;
  let currentPostcardBlobUrl = null;

  /* ========================================================================
     3. 独立音效体系：古琴五声氛围循环 + 交互音效
     ======================================================================== */
  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playPluck(freq, duration = 0.55, volume = 0.05, delay = 0, type = 'triangle') {
    ensureAudio();
    if (!audioCtx) return;
    try {
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.04);
    } catch (_) {
      /* ignore */
    }
  }

  const sfx = {
    pageTurn() {
      playPluck(392.0, 0.28, 0.03, 0);
      playPluck(523.25, 0.34, 0.028, 0.07);
    },
    stamp() {
      playPluck(523.25, 0.34, 0.055, 0);
      playPluck(659.25, 0.42, 0.05, 0.08);
      playPluck(783.99, 0.58, 0.048, 0.16);
    },
    gentle() {
      playPluck(329.63, 0.24, 0.032, 0);
    }
  };

  const BGM_PHRASE = [
    [261.63, 0], [329.63, 0.9], [392.0, 1.8], [523.25, 2.7],
    [440.0, 3.8], [392.0, 4.7], [329.63, 5.7], [293.66, 6.7]
  ];

  function playBgmCycle() {
    if (!bgmPlaying) return;
    BGM_PHRASE.forEach(([freq, delay]) => {
      playPluck(freq, 1.5, 0.018, delay, 'sine');
    });
  }

  function setBgm(on) {
    bgmPlaying = on;
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
    if (bgmPlaying) {
      ensureAudio();
      playBgmCycle();
      bgmTimer = setInterval(playBgmCycle, 8200);
    }
    if (bgmToggleBtn) {
      bgmToggleBtn.classList.toggle('is-playing', bgmPlaying);
      bgmToggleBtn.setAttribute('aria-label', bgmPlaying ? '静音古琴雅韵背景音' : '开启古琴雅韵背景音');
    }
  }

  /* ========================================================================
     4. DOM 引用
     ======================================================================== */
  const scrollLoader = document.getElementById('scrollLoader');
  const h5Stage = document.getElementById('h5Stage');
  const journeyScroller = document.getElementById('journeyScroller');
  const journeyCanvas = document.getElementById('journeyCanvas');
  const journeyCtx = journeyCanvas.getContext('2d', { alpha: false, desynchronized: true }) ||
    journeyCanvas.getContext('2d', { alpha: false });
  const canvasParallaxWrap = document.getElementById('canvasParallaxWrap');
  const sparkDustLayer = document.getElementById('sparkDustLayer');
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
  const postcardPreviewImg = document.getElementById('postcardPreviewImg');
  const downloadPostcardLink = document.getElementById('downloadPostcardLink');
  const copyShareBtn = document.getElementById('copyShareBtn');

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
     5. 60fps 预解码 GPU ImageBitmap 交叉预加载器（零主线程解码卡顿）
     ======================================================================== */
  const TOTAL_FRAMES = 241; // f000.webp .. f240.webp
  const frameCache = new Array(TOTAL_FRAMES).fill(null);
  const frameState = new Uint8Array(TOTAL_FRAMES); // 0=idle, 1=loading, 2=ready, 3=error
  let loadedFrameCount = 0;
  let activeRequests = 0;
  const MAX_CONCURRENCY = 10;
  let lastDrawnFrame = -1;
  let targetProgress = 0;
  let displayProgress = 0;
  let currentFrameFloat = 0;
  let priorityTargetFrame = 0;
  let rafId = null;
  let autoGlideAnim = null;
  let isSyncingScroll = false;
  let preloadScheduled = false;

  // 预计算交叉加载顺序：6关键帧 -> 每4帧(全路径速览) -> 每2帧(30fps丝滑) -> 奇数帧(满帧)
  const INTERLEAVED_ORDER = (() => {
    const added = new Uint8Array(TOTAL_FRAMES);
    const list = [];
    const push = (i) => {
      if (i >= 0 && i < TOTAL_FRAMES && !added[i]) {
        added[i] = 1;
        list.push(i);
      }
    };
    [0, 48, 96, 144, 192, 240].forEach(push);
    for (let i = 0; i < TOTAL_FRAMES; i += 4) push(i);
    for (let i = 2; i < TOTAL_FRAMES; i += 4) push(i);
    for (let i = 1; i < TOTAL_FRAMES; i += 2) push(i);
    return list;
  })();
  let interleavedCursor = 0;

  function frameUrl(idx) {
    return `assets/frames/f${String(idx).padStart(3, '0')}.webp`;
  }

  function requestFrame(idx) {
    if (idx < 0 || idx >= TOTAL_FRAMES || frameState[idx] !== 0) return;
    frameState[idx] = 1;
    activeRequests++;

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      const store = (drawable) => {
        frameCache[idx] = drawable;
        frameState[idx] = 2;
        loadedFrameCount++;
        activeRequests--;
        if (Math.abs(idx - currentFrameFloat) <= 2) {
          drawFrameToCanvas(Math.round(currentFrameFloat), true);
        }
        schedulePreloadPump();
      };
      // 优先在后台线程转为 GPU ImageBitmap，彻底消灭 drawImage 主线程解码卡顿
      if (typeof createImageBitmap === 'function') {
        createImageBitmap(img).then(store).catch(() => store(img));
      } else if (typeof img.decode === 'function') {
        img.decode().then(() => store(img)).catch(() => store(img));
      } else {
        store(img);
      }
    };
    img.onerror = () => {
      frameState[idx] = 3;
      activeRequests--;
      schedulePreloadPump();
    };
    img.src = frameUrl(idx);
  }

  function pumpPreloader() {
    preloadScheduled = false;
    if (loadedFrameCount >= TOTAL_FRAMES || activeRequests >= MAX_CONCURRENCY) return;

    const focus = Math.round(priorityTargetFrame);
    while (activeRequests < MAX_CONCURRENCY) {
      let pick = -1;

      // 1. 优先拉取当前镜头/目标跳转点附近 ±20 帧（偶数帧先行，更快铺满路径）
      for (let step = 2; step >= 1 && pick === -1; step--) {
        for (let d = 0; d <= 20; d += step) {
          const fwd = focus + d;
          if (fwd < TOTAL_FRAMES && frameState[fwd] === 0) {
            pick = fwd;
            break;
          }
          const bwd = focus - d;
          if (bwd >= 0 && frameState[bwd] === 0) {
            pick = bwd;
            break;
          }
        }
      }

      // 2. 否则沿全局交叉序列拉取，确保任意长距离跳转都有高密度帧可用
      if (pick === -1) {
        while (interleavedCursor < INTERLEAVED_ORDER.length) {
          const cand = INTERLEAVED_ORDER[interleavedCursor++];
          if (frameState[cand] === 0) {
            pick = cand;
            break;
          }
        }
      }

      if (pick === -1) break;
      requestFrame(pick);
    }
  }

  function schedulePreloadPump() {
    if (preloadScheduled || loadedFrameCount >= TOTAL_FRAMES || activeRequests >= MAX_CONCURRENCY) return;
    preloadScheduled = true;
    requestAnimationFrame(pumpPreloader);
  }

  /* ========================================================================
     6. 60fps Canvas 单环渲染引擎（无双 lerp 打架 + DOM 脏检查缓存）
     ======================================================================== */
  const STOP_TARGETS = [0.0, 1.15, 2.15, 3.15, 4.15, 5.18, 6.0];

  const SEGMENTS = [
    [0.16, 0.96, 0, 48],     // 封面 -> 瑞金
    [1.34, 1.96, 48, 96],    // 瑞金 -> 遵义
    [2.34, 2.96, 96, 144],   // 遵义 -> 泸定
    [3.34, 3.96, 144, 192],  // 泸定 -> 雪山
    [4.34, 4.96, 192, 240]   // 雪山 -> 会宁
  ];

  const OVERLAY_WINDOWS = [
    [-1, 0.0, 0.14, 0.34],
    [0.82, 0.96, 1.32, 1.48],
    [1.82, 1.96, 2.32, 2.48],
    [2.82, 2.96, 3.32, 3.48],
    [3.82, 3.96, 4.32, 4.48],
    [4.82, 4.96, 5.38, 5.56]
  ];

  function smoothstep(t) {
    const c = Math.max(0, Math.min(1, t));
    return c * c * (3 - 2 * c);
  }

  function progressToFrame(p) {
    if (p <= SEGMENTS[0][0]) return 0;
    for (let i = 0; i < SEGMENTS.length; i++) {
      const [sP, eP, sF, eF] = SEGMENTS[i];
      if (p < sP) return sF;
      if (p <= eP) {
        const t = (p - sP) / (eP - sP);
        const eased = t * 0.68 + smoothstep(t) * 0.32;
        return sF + eased * (eF - sF);
      }
    }
    return TOTAL_FRAMES - 1;
  }

  function findNearestLoaded(targetIdx) {
    if (frameState[targetIdx] === 2) return targetIdx;
    for (let d = 1; d < TOTAL_FRAMES; d++) {
      if (targetIdx - d >= 0 && frameState[targetIdx - d] === 2) return targetIdx - d;
      if (targetIdx + d < TOTAL_FRAMES && frameState[targetIdx + d] === 2) return targetIdx + d;
    }
    return -1;
  }

  let canvasW = 0;
  let canvasH = 0;
  let cachedDrawRect = null;

  function resizeCanvas() {
    const rect = canvasParallaxWrap.getBoundingClientRect();
    // 像素倍率与 450×800 序列帧源分辨率精准匹配，避免无意义 2x 超采拖慢 GPU
    const scaleCap = Math.min(window.devicePixelRatio || 1, 1.45);
    canvasW = Math.min(540, Math.max(1, Math.round(rect.width * scaleCap)));
    canvasH = Math.min(960, Math.max(1, Math.round(rect.height * scaleCap)));
    if (journeyCanvas.width !== canvasW || journeyCanvas.height !== canvasH) {
      journeyCanvas.width = canvasW;
      journeyCanvas.height = canvasH;
      cachedDrawRect = null;
      lastDrawnFrame = -1;
      if (journeyCtx) {
        journeyCtx.imageSmoothingEnabled = true;
        journeyCtx.imageSmoothingQuality = 'medium';
      }
      drawFrameToCanvas(Math.round(currentFrameFloat), true);
    }
  }

  function drawFrameToCanvas(targetIdx, force = false) {
    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, targetIdx));
    const drawIdx = findNearestLoaded(clamped);
    if (drawIdx === -1) return;
    if (!force && drawIdx === lastDrawnFrame) return;

    const bmp = frameCache[drawIdx];
    if (!bmp || !canvasW || !canvasH) return;

    if (!cachedDrawRect) {
      const iw = bmp.naturalWidth || bmp.width;
      const ih = bmp.naturalHeight || bmp.height;
      const scale = Math.max(canvasW / iw, canvasH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      cachedDrawRect = {
        dx: (canvasW - dw) * 0.5,
        dy: (canvasH - dh) * 0.5,
        dw,
        dh
      };
    }

    journeyCtx.drawImage(bmp, cachedDrawRect.dx, cachedDrawRect.dy, cachedDrawRect.dw, cachedDrawRect.dh);
    lastDrawnFrame = drawIdx;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getMaxScroll() {
    return Math.max(1, journeyScroller.scrollHeight - journeyScroller.clientHeight);
  }

  function getScrollProgress() {
    return Math.max(0, Math.min(6, (journeyScroller.scrollTop / getMaxScroll()) * 6));
  }

  function computeChapterFromProgress(p) {
    if (p < 0.56) return 0;
    if (p < 1.62) return 1;
    if (p < 2.62) return 2;
    if (p < 3.62) return 3;
    if (p < 4.62) return 4;
    if (p < 5.58) return 5;
    return 6;
  }

  // DOM 脏检查状态缓存（避免无变化的帧重复触发样式重算）
  let prevBarPctStr = '';
  let prevDesktopPctStr = '';
  let prevStatusText = '';
  let prevFlyingState = false;
  let prevCaptionText = '';
  let prevCaptionVisible = false;
  let prevProgressVal = 0;
  const prevOverlayAlpha = new Array(OVERLAY_WINDOWS.length).fill(-1);
  let prevFinaleT = -1;

  function updateVisuals(p) {
    const dir = p - prevProgressVal;
    prevProgressVal = p;

    currentFrameFloat = progressToFrame(p);
    drawFrameToCanvas(Math.round(currentFrameFloat), false);

    // 章节高亮与顶部 HUD
    const ch = computeChapterFromProgress(p);
    if (ch !== activeChapter) {
      activeChapter = ch;
      if (hudChapterText) hudChapterText.textContent = PAGE_LABELS[ch] || PAGE_LABELS[0];
      if (journeyBarTitle) journeyBarTitle.textContent = BAR_LABELS[ch] || BAR_LABELS[0];
      railDots.forEach((dot, i) => dot.classList.toggle('is-active', i === ch));
      desktopNavBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === ch));
      if (hudResetBtn) {
        hudResetBtn.hidden = state.lit.filter(Boolean).length === 0 && ch === 0 && p < 0.1;
      }
    } else if (hudResetBtn && p > 0.18 && hudResetBtn.hidden) {
      hudResetBtn.hidden = false;
    }

    // 底部极简红金进度条 & 电脑端百分比
    const pct = Math.max(0, Math.min(100, (p / 6) * 100));
    const barPctStr = `${pct.toFixed(1)}%`;
    if (barPctStr !== prevBarPctStr) {
      prevBarPctStr = barPctStr;
      journeyBarFill.style.width = barPctStr;
    }
    const desktopPctStr = `${Math.round(pct)}%`;
    if (desktopJourneyPct && desktopPctStr !== prevDesktopPctStr) {
      prevDesktopPctStr = desktopPctStr;
      desktopJourneyPct.textContent = desktopPctStr;
    }

    // 检测当前是否处于飞行穿梭区间 + 诗意微字幕胶囊
    let inFlightSeg = -1;
    let segLocalT = 0;
    for (let i = 0; i < SEGMENTS.length; i++) {
      const [sP, eP] = SEGMENTS[i];
      if (p > sP + 0.04 && p < eP - 0.04) {
        inFlightSeg = i;
        segLocalT = (p - sP) / (eP - sP);
        break;
      }
    }
    const isFlying = inFlightSeg !== -1;
    if (isFlying !== prevFlyingState) {
      prevFlyingState = isFlying;
      h5Stage.classList.toggle('is-flying', isFlying);
    }

    if (flightCaption) {
      const showCap = isFlying && segLocalT >= 0.24 && segLocalT <= 0.78;
      if (showCap) {
        const capTxt = (dir < -0.0005 ? FLIGHT_CAPTIONS_BWD : FLIGHT_CAPTIONS_FWD)[inFlightSeg];
        if (capTxt !== prevCaptionText) {
          prevCaptionText = capTxt;
          flightCaption.textContent = capTxt;
        }
      }
      if (showCap !== prevCaptionVisible) {
        prevCaptionVisible = showCap;
        flightCaption.classList.toggle('is-visible', showCap);
      }
    }

    const litN = state.lit.filter(Boolean).length;
    const statusText = isFlying ? '镜头穿梭中…' : ch === 0 ? '上下滑动探索' : `已集 ${litN}/5 印`;
    if (journeyBarStatus && statusText !== prevStatusText) {
      prevStatusText = statusText;
      journeyBarStatus.textContent = statusText;
    }

    // 封面与 5 站文字浮层平滑显隐（脏检查跳过隐藏层）
    for (let i = 0; i < OVERLAY_WINDOWS.length; i++) {
      const el = overlays[i];
      if (!el) continue;
      const [inStart, fullStart, fullEnd, outEnd] = OVERLAY_WINDOWS[i];
      let alpha = 0;
      let shiftY = 0;

      if (p >= fullStart && p <= fullEnd) {
        alpha = 1;
        shiftY = 0;
      } else if (p > inStart && p < fullStart) {
        const t = smoothstep((p - inStart) / (fullStart - inStart));
        alpha = t;
        shiftY = (1 - t) * 16;
      } else if (p > fullEnd && p < outEnd) {
        const t = smoothstep((p - fullEnd) / (outEnd - fullEnd));
        alpha = 1 - t;
        shiftY = -t * 16;
      }

      const qAlpha = alpha <= 0.015 ? 0 : alpha >= 0.99 ? 1 : Math.round(alpha * 100) / 100;
      if (qAlpha === prevOverlayAlpha[i] && (qAlpha === 0 || qAlpha === 1)) continue;
      prevOverlayAlpha[i] = qAlpha;

      if (qAlpha > 0) {
        el.style.opacity = String(qAlpha);
        el.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
        el.style.visibility = 'visible';
        el.classList.toggle('is-interactive', qAlpha > 0.45);
      } else {
        el.style.opacity = '0';
        el.style.visibility = 'hidden';
        el.classList.remove('is-interactive');
      }
    }

    // 终章幕布从底部平滑升起
    const rawFinaleT = smoothstep((p - 5.48) / 0.44);
    const qFinaleT = rawFinaleT <= 0.01 ? 0 : rawFinaleT >= 0.995 ? 1 : Math.round(rawFinaleT * 100) / 100;
    if (qFinaleT !== prevFinaleT) {
      prevFinaleT = qFinaleT;
      if (qFinaleT > 0) {
        finaleOverlay.style.opacity = String(qFinaleT);
        finaleOverlay.style.transform = `translate3d(0, ${((1 - qFinaleT) * 48).toFixed(1)}px, 0)`;
        finaleOverlay.style.visibility = 'visible';
        finaleOverlay.classList.toggle('is-interactive', qFinaleT > 0.72);
      } else {
        finaleOverlay.style.opacity = '0';
        finaleOverlay.style.visibility = 'hidden';
        finaleOverlay.classList.remove('is-interactive');
      }
      journeyBar.classList.toggle('is-hidden', qFinaleT > 0.4);
    }
  }

  // 手动滑动高响应 60fps 阻尼环（自动跳转时停用，避免双环打架）
  function startManualLoop() {
    if (rafId !== null || autoGlideAnim !== null) return;
    const tick = () => {
      if (autoGlideAnim !== null) {
        rafId = null;
        return;
      }
      const diff = targetProgress - displayProgress;
      if (Math.abs(diff) < 0.0008 || prefersReducedMotion) {
        displayProgress = targetProgress;
        updateVisuals(displayProgress);
        rafId = null;
        return;
      }
      displayProgress += diff * 0.24;
      updateVisuals(displayProgress);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function cancelAutoGlide() {
    if (autoGlideAnim !== null) {
      cancelAnimationFrame(autoGlideAnim);
      autoGlideAnim = null;
      isSyncingScroll = false;
    }
  }

  // 单环直驱平滑飞跃：彻底消除 scrollTop + lerp 双重滞后与卡顿！
  function glideToChapter(chapterIdx, { silent = false, instant = false } = {}) {
    const idx = Math.max(0, Math.min(STOP_TARGETS.length - 1, chapterIdx));
    const goalP = STOP_TARGETS[idx];
    const maxS = getMaxScroll();

    cancelAutoGlide();
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (!silent) sfx.pageTurn();

    priorityTargetFrame = progressToFrame(goalP);
    schedulePreloadPump();

    if (instant || prefersReducedMotion) {
      isSyncingScroll = true;
      journeyScroller.scrollTop = (goalP / 6) * maxS;
      targetProgress = goalP;
      displayProgress = goalP;
      updateVisuals(goalP);
      requestAnimationFrame(() => { isSyncingScroll = false; });
      return;
    }

    const startP = displayProgress;
    const deltaP = goalP - startP;
    if (Math.abs(deltaP) < 0.005) return;

    // 干脆利落的电影飞跃节奏：相邻站 760ms，跨多站 1020~1360ms，不拖泥带水
    const span = Math.abs(deltaP);
    const duration = span <= 1.25 ? 760 : Math.min(1380, Math.round(740 + span * 140));
    const startTime = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      // 平滑五次缓入缓出曲线，起步轻盈、落站稳净
      const ease = t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const nextP = startP + deltaP * ease;
      displayProgress = nextP;
      targetProgress = nextP;
      updateVisuals(nextP);

      // 锁步同步滚动条但不触发二次 scroll->lerp 回调
      isSyncingScroll = true;
      journeyScroller.scrollTop = (nextP / 6) * getMaxScroll();

      if (t < 1) {
        autoGlideAnim = requestAnimationFrame(step);
      } else {
        autoGlideAnim = null;
        displayProgress = goalP;
        targetProgress = goalP;
        updateVisuals(goalP);
        requestAnimationFrame(() => { isSyncingScroll = false; });
        schedulePreloadPump();
      }
    };
    autoGlideAnim = requestAnimationFrame(step);
  }

  // 原生手动滚动监听
  journeyScroller.addEventListener(
    'scroll',
    () => {
      if (isSyncingScroll) return;
      targetProgress = getScrollProgress();
      priorityTargetFrame = progressToFrame(targetProgress);
      startManualLoop();
      schedulePreloadPump();
    },
    { passive: true }
  );

  // 手动介入立刻交还指尖控制权
  journeyScroller.addEventListener('touchstart', cancelAutoGlide, { passive: true });
  journeyScroller.addEventListener('wheel', cancelAutoGlide, { passive: true });

  // 电脑端展览台任意位置滚动滚轮流畅驱动画卷
  window.addEventListener(
    'wheel',
    (e) => {
      if (stationDialog.open || postcardDialog.open || easterDialog.open) return;
      if (finaleOverlay.classList.contains('is-interactive') && finaleOverlay.contains(e.target)) {
        if (e.deltaY < 0 && finaleScrollInner.scrollTop <= 2) {
          e.preventDefault();
          cancelAutoGlide();
          journeyScroller.scrollTop = Math.max(0, journeyScroller.scrollTop + e.deltaY * 1.15);
        }
        return;
      }
      if (!journeyScroller.contains(e.target)) {
        cancelAutoGlide();
        journeyScroller.scrollTop = Math.max(
          0,
          Math.min(getMaxScroll(), journeyScroller.scrollTop + e.deltaY * 1.05)
        );
      }
    },
    { passive: false }
  );

  let finaleTouchY = 0;
  finaleScrollInner.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) finaleTouchY = e.touches[0].clientY;
    },
    { passive: true }
  );
  finaleScrollInner.addEventListener(
    'touchend',
    (e) => {
      if (!finaleOverlay.classList.contains('is-interactive')) return;
      const dy = e.changedTouches[0].clientY - finaleTouchY;
      if (dy > 55 && finaleScrollInner.scrollTop <= 3) {
        glideToChapter(5);
      }
    },
    { passive: true }
  );

  document.addEventListener('keydown', (e) => {
    if (stationDialog.open || postcardDialog.open || easterDialog.open) return;
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      glideToChapter(activeChapter + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      glideToChapter(activeChapter - 1);
    }
  });

  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => glideToChapter(Number(el.dataset.goto)));
  });

  sealSlots.forEach((slot) => {
    slot.addEventListener('click', () => glideToChapter(Number(slot.dataset.jumpStation) + 1));
  });

  startJourneyBtn.addEventListener('click', () => {
    setBgm(true);
    sfx.stamp();
    glideToChapter(1, { silent: true });
  });

  bgmToggleBtn.addEventListener('click', () => {
    setBgm(!bgmPlaying);
  });

  /* ========================================================================
     7. 轻量微视差（节流到单帧 rAF，不干扰滚动流畅度）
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
     8. 星火集章状态同步 & 一键归零恢复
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
    if (journeyBarStatus && activeChapter > 0 && activeChapter < 6) {
      const txt = `已集 ${count}/5 印`;
      prevStatusText = txt;
      journeyBarStatus.textContent = txt;
    }
    if (hudResetBtn) hudResetBtn.hidden = count === 0 && activeChapter === 0 && targetProgress < 0.1;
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
      // 五印齐聚五声音阶连奏庆典
      [261.63, 293.66, 329.63, 392.0, 440.0].forEach((freq, i) => {
        playPluck(freq, 0.42, 0.045, i * 0.14, 'sine');
      });
    }
  }

  function resetAllExperience() {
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

    glideToChapter(0, { silent: true, instant: true });
    updateSparkUI(-1);
    sfx.pageTurn();
    showToast('已一键归零，欢迎重归序卷再次赏游！');
  }

  document.querySelectorAll('[data-reset-all]').forEach((btn) => {
    btn.addEventListener('click', resetAllExperience);
  });

  /* ========================================================================
     9. 宣纸卷轴史话弹窗 + 雕版问答 + 长按寻史手札彩蛋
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
    sfx.gentle();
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
      sfx.gentle();
    }
  }

  document.querySelectorAll('[data-open-station]').forEach((btn) => {
    btn.addEventListener('click', () => openStationModal(Number(btn.dataset.openStation)));
  });

  dialogNextBtn.addEventListener('click', () => {
    const targetChapter = activeStationIndex + 2;
    stationDialog.close();
    glideToChapter(targetChapter);
  });

  document.querySelectorAll('[data-easter]').forEach((trigger) => {
    const idx = Number(trigger.dataset.easter);
    let holdTimer = null;

    const startHold = () => {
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
    });
  });

  /* ========================================================================
     10. 终章实体文创明信片 Canvas 1080×1920 高清合成
     ======================================================================== */
  sceneThumbs.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSceneId = Number(btn.dataset.scene);
      sceneThumbs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-checked', String(active));
      });
      sfx.gentle();
    });
  });

  quoteChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedQuote = chip.dataset.quote;
      quoteChips.forEach((c) => c.classList.toggle('is-selected', c === chip));
      sfx.gentle();
    });
  });

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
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
    const relayStr = String(state.relayNumber).padStart(5, '0');

    const W = 1080;
    const H = 1920;
    const ctx = postcardCanvas.getContext('2d');

    ctx.fillStyle = '#f6e4ca';
    ctx.fillRect(0, 0, W, H);

    const img = await loadImage(scene.src);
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
    ctx.fillText(`NO.${relayStr} · 第 ${state.relayNumber} 位建科接力青年`, cardX + 38, cardY + 424);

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

    return new Promise((resolve) => {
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
  }

  postcardForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const url = await renderPostcard();
      postcardPreviewImg.src = url;
      downloadPostcardLink.href = url;
      sfx.stamp();
      postcardDialog.showModal();
    } catch (err) {
      console.error('生成明信片失败:', err);
      showToast('明信片生成受阻，请重试');
    }
  });

  copyShareBtn.addEventListener('click', async () => {
    const shareUrl = 'https://yangqian985.github.io/jiuzhi-shanhe-h5/';
    const shareText = `我在《九秩山河 · 纸雕长征卷》完成了第 ${state.relayNumber} 号青春接力，指尖滑动一镜穿梭五重立体纸雕山河：${shareUrl}`;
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

  /* ========================================================================
     11. 初始化与按比例保位 resize
     ======================================================================== */
  relayNumberDisplay.textContent = String(state.relayNumber).padStart(5, '0');
  updateSparkUI();
  resizeCanvas();
  updateVisuals(0);
  pumpPreloader();

  window.addEventListener('resize', () => {
    const savedP = displayProgress;
    resizeCanvas();
    isSyncingScroll = true;
    journeyScroller.scrollTop = (savedP / 6) * getMaxScroll();
    targetProgress = savedP;
    displayProgress = savedP;
    updateVisuals(savedP);
    requestAnimationFrame(() => { isSyncingScroll = false; });
  });

  const finishLoader = () => {
    document.body.classList.add('is-ready');
    scrollLoader.classList.add('is-done');
  };

  if (document.readyState === 'complete') {
    setTimeout(finishLoader, prefersReducedMotion ? 50 : 420);
  } else {
    window.addEventListener('load', () => {
      setTimeout(finishLoader, prefersReducedMotion ? 50 : 360);
    }, { once: true });
    setTimeout(finishLoader, 1200);
  }
})();
