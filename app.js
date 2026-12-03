(() => {
  'use strict';

  /* ========================================================================
     1. 五重山河历史数据与轻问答
     ======================================================================== */
  const STATIONS = [
    {
      index: 0,
      num: '壹',
      seal: '启',
      title: '星火启程',
      era: '1934年10月',
      place: '江西瑞金 · 于都河',
      hudText: '壹 · 瑞金启程（1934）',
      beaconLitLabel: '已点亮 · 启字印',
      story:
        '1934年10月中旬，中央红军主力8.6万余人从江西于都河畔集结出发，踏上战略转移的漫漫征程。当地百姓拆下自家门板、床板架起浮桥，提着灯笼在秋夜的寒风中送别子弟兵，点亮了长征路上最初的微光。',
      spirit: '“每一座浮桥背后，都是军民鱼水情深的起点。”',
      quiz: {
        question: '1934年10月，中央红军长征出发时集结渡过的第一条大河是？',
        options: ['于都河', '大渡河', '金沙江'],
        answer: 0,
        explain: '答对了！于都河被称为“长征第一渡”，已为你盖下「启」字朱砂印。'
      }
    },
    {
      index: 1,
      num: '贰',
      seal: '明',
      title: '转折之光',
      era: '1935年1月',
      place: '贵州遵义 · 琵琶桥畔',
      hudText: '贰 · 遵义转折（1935）',
      beaconLitLabel: '已点亮 · 明字印',
      story:
        '1935年1月15日至17日，中共中央在遵义老城这座二层砖木拱廊小楼召开政治局扩大会议。会议集中全力解决当时具有决定意义的军事和组织问题，在最危急关头挽救了党、挽救了红军、挽救了中国革命。',
      spirit: '“实事求是、独立自主，如二楼窗格透出的明灯照亮前路。”',
      quiz: {
        question: '遵义会议在中国革命历史上被公认为什么关键节点？',
        options: ['生死攸关的伟大转折点', '长征胜利会师之地', '土地革命开端'],
        answer: 0,
        explain: '回答正确！遵义会议开启了党独立自主解决中国革命实际问题的新阶段，已盖下「明」字印。'
      }
    },
    {
      index: 2,
      num: '叁',
      seal: '勇',
      title: '铁索飞渡',
      era: '1935年5月',
      place: '四川泸定 · 大渡河',
      hudText: '叁 · 飞夺泸定（1935）',
      beaconLitLabel: '已点亮 · 勇字印',
      story:
        '1935年5月29日，红四团官兵冒雨强行军一昼夜奔袭240华里，准时抵达大渡河畔的泸定桥。面对被拆去桥板、仅剩十三根光溜溜铁索的绝险，22名勇士腰缠手榴弹、背插大刀攀援铁索冒火冲锋，一举夺桥开辟北上通道。',
      spirit: '“金沙水拍云崖暖，大渡桥横铁索寒。”',
      quiz: {
        question: '飞夺泸定桥战斗中，冒着枪林弹雨攀援铁索突击的勇士共有多少位？',
        options: ['12位勇士', '22位勇士', '36位勇士'],
        answer: 1,
        explain: '答对了！22位勇士以大无畏英雄气概飞夺泸定桥，已为你盖下「勇」字朱砂印。'
      }
    },
    {
      index: 3,
      num: '肆',
      seal: '坚',
      title: '雪岭丹心',
      era: '1935年6月—8月',
      place: '四川夹金山 · 松潘草地',
      hudText: '肆 · 雪岭丹心（1935）',
      beaconLitLabel: '已点亮 · 坚字印',
      story:
        '身穿单薄衣衫的红军将士迎着风雪翻越海拔4000多米的夹金山，又在人迹罕至、泥潭遍布的茫茫草地艰难跋涉。凭着钢铁般的信念与彼此搀扶的战友情，革命火种在极寒绝境中生生不息、愈烧愈旺。',
      spirit: '“纵使风雪漫漫、草泽无边，信仰永远是最滚烫的火光。”',
      quiz: {
        question: '中央红军在长征途中翻越的第一座大雪山是哪一座？',
        options: ['夹金山', '长白山', '昆仑山'],
        answer: 0,
        explain: '答对了！夹金山是中央红军翻越的第一座大雪山，已为你盖下「坚」字朱砂印。'
      }
    },
    {
      index: 4,
      num: '伍',
      seal: '汇',
      title: '三军会师',
      era: '1936年10月',
      place: '甘肃会宁 · 会师楼',
      hudText: '伍 · 会宁会师（1936）',
      beaconLitLabel: '已点亮 · 汇字印',
      story:
        '1936年10月，红一、红二、红四方面军在甘肃会宁及宁夏将台堡胜利会师，宣告历时两年的两万五千里长征画上壮丽句号。九十载风雨兼程，伟大长征精神跨越时空，在新时代青年手中接续奔涌。',
      spirit: '“每一代人有每一代人的长征路，每一代人都要走好自己的长征路。”',
      quiz: {
        question: '2026年是中国工农红军长征胜利多少周年？',
        options: ['80周年', '90周年', '100周年'],
        answer: 1,
        explain: '答对了！1936—2026，恰逢红军长征胜利90周年，已为你盖下「汇」字朱砂印！'
      }
    }
  ];

  const SCENES = [
    { id: 0, name: '九秩山河', sub: '1936 — 2026', src: 'assets/00_cover.jpg', bg: '#f3dcc2' },
    { id: 1, name: '星火启程', sub: '1934 · 江西瑞金', src: 'assets/01_ruijin.jpg', bg: '#f0cfa8' },
    { id: 2, name: '转折之光', sub: '1935 · 贵州遵义', src: 'assets/02_zunyi.jpg', bg: '#f7e0c7' },
    { id: 3, name: '铁索飞渡', sub: '1935 · 四川泸定', src: 'assets/03_luding.jpg', bg: '#f7dec3' },
    { id: 4, name: '雪岭丹心', sub: '1935 · 夹金山', src: 'assets/04_snow_grass.jpg', bg: '#f9e2c9' },
    { id: 5, name: '三军会师', sub: '1936 · 甘肃会宁', src: 'assets/05_huining.jpg', bg: '#f9e0c6' }
  ];

  const PAGE_LABELS = [
    '序卷 · 1936—2026',
    ...STATIONS.map((s) => s.hudText),
    '终章 · 薪火明信片'
  ];

  /* ========================================================================
     2. 状态与本地存储
     ======================================================================== */
  const STORAGE_KEY = 'jiuzhi_longmarch_h5_v1';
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
    /* 忽略无痕模式存储受限 */
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      /* ignore */
    }
  }

  let currentPage = 0;
  let activeStationIndex = 0;
  let selectedSceneId = 5;
  let selectedQuote = '走好新时代的长征路，青春与山河同行。';
  let soundEnabled = false;
  let audioCtx = null;

  /* ========================================================================
     3. 轻柔古韵 WebAudio 合成音效（零外部音频依赖）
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

  function playTone(freq, duration = 0.32, volume = 0.06, delay = 0) {
    if (!soundEnabled || !audioCtx) return;
    try {
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {
      /* ignore */
    }
  }

  // 五声羽调轻拨音效
  const sfx = {
    pageTurn() {
      playTone(392.0, 0.22, 0.035, 0);
      playTone(523.25, 0.28, 0.03, 0.06);
    },
    stamp() {
      playTone(523.25, 0.28, 0.055, 0);
      playTone(659.25, 0.34, 0.05, 0.08);
      playTone(783.99, 0.48, 0.05, 0.16);
    },
    gentle() {
      playTone(329.63, 0.2, 0.035, 0);
    }
  };

  /* ========================================================================
     4. DOM 引用
     ======================================================================== */
  const scrollBook = document.getElementById('scrollBook');
  const pages = Array.from(document.querySelectorAll('.page'));
  const railDots = Array.from(document.querySelectorAll('.rail-dot'));
  const desktopNavBtns = Array.from(document.querySelectorAll('.dq-btn'));
  const hudChapterText = document.getElementById('hudChapterText');
  const hudSparkCount = document.getElementById('hudSparkCount');
  const desktopProgressText = document.getElementById('desktopProgressText');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const startJourneyBtn = document.getElementById('startJourneyBtn');
  const relayNumberDisplay = document.getElementById('relayNumberDisplay');
  const sealSummaryText = document.getElementById('sealSummaryText');
  const sealSlots = Array.from(document.querySelectorAll('.seal-slot'));

  // 模态框 1：站点史话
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

  // 定制表单与模态框 2：明信片
  const postcardForm = document.getElementById('postcardForm');
  const sceneThumbs = Array.from(document.querySelectorAll('.scene-thumb'));
  const quoteChips = Array.from(document.querySelectorAll('.quote-chip'));
  const relayNameInput = document.getElementById('relayNameInput');
  const postcardCanvas = document.getElementById('postcardCanvas');
  const postcardDialog = document.getElementById('postcardDialog');
  const postcardPreviewImg = document.getElementById('postcardPreviewImg');
  const downloadPostcardLink = document.getElementById('downloadPostcardLink');

  /* ========================================================================
     5. 界面同步与滑屏控制
     ======================================================================== */
  function goToPage(index) {
    const clamped = Math.max(0, Math.min(pages.length - 1, index));
    pages[clamped].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function updateSparkUI() {
    const count = state.lit.filter(Boolean).length;
    hudSparkCount.textContent = `${count}/5`;
    if (desktopProgressText) desktopProgressText.textContent = `${count} / 5 处已点亮`;
    sealSummaryText.textContent = `已点亮 ${count} / 5 枚`;

    state.lit.forEach((isLit, idx) => {
      const section = document.querySelector(`.page-station[data-station="${idx}"]`);
      if (section) {
        section.classList.toggle('is-lit', isLit);
        const btnText = section.querySelector('.btn-station-text');
        const beaconLabel = section.querySelector('.beacon-label');
        if (btnText) {
          btnText.textContent = isLit
            ? `已点亮「${STATIONS[idx].seal}」章 · 重温史话`
            : `解锁本站史话 · 集「${STATIONS[idx].seal}」章`;
        }
        if (beaconLabel && isLit) {
          beaconLabel.textContent = STATIONS[idx].beaconLitLabel;
        }
      }

      const railDot = document.querySelector(`.rail-dot[data-station-dot="${idx}"]`);
      if (railDot) railDot.classList.toggle('is-lit', isLit);

      if (sealSlots[idx]) sealSlots[idx].classList.toggle('is-lit', isLit);
    });
  }

  function setActivePage(index) {
    if (currentPage !== index) {
      currentPage = index;
      sfx.pageTurn();
    }
    hudChapterText.textContent = PAGE_LABELS[index] || PAGE_LABELS[0];

    railDots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
    desktopNavBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === index));
    pages.forEach((p, i) => p.classList.toggle('is-visible', i === index));
  }

  // 监听当前可见画卷页
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          const idx = Number(entry.target.dataset.page);
          setActivePage(idx);
        }
      });
    },
    { root: scrollBook, threshold: [0.55] }
  );
  pages.forEach((p) => observer.observe(p));

  // 绑定跳转按钮
  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => {
      goToPage(Number(el.dataset.goto));
    });
  });

  sealSlots.forEach((slot) => {
    slot.addEventListener('click', () => {
      const stIdx = Number(slot.dataset.jumpStation);
      goToPage(stIdx + 1);
    });
  });

  // 封面启卷按钮（同时礼貌开启轻柔音律）
  startJourneyBtn.addEventListener('click', () => {
    soundEnabled = true;
    ensureAudio();
    audioToggleBtn.classList.add('is-playing');
    audioToggleBtn.setAttribute('aria-label', '静音雅韵音效');
    sfx.stamp();
    goToPage(1);
  });

  // 音效开关
  audioToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      ensureAudio();
      sfx.gentle();
    }
    audioToggleBtn.classList.toggle('is-playing', soundEnabled);
    audioToggleBtn.setAttribute('aria-label', soundEnabled ? '静音雅韵音效' : '开启雅韵音效');
  });

  // 键盘上下键翻阅支持（弹窗打开时不抢占焦点）
  document.addEventListener('keydown', (e) => {
    if (stationDialog.open || postcardDialog.open) return;
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      goToPage(currentPage + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToPage(currentPage - 1);
    }
  });

  /* ========================================================================
     6. 站点史话与轻问答弹窗逻辑
     ======================================================================== */
  function openStationModal(index) {
    activeStationIndex = index;
    const st = STATIONS[index];
    const alreadyLit = state.lit[index];

    dialogEra.textContent = `${st.num} · ${st.era}`;
    dialogTitle.textContent = st.title;
    dialogPlace.textContent = st.place;
    dialogSealChar.textContent = st.seal;
    dialogSealBadge.classList.toggle('is-stamped', alreadyLit);
    dialogStory.textContent = st.story;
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

    dialogNextBtn.textContent = index < STATIONS.length - 1 ? '前往下一重山河' : '前往终章 · 定制明信片';
    stationDialog.showModal();
  }

  function handleQuizAnswer(stationIdx, chosenIdx, clickedBtn) {
    const st = STATIONS[stationIdx];
    const allBtns = Array.from(quizOptions.querySelectorAll('.quiz-opt'));
    allBtns.forEach((b) => b.classList.remove('is-wrong', 'is-correct'));

    if (chosenIdx === st.quiz.answer) {
      clickedBtn.classList.add('is-correct');
      quizFeedback.textContent = st.quiz.explain;
      state.lit[stationIdx] = true;
      persistState();
      dialogSealBadge.classList.add('is-stamped');
      updateSparkUI();
      sfx.stamp();
    } else {
      clickedBtn.classList.add('is-wrong');
      quizFeedback.textContent = '差一点点，结合上面的史话再试一次吧。';
      sfx.gentle();
    }
  }

  document.querySelectorAll('[data-open-station]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openStationModal(Number(btn.dataset.openStation));
    });
  });

  dialogNextBtn.addEventListener('click', () => {
    const targetPage = activeStationIndex + 2; // station 0 is page 1, next is page 2... station 4 next is page 6
    stationDialog.close();
    goToPage(targetPage);
  });

  // Safari 等不支持 <dialog closedby="any"> 的浏览器轻触背景关闭回退（遵循 modern-web-guidance）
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

  // 重置 dialog.returnValue 防止旧值泄漏
  [stationDialog, postcardDialog].forEach((dlg) => {
    dlg.addEventListener('close', () => {
      dlg.returnValue = '';
    });
  });

  /* ========================================================================
     7. 终屏定制交互与 1080×1920 高清纪念明信片 Canvas 合成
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

  function wrapChineseLines(ctx, text, maxWidth) {
    // 优先保持两句诗意对称排版：若单行略超宽度且含中文逗号，在逗号后自然断行并遵守避头点规则
    if (ctx.measureText(text).width <= maxWidth) return [text];
    const commaIdx = text.indexOf('，');
    if (commaIdx > 0 && commaIdx < text.length - 2) {
      const part1 = text.slice(0, commaIdx + 1);
      const part2 = text.slice(commaIdx + 1);
      if (ctx.measureText(part1).width <= maxWidth && ctx.measureText(part2).width <= maxWidth) {
        return [part1, part2];
      }
    }
    const noLineStart = new Set(['，', '。', '、', '！', '？', '；', '：', '”', '’', '》', '）', '】']);
    const lines = [];
    let current = '';
    for (const ch of text) {
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current) {
        if (noLineStart.has(ch)) {
          lines.push(current + ch);
          current = '';
        } else {
          lines.push(current);
          current = ch;
        }
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  async function renderPostcard() {
    const scene = SCENES[selectedSceneId] || SCENES[5];
    const userName = (relayNameInput.value || '').trim() || '建科青年';
    const relayStr = String(state.relayNumber).padStart(5, '0');
    const litCount = state.lit.filter(Boolean).length;

    const W = 1080;
    const H = 1920;
    const ctx = postcardCanvas.getContext('2d');

    // 1. 宣纸底色
    ctx.fillStyle = scene.bg;
    ctx.fillRect(0, 0, W, H);

    // 2. 绘制纸雕高清主图（全幅适配）
    const img = await loadImage(scene.src);
    ctx.drawImage(img, 0, 0, W, H);

    // 3. 上下柔和宣纸护底渐变，保证明信片文字极佳可读性
    const topGrad = ctx.createLinearGradient(0, 0, 0, 500);
    topGrad.addColorStop(0, 'rgba(249, 232, 209, 0.92)');
    topGrad.addColorStop(0.6, 'rgba(249, 232, 209, 0.42)');
    topGrad.addColorStop(1, 'rgba(249, 232, 209, 0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, W, 500);

    const botGrad = ctx.createLinearGradient(0, 1280, 0, H);
    botGrad.addColorStop(0, 'rgba(249, 232, 209, 0)');
    botGrad.addColorStop(0.32, 'rgba(249, 232, 209, 0.78)');
    botGrad.addColorStop(1, 'rgba(247, 226, 198, 0.98)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, 1280, W, H - 1280);

    // 4. 博物馆双层烫金画框
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.65)';
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(56, 56, W - 112, H - 112);

    // 5. 顶部标题排版
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8c6b48';
    ctx.font = '600 28px "Songti SC", "STSong", "SimSun", serif';
    ctx.fillText('纪 念 中 国 工 农 红 军 长 征 胜 利 90 周 年', W / 2, 134);

    ctx.fillStyle = '#7f1c15';
    ctx.font = '700 94px "Songti SC", "STSong", "SimSun", serif';
    ctx.fillText('九 秩 山 河', W / 2, 250);

    ctx.fillStyle = '#2b211a';
    ctx.font = '600 34px "Songti SC", "STSong", "SimSun", serif';
    ctx.fillText(`纸雕长征卷 · ${scene.name}（${scene.sub}）`, W / 2, 314);

    // 6. 底部纪念笺纸信息卡片
    const cardX = 84;
    const cardY = 1410;
    const cardW = W - 168;
    const cardH = 382;

    ctx.fillStyle = 'rgba(253, 247, 236, 0.9)';
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 20);
    ctx.fill();
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 接力编号与集章徽标
    ctx.textAlign = 'left';
    ctx.fillStyle = '#b52d23';
    ctx.font = '600 28px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(`NO.${relayStr}  ·  第 ${state.relayNumber} 位建科接力青年`, cardX + 44, cardY + 64);

    // 分割细金线
    ctx.strokeStyle = 'rgba(184, 135, 63, 0.42)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cardX + 44, cardY + 86);
    ctx.lineTo(cardX + cardW - 44, cardY + 86);
    ctx.stroke();

    // 青春寄语正文
    ctx.fillStyle = '#2b211a';
    ctx.font = '600 38px "Songti SC", "STSong", "SimSun", serif';
    const quoteLines = wrapChineseLines(ctx, `“${selectedQuote}”`, cardW - 210);
    quoteLines.forEach((line, i) => {
      ctx.fillText(line, cardX + 44, cardY + 150 + i * 56);
    });

    // 署名与点亮星火数
    ctx.fillStyle = '#645245';
    ctx.font = '500 28px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(`接力人：${userName}`, cardX + 44, cardY + 292);
    ctx.fillText(`已点亮长征星火：${litCount} / 5 处`, cardX + 44, cardY + 338);

    // 手绘质感朱砂方形印章（薪火相传）
    ctx.save();
    ctx.translate(cardX + cardW - 116, cardY + 258);
    ctx.rotate(-0.08);
    ctx.fillStyle = '#b52d23';
    ctx.beginPath();
    ctx.roundRect(-58, -58, 116, 116, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(253, 247, 236, 0.72)';
    ctx.lineWidth = 3;
    ctx.strokeRect(-49, -49, 98, 98);
    ctx.fillStyle = '#fdf7ec';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 38px "Songti SC", "STSong", "SimSun", serif';
    ctx.fillText('薪火', 0, -21);
    ctx.fillText('相传', 0, 23);
    ctx.restore();

    // 底部赛事落款
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#735f50';
    ctx.font = '500 24px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('吉林建筑科技学院 · 第五届大学生网络文化节  |  争做校园好网民', W / 2, 1844);

    return postcardCanvas.toDataURL('image/png');
  }

  postcardForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const dataUrl = await renderPostcard();
      postcardPreviewImg.src = dataUrl;
      downloadPostcardLink.href = dataUrl;
      sfx.stamp();
      postcardDialog.showModal();
    } catch (err) {
      console.error('生成明信片失败:', err);
    }
  });

  /* ========================================================================
     8. 初始化渲染
     ======================================================================== */
  relayNumberDisplay.textContent = String(state.relayNumber).padStart(5, '0');
  updateSparkUI();
})();
