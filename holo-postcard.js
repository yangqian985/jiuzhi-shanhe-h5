/**
 * 九秩山河 · 纸雕长征卷 — 终章 3D 暗金烫金立体纪念明信片引擎
 * 借鉴 EverettFish/holo-card-studio (MIT) 的多图层视差与全息光学着色思路，
 * 定制为「故宫/国博文创 · 暗金烫金 + 暖金珠光微闪」正反双面可翻转立体卡。
 */
import * as THREE from './vendor/three.module.min.js';

const CARD_W = 4.55;
const CARD_H = 6.37; // 5:7 经典收藏卡比例
const CARD_R = 0.24;
const CARD_DEPTH = 0.11;

const SHARED_GLSL = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uFoil;
uniform vec3 uView;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// 风格 1：故宫暗金烫金 + 暖金珠光色带（无高饱和赛博彩虹）
vec3 antiqueGoldPalette(float t) {
  t = fract(t);
  vec3 bronze    = vec3(0.58, 0.41, 0.18);
  vec3 warmGold  = vec3(0.86, 0.70, 0.38);
  vec3 champagne = vec3(0.98, 0.92, 0.77);
  vec3 palePearl = vec3(0.93, 0.87, 0.78);
  if (t < 0.34) return mix(bronze, warmGold, t / 0.34);
  if (t < 0.68) return mix(warmGold, champagne, (t - 0.34) / 0.34);
  return mix(champagne, palePearl, (t - 0.68) / 0.32);
}

vec3 softOverlay(vec3 b, vec3 f) {
  return mix(2.0 * b * f, 1.0 - 2.0 * (1.0 - b) * (1.0 - f), step(vec3(0.5), b));
}

vec2 parallaxUv(vec2 uv, float scale, float depth) {
  return (uv - 0.5) * scale + 0.5 + uView.xy / max(abs(uView.z), 0.38) * depth * 0.11;
}

float silkWave(vec2 p) {
  vec2 a = p + uView.xy * 1.85;
  return 0.5 + 0.5 * sin((a.x * 0.82 - a.y * 0.57) * 6.28318 * 0.62 + 3.6 * noise(a * 2.1));
}

// 细腻金砂微芒（Voronoi 离散微点，克制不喧宾夺主）
float goldDust(vec2 p) {
  vec2 q = p * 84.0;
  vec2 id = floor(q);
  vec2 f = fract(q);
  float first = 9.0;
  float second = 9.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = vec2(hash(id + g), hash(id + g + 41.7));
      float d = length(g + o - f);
      if (d < first) {
        second = first;
        first = d;
      } else {
        second = min(second, d);
      }
    }
  }
  float glint = 1.0 - smoothstep(0.012, 0.042, second - first);
  float sparse = step(0.915, hash(id + 13.4));
  float twinkle = pow(0.5 + 0.5 * sin(uTime * 1.45 + hash(id) * 28.0 + uView.x * 22.0 + uView.y * 17.0), 5.0);
  return glint * sparse * twinkle;
}
`;

const FACE_VERTEX = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FRONT_FRAGMENT = SHARED_GLSL + `
uniform sampler2D tArtwork;
uniform sampler2D tOverlay;
uniform sampler2D tGoldMask;

