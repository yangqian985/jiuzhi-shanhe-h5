(() => {
  'use strict';

  /* ========================================================================
     1. 五重山河历史数据（关键数据朱砂高亮）与寻史手札彩蛋
     ======================================================================== */
  const STATIONS = [
    {
      index: 0,
      num: '壹',
      seal: '启',
      sealType: 'yin', // 阴刻白字
      title: '星火启程',
      era: '1934年10月',
      place: '江西瑞金 · 于都河',
      hudText: '壹 · 瑞金启程（1934）',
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
      sealType: 'yang', // 阳刻红字
      title: '转折之光',
      era: '1935年1月',
      place: '贵州遵义 · 琵琶桥畔',
      hudText: '贰 · 遵义转折（1935）',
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

  let currentPage = 0;
  let isTransitioning = false;
  let activeStationIndex = 0;
  let selectedSceneId = 5;
  let selectedQuote = '走好新时代的长征路，青春与山河同行。';
  let bgmPlaying = false;
  let bgmTimer = null;
  let audioCtx = null;
  let currentPostcardBlobUrl = null;

  /* ========================================================================
     3. 独立音效体系：柔和古琴五声氛围循环 + 独立交互音效（零外链依赖）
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

  // 独立交互音效（不受背景音开关静默，仅在用户手势触发）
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

  // 古琴泛音五声氛围乐句（音量轻柔约30%体感）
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
    bgmToggleBtn.classList.toggle('is-playing', bgmPlaying);
    bgmToggleBtn.setAttribute('aria-label', bgmPlaying ? '静音古琴雅韵背景音' : '开启古琴雅韵背景音');
  }

  /* ========================================================================
     4. DOM 引用
     ======================================================================== */
  const scrollLoader = document.getElementById('scrollLoader');
  const h5Stage = document.getElementById('h5Stage');
  const sparkDustLayer = document.getElementById('sparkDustLayer');
  const scrollBook = document.getElementById('scrollBook');
  const pages = Array.from(document.querySelectorAll('.page'));
  const sideRail = document.getElementById('sideRail');
  const railDots = Array.from(document.querySelectorAll('.rail-dot'));
  const railCompleteTag = document.getElementById('railCompleteTag');
  const desktopNavBtns = Array.from(document.querySelectorAll('.dq-btn'));
  const hudChapterText = document.getElementById('hudChapterText');
  const hudSparkCount = document.getElementById('hudSparkCount');
  const hudResetBtn = document.getElementById('hudResetBtn');
  const desktopProgressText = document.getElementById('desktopProgressText');
  const bgmToggleBtn = document.getElementById('bgmToggleBtn');
  const startJourneyBtn = document.getElementById('startJourneyBtn');
  const relayNumberDisplay = document.getElementById('relayNumberDisplay');
  const sealSummaryText = document.getElementById('sealSummaryText');
  const sealSlots = Array.from(document.querySelectorAll('.seal-slot'));
  const toastBanner = document.getElementById('toastBanner');

  // 弹窗 1：宣纸卷轴史话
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

  // 弹窗 2：历史手札彩蛋
  const easterDialog = document.getElementById('easterDialog');
  const easterTitle = document.getElementById('easterTitle');
  const easterExcerpt = document.getElementById('easterExcerpt');
  const easterSource = document.getElementById('easterSource');

  // 弹窗 3：实体文创明信片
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
     5. P0 画轴展开翻屏引擎（支持触摸滑屏、滚轮、键盘、按钮直达）
     ======================================================================== */
  function goToPage(targetIdx, { silent = false } = {}) {
    const nextIdx = Math.max(0, Math.min(pages.length - 1, targetIdx));
    if (nextIdx === currentPage || isTransitioning) return;

    isTransitioning = true;
    currentPage = nextIdx;

    pages.forEach((p, idx) => {
      p.classList.toggle('is-active', idx === currentPage);
      p.classList.toggle('is-past', idx < currentPage);
    });

    hudChapterText.textContent = PAGE_LABELS[currentPage] || PAGE_LABELS[0];
    if (hudResetBtn) hudResetBtn.hidden = state.lit.filter(Boolean).length === 0 && currentPage === 0;
    railDots.forEach((dot, i) => dot.classList.toggle('is-active', i === currentPage));
    desktopNavBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === currentPage));

    if (!silent) sfx.pageTurn();

    setTimeout(() => {
      isTransitioning = false;
    }, 520);
  }

  // 触摸上下滑屏手势（终屏内部若可滚动则优先内部滚动）
  let touchStartY = 0;
  let touchStartX = 0;
  scrollBook.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
    },
    { passive: true }
  );

  scrollBook.addEventListener(
    'touchend',
    (e) => {
      if (stationDialog.open || postcardDialog.open || easterDialog.open) return;
      const dy = e.changedTouches[0].clientY - touchStartY;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dy) < 42 || Math.abs(dy) < Math.abs(dx)) return;

      // 终屏表单区向下拉到顶时允许滑回第五站
      if (currentPage === pages.length - 1) {
        const inner = pages[currentPage].querySelector('.finale-scroll-inner');
        if (dy > 42 && inner && inner.scrollTop <= 4) {
          goToPage(currentPage - 1);
        }
        return;
      }

      if (dy < -42) goToPage(currentPage + 1);
      else if (dy > 42) goToPage(currentPage - 1);
    },
    { passive: true }
  );

  // 电脑端鼠标滚轮平滑切页
  let wheelLock = false;
  scrollBook.addEventListener(
    'wheel',
    (e) => {
      if (stationDialog.open || postcardDialog.open || easterDialog.open) return;
      if (currentPage === pages.length - 1) {
        const inner = pages[currentPage].querySelector('.finale-scroll-inner');
        if (e.deltaY > 0) return;
        if (inner && inner.scrollTop > 4) return;
      }
      if (Math.abs(e.deltaY) < 18 || wheelLock) return;
      wheelLock = true;
      if (e.deltaY > 0) goToPage(currentPage + 1);
      else goToPage(currentPage - 1);
      setTimeout(() => {
        wheelLock = false;
      }, 650);
    },
    { passive: true }
  );

  // 键盘上下键翻阅
  document.addEventListener('keydown', (e) => {
    if (stationDialog.open || postcardDialog.open || easterDialog.open) return;
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      goToPage(currentPage + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToPage(currentPage - 1);
    }
  });

  // 快捷按钮绑定
  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => goToPage(Number(el.dataset.goto)));
  });

  sealSlots.forEach((slot) => {
    slot.addEventListener('click', () => goToPage(Number(slot.dataset.jumpStation) + 1));
  });

  startJourneyBtn.addEventListener('click', () => {
    setBgm(true);
    sfx.stamp();
    goToPage(1, { silent: true });
  });

  bgmToggleBtn.addEventListener('click', () => {
    setBgm(!bgmPlaying);
  });

  /* ========================================================================
     6. P1 纸雕微视差动效（电脑端 mousemove + 移动端陀螺仪平滑降级）
     ======================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    function applyParallax(nx, ny) {
      // nx, ny in [-1, 1]
      const activePage = pages[currentPage];
      if (!activePage) return;
      const bg = activePage.querySelector('.parallax-art');
      const front = activePage.querySelector('.parallax-front');
      if (bg) bg.style.transform = `translate3d(${(-nx * 7).toFixed(1)}px, ${(-ny * 5).toFixed(1)}px, 0)`;
      if (sparkDustLayer) sparkDustLayer.style.transform = `translate3d(${(nx * 11).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
      if (front) front.style.transform = `translate(-50%, -50%) translate3d(${(nx * 4).toFixed(1)}px, ${(ny * 3).toFixed(1)}px, 0)`;
    }

    h5Stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = h5Stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      applyParallax(nx, ny);
    });

    h5Stage.addEventListener('pointerleave', () => applyParallax(0, 0));

    window.addEventListener('deviceorientation', (e) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 28));
      const ny = Math.max(-1, Math.min(1, (e.beta - 45) / 28));
      applyParallax(nx, ny);
    });
  }

  /* ========================================================================
     7. 星火集章状态同步 & 满5星「薪火传承」点亮庆典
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
    hudSparkCount.textContent = `${count}/5`;
    if (hudResetBtn) hudResetBtn.hidden = count === 0 && currentPage === 0;
    if (desktopProgressText) desktopProgressText.textContent = `${count} / 5 枚已盖印`;
    sealSummaryText.textContent = `已盖印 ${count} / 5 枚`;

    state.lit.forEach((isLit, idx) => {
      const section = document.querySelector(`.page-station[data-station="${idx}"]`);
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

    // P1 全部 5 星点亮后：依次闪烁并显示「薪火传承」标签
    const allLit = count === 5;
    railCompleteTag.hidden = !allLit;
    if (!allLit) sideRail.classList.remove('all-lit-celebrate');
    if (allLit && newlyLitIdx !== -1) {
      sideRail.classList.remove('all-lit-celebrate');
      void sideRail.offsetWidth;
      sideRail.classList.add('all-lit-celebrate');
    }
  }

  // 一键归零恢复：清空五站集章与表单状态，回到序卷封面重新体验
  function resetAllExperience() {
    state.lit = [false, false, false, false, false];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      /* ignore */
    }
    if (stationDialog.open) stationDialog.close();
    if (easterDialog.open) easterDialog.close();
    if (postcardDialog.open) postcardDialog.close();

    // 恢复默认场景与寄语
    selectedSceneId = 5;
    selectedQuote = '走好新时代的长征路，青春与山河同行。';
    relayNameInput.value = '';
    sceneThumbs.forEach((b) => {
      const isDef = Number(b.dataset.scene) === 5;
      b.classList.toggle('is-selected', isDef);
      b.setAttribute('aria-checked', String(isDef));
    });
    quoteChips.forEach((c, idx) => c.classList.toggle('is-selected', idx === 0));

    const finaleInner = document.querySelector('.finale-scroll-inner');
    if (finaleInner) finaleInner.scrollTop = 0;

    isTransitioning = false;
    goToPage(0, { silent: true });
    updateSparkUI(-1);
    sfx.pageTurn();
    showToast('已一键归零，欢迎重归序卷再次赏游！');
  }

  document.querySelectorAll('[data-reset-all]').forEach((btn) => {
    btn.addEventListener('click', resetAllExperience);
  });

  /* ========================================================================
     8. P0/P1 宣纸卷轴史话卡片 + 雕版轻问答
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

    dialogNextBtn.textContent = index < STATIONS.length - 1 ? '展开下一重山河' : '赴终章 · 定制明信片';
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
    const targetPage = activeStationIndex + 2;
    stationDialog.close();
    goToPage(targetPage);
  });

  /* ========================================================================
     9. P2 探索彩蛋：长按 650ms 触发历史手札档案纸片
     ======================================================================== */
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
    // 键盘回车同样可触发彩蛋，兼顾无障碍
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

  // Safari 等不支持 <dialog closedby="any"> 的轻触背景关闭回退（遵循 modern-web-guidance）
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
     10. P1 终章实体文创明信片 Canvas 1080×1920 高清合成
         （锯齿邮票框 + 圆形纪念邮戳 + 左区竖排信笺 + 底部五枚集章小版 + 话题标签）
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

  // 绘制实体锯齿邮票路径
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

  // 绘制半透明圆形纪念邮戳（含弧形文字「长征胜利90周年」）
  function drawPostmark(ctx, cx, cy, radius) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.22);
    ctx.strokeStyle = 'rgba(127, 28, 21, 0.56)';
    ctx.fillStyle = 'rgba(127, 28, 21, 0.58)';

    // 外圈双环
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, radius - 10, 0, Math.PI * 2);
    ctx.stroke();

    // 中部日期横栏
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

    // 上弧形字：长征胜利90周年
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

    // 下弧形字：吉林长春·建科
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

    // 右侧装饰波浪邮戳线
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

  // 绘制古雅朱砂印章（支持阴刻白字 / 阳刻红字）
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

    // 1. 宣纸底色
    ctx.fillStyle = '#f6e4ca';
    ctx.fillRect(0, 0, W, H);

    // 2. 上半幅：纸雕主画卷（y: 0 ~ 1220 柔和融入下半幅实体明信片笺纸区）
    const img = await loadImage(scene.src);
    ctx.save();
    ctx.beginPath();
    ctx.rect(42, 42, W - 84, 1140);
    ctx.clip();
    // 精准取景画卷核心纸雕层
    ctx.drawImage(img, 0, 120, img.width, img.height - 260, 42, 42, W - 84, 1140);
    ctx.restore();

    // 顶部与过渡柔和宣纸渐变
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

    // 3. 顶部博物馆题签标题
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

    // 4. 下半幅：实体明信片信笺主体（y: 1180 ~ 1790）
    const cardX = 76;
    const cardY = 1178;
    const cardW = W - 152;
    const cardH = 618;

    ctx.fillStyle = '#fdf7ec';
    ctx.fillRect(cardX, cardY, cardW, cardH);
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.65)';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(cardX, cardY, cardW, cardH);

    // 实体明信片中轴细金线
    const splitX = cardX + 548;
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.36)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(splitX, cardY + 34);
    ctx.lineTo(splitX, cardY + 464);
    ctx.stroke();

    // 4A. 左半区：仿古竖排信笺（寄语自右向左竖排，淡金竖线引导）
    const colTop = cardY + 56;
    const colBottom = cardY + 382;
    const quoteParts = selectedQuote.includes('，')
      ? selectedQuote.split('，').map((s, i) => (i === 0 ? s + '，' : s))
      : [selectedQuote];

    // 绘制淡金竖排信笺格线（5列）
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.24)';
    ctx.lineWidth = 1.2;
    for (let c = 0; c <= 5; c++) {
      const lx = splitX - 48 - c * 82;
      ctx.beginPath();
      ctx.moveTo(lx, colTop - 10);
      ctx.lineTo(lx, colBottom + 10);
      ctx.stroke();
    }

    // 自右向左书写竖排寄语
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

    // 左侧横排毛笔题款署名与编号
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#b52d23';
    ctx.font = '600 24px "FangSong", "Songti SC", serif';
    ctx.fillText(`NO.${relayStr} · 第 ${state.relayNumber} 位建科接力青年`, cardX + 38, cardY + 424);

    ctx.fillStyle = '#2b211a';
    ctx.font = '700 32px "KaiTi", "STKaiti", "Songti SC", serif';
    ctx.fillText(`题款：${userName}`, cardX + 38, cardY + 464);

    // 4B. 右半区：右上角真实锯齿邮票 + 半透明圆形纪念邮戳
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

    // 邮票内嵌高清纸雕缩略图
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

    // 叠加半透明圆形纪念邮戳（轻压邮票左下角，不遮挡邮票底部文字）
    drawPostmark(ctx, stampX - 6, stampY + stampH + 14, 84);

    // 右下角「薪火相传」大方印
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

    // 4C. 底部横排「五枚集章小版」完整度证明栏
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

    // 5. 全幅双层博物馆烫金外框
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.68)';
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.3)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(50, 50, W - 100, H - 100);

    // 6. P0 朋友圈传播话题标签落款
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#735f50';
    ctx.font = '600 25px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('#九秩山河  吉林建筑科技学院 · 第五届大学生网络文化节', W / 2, 1848);

    // P2 兼容 iOS Safari / 安卓微信：优先 toBlob，兜底 toDataURL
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

  // P1 「发送给朋友」快捷复制分享链接
  copyShareBtn.addEventListener('click', async () => {
    const shareUrl = 'https://yangqian985.github.io/jiuzhi-shanhe-h5/';
    const shareText = `我在《九秩山河 · 纸雕长征卷》完成了第 ${state.relayNumber} 号青春接力，邀你一起点亮五重长征星火：${shareUrl}`;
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
     11. 初始化与首屏展卷加载退场
     ======================================================================== */
  relayNumberDisplay.textContent = String(state.relayNumber).padStart(5, '0');
  updateSparkUI();

  const finishLoader = () => {
    document.body.classList.add('is-ready');
    scrollLoader.classList.add('is-done');
  };

  if (document.readyState === 'complete') {
    setTimeout(finishLoader, prefersReducedMotion ? 50 : 620);
  } else {
    window.addEventListener('load', () => {
      setTimeout(finishLoader, prefersReducedMotion ? 50 : 520);
    }, { once: true });
    // 兜底防止慢网一直遮挡
    setTimeout(finishLoader, 1600);
  }
})();