void main() {
  vec2 uv = vUv;
  // 背景画卷轻微后退，前景题签与朱砂印微微浮出，营造纸雕立体景深
  vec2 bgUv = clamp(parallaxUv(uv, 1.045, -0.22), 0.0, 1.0);
  vec2 fgUv = clamp(parallaxUv(uv, 0.992, 0.11), 0.0, 1.0);

  vec3 art = texture2D(tArtwork, bgUv).rgb;
  vec4 ov  = texture2D(tOverlay, fgUv);
  float goldMask = texture2D(tGoldMask, fgUv).r;

  float w = silkWave(uv);
  vec3 goldCol = antiqueGoldPalette(w * 0.85 + noise(uv * 4.5) * 0.12);

  // 1) 纸雕画卷底面：极克制的宣纸暖金珠光呼吸（不改变固有色与细节层级）
  float luma = dot(art, vec3(0.299, 0.587, 0.114));
  float paperSheenMask = smoothstep(0.32, 0.92, luma) * 0.34;
  vec3 col = mix(art, softOverlay(art, goldCol), uFoil * paperSheenMask * 0.42);

  // 2) 斜向柔和扫光带（随视角与手势滑动）
  float sweep1 = pow(max(0.0, sin((uv.x * 0.78 + uv.y * 0.42 + uView.x * 1.65 + uView.y * 0.85) * 6.28318)), 10.0);
  float sweep2 = pow(max(0.0, sin((uv.x * -0.52 + uv.y * 0.74 - uView.x * 1.15 + uView.y * 1.2) * 6.28318)), 14.0);
  col += goldCol * sweep1 * uFoil * (0.09 + paperSheenMask * 0.14);
  col += vec3(1.0, 0.95, 0.82) * sweep2 * uFoil * 0.05;

  // 3) 细腻金砂微闪（落于画面明亮云纹与留白处）
  col += vec3(1.0, 0.91, 0.68) * goldDust(bgUv) * uFoil * (0.36 + paperSheenMask * 0.42);

  // 4) 合成前景题签、边框与朱砂印
  col = mix(col, ov.rgb, ov.a);

  // 5) 烫金线条/框饰专属强金属反光（故宫暗金烫金质感核心）
  float metalSweep = pow(max(0.0, sin((uv.x * 0.85 + uv.y * 0.38 + uView.x * 2.1 + uView.y * 1.1) * 6.28318)), 5.0);
  vec3 foilMetal = mix(goldCol * 1.05, vec3(1.0, 0.96, 0.84), metalSweep * 0.78);
  col = mix(col, foilMetal, goldMask * (0.48 + metalSweep * 0.42) * uFoil);
  col += vec3(1.0, 0.94, 0.76) * goldMask * metalSweep * 0.32 * uFoil;

  // 6) 卡面柔和指针径向玻璃微高光
  vec2 glareCenter = vec2(0.5, 0.5) - uView.xy * 0.62;
  float glare = exp(-dot(uv - glareCenter, uv - glareCenter) * 4.8);
  col += vec3(1.0, 0.96, 0.88) * glare * 0.09 * uFoil;

  // 7) 边沿微弱金属切边高光
  vec2 edgeDist = min(uv, 1.0 - uv);
  float rim = 1.0 - smoothstep(0.0, 0.022, min(edgeDist.x, edgeDist.y));
  col = mix(col, mix(vec3(0.76, 0.58, 0.28), vec3(1.0, 0.93, 0.75), sweep1), rim * 0.62);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

const BACK_FRAGMENT = SHARED_GLSL + `
uniform sampler2D tBack;
uniform sampler2D tBackGold;

void main() {
  vec2 uv = vUv;
  vec3 base = texture2D(tBack, uv).rgb;
  float goldMask = texture2D(tBackGold, uv).r;

  float w = silkWave(uv);
  vec3 goldCol = antiqueGoldPalette(w * 0.8 + noise(uv * 6.0) * 0.1);
  float sweep = pow(max(0.0, sin((uv.x * 0.76 + uv.y * 0.44 + uView.x * 1.7 + uView.y * 0.9) * 6.28318)), 8.0);

  // 背面宣纸温润珠光底纹 + 烫金线反光
  vec2 p = uv - 0.5;
  float filigree = 0.5 + 0.5 * sin(length(p * vec2(1.0, 1.38)) * 74.0 + noise(p * 10.0) * 3.0);
  vec3 col = base + goldCol * filigree * 0.018 * uFoil;
  col += goldCol * sweep * 0.055 * uFoil;

  // 背面暗金边框与徽记烫金流光
  vec3 foilMetal = mix(goldCol, vec3(1.0, 0.96, 0.84), sweep * 0.75);
  col = mix(col, foilMetal, goldMask * (0.45 + sweep * 0.42) * uFoil);
  col += vec3(1.0, 0.93, 0.76) * goldMask * sweep * 0.26 * uFoil;

  // 背面边缘微高光
  vec2 edgeDist = min(uv, 1.0 - uv);
  float rim = 1.0 - smoothstep(0.0, 0.022, min(edgeDist.x, edgeDist.y));
  col = mix(col, mix(vec3(0.74, 0.56, 0.27), vec3(0.98, 0.90, 0.70), sweep), rim * 0.58);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

const EDGE_FRAGMENT = SHARED_GLSL + `
void main() {
  float w = silkWave(vUv * 1.4);
  vec3 gold = antiqueGoldPalette(w);
  float spec = pow(max(0.0, sin((vUv.x * 3.0 + vUv.y * 2.0 + uView.x * 2.4 + uView.y * 1.6) * 3.14159)), 4.0);
  vec3 col = mix(vec3(0.56, 0.39, 0.16), gold, 0.72) + vec3(0.98, 0.92, 0.74) * spec * 0.28;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function createRoundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function normalizeShapeUV(geo, w, h) {
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + w / 2) / w;
    uv[i * 2 + 1] = (pos.getY(i) + h / 2) / h;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

function drawXuanPaperBase(ctx, W, H, tone = '#F5E4CA') {
  ctx.fillStyle = tone;
  ctx.fillRect(0, 0, W, H);
  // 极柔和暖纸肌理渐变
  const g = ctx.createRadialGradient(W * 0.5, H * 0.38, 60, W * 0.5, H * 0.5, H * 0.72);
  g.addColorStop(0, 'rgba(255, 250, 238, 0.42)');
  g.addColorStop(1, 'rgba(184, 135, 63, 0.14)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 细微宣纸纤维点
  ctx.fillStyle = 'rgba(130, 96, 54, 0.045)';
  for (let i = 0; i < 620; i++) {
    const px = ((i * 733) % W);
    const py = ((i * 1297) % H);
    const rw = 1 + (i % 3);
    ctx.fillRect(px, py, rw, 1);
  }
}

function drawCornerFret(ctx, x, y, dx, dy, size, color, lw) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(x, y + dy * size);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dx * size, y);
  ctx.moveTo(x + dx * (size * 0.34), y + dy * (size * 0.34));
  ctx.lineTo(x + dx * (size * 0.34), y + dy * (size * 0.78));
  ctx.moveTo(x + dx * (size * 0.34), y + dy * (size * 0.34));
  ctx.lineTo(x + dx * (size * 0.78), y + dy * (size * 0.34));
  ctx.stroke();
  ctx.restore();
}

function tracePerforation(ctx, x, y, w, h, r = 5, step = 15) {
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

function wrapChineseLines(ctx, text, maxW) {
  const chars = Array.from(String(text || ''));
  const lines = [];
  let cur = '';
  for (const ch of chars) {
    if (ctx.measureText(cur + ch).width > maxW && cur) {
      lines.push(cur);
      cur = ch;
    } else {
      cur += ch;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/**
 * 动态绘制 3D 卡片正面与背面的高精度 Canvas 纹理（900×1260）
 */
function buildCardTextures(data) {
  const W = 900;
  const H = 1260;

  // 1) 正面底图 tArtwork
  const artCanvas = document.createElement('canvas');
  artCanvas.width = W;
  artCanvas.height = H;
  const aCtx = artCanvas.getContext('2d');
  drawXuanPaperBase(aCtx, W, H, data.sceneBg || '#F5E4CA');

  if (data.img) {
    const img = data.img;
    const scale = Math.max(W / img.width, H / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    const dx = (W - dw) * 0.5;
    const dy = (H - dh) * 0.5;
    aCtx.drawImage(img, dx, dy, dw, dh);
  }

  // 顶部与底部温润宣纸柔晕，保证烫金题签和篆印清晰高雅
  const topGrad = aCtx.createLinearGradient(0, 0, 0, 310);
  topGrad.addColorStop(0, 'rgba(246, 229, 203, 0.86)');
  topGrad.addColorStop(0.58, 'rgba(246, 229, 203, 0.34)');
  topGrad.addColorStop(1, 'rgba(246, 229, 203, 0)');
  aCtx.fillStyle = topGrad;
  aCtx.fillRect(0, 0, W, 310);

  const botGrad = aCtx.createLinearGradient(0, H - 360, 0, H);
  botGrad.addColorStop(0, 'rgba(246, 229, 203, 0)');
  botGrad.addColorStop(0.45, 'rgba(246, 229, 203, 0.76)');
  botGrad.addColorStop(1, 'rgba(244, 224, 194, 0.96)');
  aCtx.fillStyle = botGrad;
  aCtx.fillRect(0, H - 360, W, 360);

  // 2) 正面前景装饰与烫金遮罩 tOverlay + tGoldMask
  const ovCanvas = document.createElement('canvas');
  ovCanvas.width = W;
  ovCanvas.height = H;
  const oCtx = ovCanvas.getContext('2d');

  const gmCanvas = document.createElement('canvas');
  gmCanvas.width = W;
  gmCanvas.height = H;
  const gCtx = gmCanvas.getContext('2d');
  gCtx.fillStyle = '#000000';
  gCtx.fillRect(0, 0, W, H);

  const strokeBoth = (fn, goldColor = '#B6863E') => {
    oCtx.save();
    oCtx.strokeStyle = goldColor;
    oCtx.fillStyle = goldColor;
    fn(oCtx, false);
    oCtx.restore();

    gCtx.save();
    gCtx.strokeStyle = '#FFFFFF';
    gCtx.fillStyle = '#FFFFFF';
    fn(gCtx, true);
    gCtx.restore();
  };

  // 双层故宫金边 + 四角回纹
  strokeBoth((ctx) => {
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.lineWidth = 1.6;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    drawCornerFret(ctx, 42, 42, 1, 1, 34, ctx.strokeStyle, 3);
    drawCornerFret(ctx, W - 42, 42, -1, 1, 34, ctx.strokeStyle, 3);
    drawCornerFret(ctx, 42, H - 42, 1, -1, 34, ctx.strokeStyle, 3);
    drawCornerFret(ctx, W - 42, H - 42, -1, -1, 34, ctx.strokeStyle, 3);
  }, '#B8873F');

  // 顶部右侧：文物级竖排烫金题签牌匾「九秩山河」
  const px = W - 148;
  const py = 74;
  const pw = 84;
  const ph = 312;
  oCtx.save();
  oCtx.fillStyle = 'rgba(252, 245, 233, 0.88)';
  oCtx.fillRect(px, py, pw, ph);
  oCtx.restore();

  strokeBoth((ctx) => {
    ctx.lineWidth = 2.6;
    ctx.strokeRect(px, py, pw, ph);
    ctx.lineWidth = 1.2;
    ctx.strokeRect(px + 7, py + 7, pw - 14, ph - 14);
  }, '#B8873F');

  oCtx.save();
  oCtx.fillStyle = '#8B2118';
  oCtx.font = '700 44px "KaiTi", "STKaiti", "Songti SC", serif';
  oCtx.textAlign = 'center';
  oCtx.textBaseline = 'middle';
  ['九', '秩', '山', '河'].forEach((ch, idx) => {
    oCtx.fillText(ch, px + pw / 2, py + 54 + idx * 66);
  });
  oCtx.restore();

  // 顶部左侧：纪年竖章与站点名
  oCtx.save();
  oCtx.fillStyle = '#6B4E2B';
  oCtx.font = '600 22px "FangSong", "STFangsong", serif';
  oCtx.textAlign = 'left';
  oCtx.fillText('1936 — 2026', 68, 98);
  oCtx.fillStyle = '#8B2118';
  oCtx.font = '700 32px "KaiTi", "STKaiti", serif';
  oCtx.fillText(data.sceneName || '三军会师', 68, 138);
  oCtx.fillStyle = '#5E4B3E';
  oCtx.font = '500 20px "FangSong", "STFangsong", serif';
  oCtx.fillText(data.sceneSub || '1936 · 会宁', 68, 170);
  oCtx.restore();

  strokeBoth((ctx) => {
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(68, 184);
    ctx.lineTo(222, 184);
    ctx.stroke();
  }, '#C2934B');

  // 底部区域：典藏卡标题 + 五枚动态朱砂篆印
  strokeBoth((ctx) => {
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(70, H - 246);
    ctx.lineTo(W - 70, H - 246);
    ctx.stroke();
  }, '#B8873F');

  oCtx.save();
  oCtx.fillStyle = '#8B2118';
  oCtx.font = '700 30px "KaiTi", "STKaiti", serif';
  oCtx.textAlign = 'center';
  oCtx.fillText('纪念中国工农红军长征胜利九十周年', W / 2, H - 202);
  oCtx.fillStyle = '#6B4E2B';
  oCtx.font = '600 18px "FangSong", "STFangsong", serif';
  oCtx.fillText(`典藏编号 NO.${data.relayStr}  ·  ${data.userName} 敬藏`, W / 2, H - 168);
  oCtx.restore();

  // 五枚动态朱砂篆印（未集齐的以淡金线框显示，已集齐的以朱砂阴/阳文印章点亮）
  const seals = data.seals || ['启', '明', '勇', '坚', '汇'];
  const lit = data.lit || [false, false, false, false, false];
  const gap = 82;
  const startX = W / 2 - gap * 2;
  const sealY = H - 104;
  seals.forEach((ch, idx) => {
    const cx = startX + idx * gap;
    const isLit = Boolean(lit[idx]);
    const isYin = idx % 2 === 0;
    oCtx.save();
    oCtx.translate(cx, sealY);
    if (isLit) {
      if (isYin) {
        oCtx.fillStyle = '#B52D23';
        oCtx.fillRect(-24, -24, 48, 48);
        oCtx.strokeStyle = 'rgba(253, 247, 236, 0.72)';
        oCtx.lineWidth = 1.6;
        oCtx.strokeRect(-20, -20, 40, 40);
        oCtx.fillStyle = '#FDF7EC';
      } else {
        oCtx.fillStyle = 'rgba(253, 247, 236, 0.92)';
        oCtx.fillRect(-24, -24, 48, 48);
        oCtx.strokeStyle = '#B52D23';
        oCtx.lineWidth = 2.6;
        oCtx.strokeRect(-22, -22, 44, 44);
        oCtx.fillStyle = '#B52D23';
      }
      oCtx.font = '700 28px "KaiTi", "STKaiti", serif';
      oCtx.textAlign = 'center';
      oCtx.textBaseline = 'middle';
      oCtx.fillText(ch, 0, 2);
    } else {
      oCtx.strokeStyle = 'rgba(184, 135, 63, 0.55)';
      oCtx.lineWidth = 1.5;
      oCtx.setLineDash([4, 3]);
      oCtx.strokeRect(-22, -22, 44, 44);
      oCtx.setLineDash([]);
      oCtx.fillStyle = 'rgba(138, 108, 70, 0.45)';
      oCtx.font = '600 24px "KaiTi", "STKaiti", serif';
      oCtx.textAlign = 'center';
      oCtx.textBaseline = 'middle';
      oCtx.fillText(ch, 0, 2);
    }
    oCtx.restore();
  });

  // 3) 背面纹理 tBack + tBackGold（实体中式纪念明信片背面）
  const backCanvas = document.createElement('canvas');
  backCanvas.width = W;
  backCanvas.height = H;
  const bCtx = backCanvas.getContext('2d');
  drawXuanPaperBase(bCtx, W, H, '#F4E3C7');

  const bgmCanvas = document.createElement('canvas');
  bgmCanvas.width = W;
  bgmCanvas.height = H;
  const bgCtx = bgmCanvas.getContext('2d');
  bgCtx.fillStyle = '#000000';
  bgCtx.fillRect(0, 0, W, H);

  const strokeBackBoth = (fn, goldColor = '#B6863E') => {
    bCtx.save();
    bCtx.strokeStyle = goldColor;
    bCtx.fillStyle = goldColor;
    fn(bCtx);
    bCtx.restore();

    bgCtx.save();
    bgCtx.strokeStyle = '#FFFFFF';
    bgCtx.fillStyle = '#FFFFFF';
    fn(bgCtx);
    bgCtx.restore();
  };

  strokeBackBoth((ctx) => {
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    drawCornerFret(ctx, 42, 42, 1, 1, 32, ctx.strokeStyle, 2.8);
    drawCornerFret(ctx, W - 42, 42, -1, 1, 32, ctx.strokeStyle, 2.8);
    drawCornerFret(ctx, 42, H - 42, 1, -1, 32, ctx.strokeStyle, 2.8);
    drawCornerFret(ctx, W - 42, H - 42, -1, -1, 32, ctx.strokeStyle, 2.8);
  });

  // 背面顶部：邮政明信片抬头
  bCtx.save();
  bCtx.fillStyle = '#8B2118';
  bCtx.font = '700 32px "KaiTi", "STKaiti", serif';
  bCtx.textAlign = 'left';
  bCtx.fillText('中 国 纪 念 明 信 片', 78, 114);
  bCtx.fillStyle = '#8A6B45';
  bCtx.font = '600 16px Georgia, serif';
  bCtx.fillText('COMMEMORATIVE POSTCARD · 1936—2026', 78, 146);
  bCtx.restore();

  // 背面右上角：实体齿孔邮票 + 朱砂纪念邮戳
  const sx = W - 266;
  const sy = 80;
  const sw = 188;
  const sh = 248;
  bCtx.save();
  tracePerforation(bCtx, sx, sy, sw, sh, 5, 16);
  bCtx.fillStyle = '#FFF9EE';
  bCtx.fill();
  bCtx.strokeStyle = 'rgba(184, 135, 63, 0.72)';
  bCtx.lineWidth = 2;
  bCtx.stroke();
  bCtx.restore();

  if (data.img) {
    bCtx.save();
    bCtx.beginPath();
    bCtx.rect(sx + 13, sy + 13, sw - 26, sh - 48);
    bCtx.clip();
    const sc = Math.max((sw - 26) / data.img.width, (sh - 48) / data.img.height);
    const dw = data.img.width * sc;
    const dh = data.img.height * sc;
    bCtx.drawImage(data.img, sx + 13 + (sw - 26 - dw) * 0.5, sy + 13 + (sh - 48 - dh) * 0.5, dw, dh);
    bCtx.restore();
  }
  bCtx.save();
  bCtx.fillStyle = '#8B2118';
  bCtx.font = '700 18px "KaiTi", "STKaiti", serif';
  bCtx.textAlign = 'center';
  bCtx.fillText(`${data.sceneName || '九秩山河'} · 九秩邮资`, sx + sw / 2, sy + sh - 14);
  bCtx.restore();

  // 圆形纪念邮戳（半压邮票左下角，真实感拉满）
  bCtx.save();
  bCtx.translate(sx - 26, sy + sh - 34);
  bCtx.rotate(-0.18);
  bCtx.strokeStyle = 'rgba(181, 45, 35, 0.72)';
  bCtx.fillStyle = 'rgba(181, 45, 35, 0.76)';
  bCtx.lineWidth = 2.6;
  bCtx.beginPath();
  bCtx.arc(0, 0, 62, 0, Math.PI * 2);
  bCtx.stroke();
  bCtx.lineWidth = 1.2;
  bCtx.beginPath();
  bCtx.arc(0, 0, 52, 0, Math.PI * 2);
  bCtx.stroke();
  bCtx.beginPath();
  bCtx.moveTo(-48, -12);
  bCtx.lineTo(48, -12);
  bCtx.moveTo(-48, 14);
  bCtx.lineTo(48, 14);
  bCtx.stroke();
  bCtx.font = '700 16px "KaiTi", "STKaiti", serif';
  bCtx.textAlign = 'center';
  bCtx.fillText('长征胜利九十周年', 0, -24);
  bCtx.font = '700 17px Georgia, serif';
  bCtx.fillText('1936 · 2026', 0, 6);
  bCtx.font = '600 14px "FangSong", "STFangsong", serif';
  bCtx.fillText('纸雕长征卷', 0, 34);
  bCtx.restore();

  // 中部烫金分隔线
  strokeBackBoth((ctx) => {
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(78, 374);
    ctx.lineTo(W - 78, 374);
    ctx.stroke();
  });

  // 背面寄语区（信笺横线 + 楷体寄语）
  bCtx.save();
  bCtx.fillStyle = '#8A6B45';
  bCtx.font = '600 22px "FangSong", "STFangsong", serif';
  bCtx.fillText('薪火寄语', 78, 434);

  bCtx.fillStyle = '#2B211A';
  bCtx.font = '700 38px "KaiTi", "STKaiti", serif';
  const lines = wrapChineseLines(bCtx, data.quote || '走好新时代的长征路，青春与山河同行。', W - 180);
  const baseLineY = 508;
  const lineGap = 72;
  for (let i = 0; i < Math.max(3, lines.length); i++) {
    const ly = baseLineY + i * lineGap;
    bCtx.strokeStyle = 'rgba(184, 135, 63, 0.34)';
    bCtx.lineWidth = 1.4;
    bCtx.beginPath();
    bCtx.moveTo(78, ly + 18);
    bCtx.lineTo(W - 78, ly + 18);
    bCtx.stroke();
    if (lines[i]) {
      bCtx.fillText(lines[i], 86, ly);
    }
  }
  bCtx.restore();

  // 接力者署名、集印印记与落款
  const litCount = lit.filter(Boolean).length;
  bCtx.save();
  bCtx.fillStyle = '#8B2118';
  bCtx.font = '700 32px "KaiTi", "STKaiti", serif';
  bCtx.textAlign = 'right';
  bCtx.fillText(`—— ${data.userName}`, W - 86, 836);

  bCtx.fillStyle = '#6B4E2B';
  bCtx.font = '600 22px "FangSong", "STFangsong", serif';
  bCtx.fillText(`第 ${data.relayStr} 位星火接力者 · 已集 ${litCount}/5 枚朱砂印`, W - 86, 882);
  bCtx.restore();

  // 底部烫金六角「九秩」徽章 + 赛事落款
  strokeBackBoth((ctx) => {
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(78, H - 232);
    ctx.lineTo(W - 78, H - 232);
    ctx.stroke();

    // 六角暗金徽章外框
    const cx = 136;
    const cy = H - 140;
    const hr = 44;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      const vx = cx + Math.cos(a) * hr;
      const vy = cy + Math.sin(a) * hr;
      if (i === 0) ctx.moveTo(vx, vy);
      else ctx.lineTo(vx, vy);
    }
    ctx.closePath();
    ctx.stroke();
  });

  bCtx.save();
  bCtx.fillStyle = '#B52D23';
  bCtx.font = '700 26px "KaiTi", "STKaiti", serif';
  bCtx.textAlign = 'center';
  bCtx.textBaseline = 'middle';
  bCtx.fillText('九秩', 136, H - 140);

  bCtx.textAlign = 'left';
  bCtx.textBaseline = 'alphabetic';
  bCtx.fillStyle = '#3B2B20';
  bCtx.font = '700 25px "KaiTi", "STKaiti", serif';
  bCtx.fillText('九秩山河 · 纸雕长征卷', 202, H - 150);
  bCtx.fillStyle = '#755D49';
  bCtx.font = '500 19px "FangSong", "STFangsong", serif';
  bCtx.fillText('吉林建筑科技学院 · 第五届大学生网络文化节', 202, H - 116);
  bCtx.fillStyle = '#9C7640';
  bCtx.font = '600 17px Georgia, serif';
  bCtx.fillText('https://h5.mywk.online', 202, H - 84);
  bCtx.restore();

  const makeTex = (canvas, maxAniso = 4) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = maxAniso;
    tex.needsUpdate = true;
    return tex;
  };

  const makeLinearTex = (canvas, maxAniso = 4) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.NoColorSpace;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = maxAniso;
    tex.needsUpdate = true;
    return tex;
  };

  const aniso = Math.max(1, Math.min(8, Number(data.maxAniso) || 4));
  return {
    tArtwork: makeTex(artCanvas, aniso),
    tOverlay: makeTex(ovCanvas, aniso),
    tGoldMask: makeLinearTex(gmCanvas, aniso),
    tBack: makeTex(backCanvas, aniso),
    tBackGold: makeLinearTex(bgmCanvas, aniso)
  };
}

export class HoloPostcardViewer {
  constructor(container, { onFlipChange } = {}) {
    this.container = container;
    this.onFlipChange = onFlipChange || (() => {});
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.flipped = false;
    this.auto = !this.reduced;
    this.dragging = false;
    this.targetX = 0.04;
    this.targetY = -0.18;
    this.rotX = this.targetX;
    this.rotY = this.targetY;
    this.lastPos = { x: 0, y: 0 };
    this.lastTime = 0;
    this.elapsed = 0;
    this.active = false;
    this.textures = null;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    this.camera.position.set(0, 0, 14.2);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: 'high-performance'
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy ? this.renderer.capabilities.getMaxAnisotropy() : 4);
    this.container.replaceChildren();
    this.container.appendChild(this.renderer.domElement);

    this.uniforms = {
      tArtwork: { value: null },
      tOverlay: { value: null },
      tGoldMask: { value: null },
      tBack: { value: null },
      tBackGold: { value: null },
      uTime: { value: 0 },
      uFoil: { value: 0.78 },
      uView: { value: new THREE.Vector3(0, 0, 1) }
    };

    this.buildCardMesh();
    this.bindEvents();
    this.resize();
  }

  buildCardMesh() {
    this.root = new THREE.Group();
    const shape = createRoundedRectShape(CARD_W, CARD_H, CARD_R);

    // 1) 立体拉丝暗金卡片实体边（带微倒角）
    const bodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: CARD_DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.016,
      bevelSegments: 2,
      curveSegments: 16
    });
    bodyGeo.translate(0, 0, -CARD_DEPTH / 2);
    const edgeMat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: FACE_VERTEX,
      fragmentShader: EDGE_FRAGMENT
    });
    this.bodyMesh = new THREE.Mesh(bodyGeo, edgeMat);
    this.root.add(this.bodyMesh);

    // 2) 正面卡片面（精确 0..1 UV）
    const frontGeo = new THREE.ShapeGeometry(shape, 16);
    normalizeShapeUV(frontGeo, CARD_W, CARD_H);
    const frontMat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: FACE_VERTEX,
      fragmentShader: FRONT_FRAGMENT,
      side: THREE.FrontSide
    });
    this.frontMesh = new THREE.Mesh(frontGeo, frontMat);
    this.frontMesh.position.z = CARD_DEPTH / 2 + 0.021;
    this.root.add(this.frontMesh);

    // 3) 背面卡片面（绕 Y 轴旋转 180°，翻到背面时文字正向可读）
    const backGeo = new THREE.ShapeGeometry(shape, 16);
    normalizeShapeUV(backGeo, CARD_W, CARD_H);
    const backMat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: FACE_VERTEX,
      fragmentShader: BACK_FRAGMENT,
      side: THREE.FrontSide
    });
    this.backMesh = new THREE.Mesh(backGeo, backMat);
    this.backMesh.rotation.y = Math.PI;
    this.backMesh.position.z = -(CARD_DEPTH / 2 + 0.021);
    this.root.add(this.backMesh);

    this.scene.add(this.root);
  }

  updateCard(data) {
    if (this.textures) {
      Object.values(this.textures).forEach((t) => t && t.dispose());
    }
    this.textures = buildCardTextures({ ...data, maxAniso: this.maxAniso });
    this.uniforms.tArtwork.value = this.textures.tArtwork;
    this.uniforms.tOverlay.value = this.textures.tOverlay;
    this.uniforms.tGoldMask.value = this.textures.tGoldMask;
    this.uniforms.tBack.value = this.textures.tBack;
    this.uniforms.tBackGold.value = this.textures.tBackGold;
    this.reset(true);
    this.renderOnce();
  }

  flip() {
    this.flipped = !this.flipped;
    this.auto = false;
    this.targetY = this.flipped ? Math.PI : 0;
    this.targetX = 0.02;
    this.onFlipChange(this.flipped);
  }

  reset(keepAuto = false) {
    this.flipped = false;
    this.auto = keepAuto && !this.reduced;
    this.targetX = 0.04;
    this.targetY = -0.18;
    this.onFlipChange(false);
  }

  start() {
    if (this.active) return;
    this.active = true;
    this.lastTime = performance.now();
    this.resize();
    this.renderer.setAnimationLoop((now) => this.tick(now));
  }

  pause() {
    this.active = false;
    this.renderer.setAnimationLoop(null);
  }

  resize() {
    const w = this.container.clientWidth || 300;
    const h = this.container.clientHeight || 400;
    this.camera.aspect = w / h;
    // 自适应保证竖屏/窄屏下整张 5:7 卡片完整留白不裁切
    const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const fitH = (CARD_H * 1.15) / (2 * Math.tan(fovRad / 2));
    const fitW = (CARD_W * 1.18) / (2 * Math.tan(fovRad / 2) * this.camera.aspect);
    this.camera.position.z = Math.max(fitH, fitW, 12.6);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  bindEvents() {
    const el = this.renderer.domElement;
    el.style.touchAction = 'none';

    el.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      this.dragging = true;
      this.auto = false;
      this.lastPos = { x: e.clientX, y: e.clientY };
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
    });

    el.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastPos.x;
      const dy = e.clientY - this.lastPos.y;
      this.targetY += dx * 0.0115;
      this.targetX = THREE.MathUtils.clamp(this.targetX + dy * 0.0075, -0.45, 0.45);
      this.lastPos = { x: e.clientX, y: e.clientY };

      // 实时检测正反面状态
      const norm = ((this.targetY % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const nowBack = norm > Math.PI * 0.5 && norm < Math.PI * 1.5;
      if (nowBack !== this.flipped) {
        this.flipped = nowBack;
        this.onFlipChange(this.flipped);
      }
    });

    const endDrag = () => {
      if (!this.dragging) return;
      this.dragging = false;
      // 轻柔归位到正面或背面微倾角，方便观赏又不僵硬
      const turns = Math.round(this.targetY / Math.PI);
      const nearestBase = turns * Math.PI;
      this.flipped = Math.abs(turns) % 2 === 1;
      this.onFlipChange(this.flipped);
      const offset = THREE.MathUtils.clamp(this.targetY - nearestBase, -0.52, 0.52);
      this.targetY = nearestBase + offset * 0.72;
    };

    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
    el.addEventListener('lostpointercapture', endDrag);

    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(this.container);
  }

  renderOnce() {
    this.root.rotation.set(this.rotX, this.rotY, 0);
    this.root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(this.root.matrixWorld).invert();
    this.uniforms.uView.value.copy(this.camera.position).applyMatrix4(inv).normalize();
    this.renderer.render(this.scene, this.camera);
  }

  tick(now) {
    if (!this.active) return;
    const dt = Math.min((now - this.lastTime) / 1000, 0.08) || 0.016;
    this.lastTime = now;
    if (!document.hidden) this.elapsed += dt;

    if (this.auto && !this.dragging) {
      this.targetY = Math.sin(this.elapsed * 0.72) * 0.34;
      this.targetX = Math.sin(this.elapsed * 0.95) * 0.095 + 0.03;
    }

    const ease = this.reduced ? 1 : 1 - Math.exp(-dt * 8.5);
    this.rotX += (this.targetX - this.rotX) * ease;
    this.rotY += (this.targetY - this.rotY) * ease;
    this.uniforms.uTime.value = this.reduced ? 0 : this.elapsed;

    this.renderOnce();
  }
}
