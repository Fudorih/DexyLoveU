(() => {
  "use strict";

  const canvas = document.getElementById("heartCanvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const intro = document.getElementById("intro");
  const experience = document.getElementById("experience");
  const openButton = document.getElementById("openButton");
  const centerMessage = document.getElementById("centerMessage");
  const replayButton = document.getElementById("replayButton");

  // ── Фразы для сердца ──
  const PHRASES = [
    "Я люблю тебя, Dexy", "I love you, Dexy", "Je t'aime, Dexy", "Te amo, Dexy",
    "Ich liebe dich, Dexy", "Ti amo, Dexy", "Ik hou van je, Dexy", "Eu te amo, Dexy",
    "Kocham cię, Dexy", "Miluji tě, Dexy", "Σ' αγαπώ, Dexy", "Seni seviyorum, Dexy",
    "أحبك، Dexy", "我爱你，Dexy", "愛してる, Dexy", "사랑해, Dexy",
    "Я тебе кохаю, Dexy", "Volim te, Dexy", "Te iubesc, Dexy", "Szeretlek, Dexy",
    "Mám tě ráda, Dexy", "Ljubim te, Dexy", "Aš tave myliu, Dexy", "Es tevi mīlu, Dexy",
    "Ma armastan sind, Dexy", "Rakastan sinua, Dexy", "Jeg elsker deg, Dexy",
    "Jag älskar dig, Dexy", "Ég elska þig, Dexy", "Is breá liom tú, Dexy",
    "Rwy'n dy garu di, Dexy", "Mahal kita, Dexy", "Aku cinta kamu, Dexy",
    "Saya sayang awak, Dexy", "Anh yêu em, Dexy", "Em yêu anh, Dexy",
    "Nakupenda, Dexy", "Ngiyakuthanda, Dexy", "Ndinokuda, Dexy",
    "Bha mi gad dhut, Dexy", "Mi amas vin, Dexy", "Maite zaitut, Dexy",
    "T'estimo, Dexy", "Tha gaol agam ort, Dexy", "Për ty, Dexy", "Të dua, Dexy",
    "Volevi te, Dexy", "Obicham te, Dexy", "Te iubesc, Dexy", "Ljubim te, Dexy",
  ];

  // ── 100 комплиментов для фона (без эмодзи) ──
  const COMPLIMENTS = [
    "ты самая милая на свете",
"твой смех — лучшее, что я слышал",
"у тебя самые красивые глаза",
"ты светишься изнутри",
"с тобой мир становится добрее",
"твоя улыбка лечит всё",
"ты невероятно нежная",
"в тебе столько тепла",
"ты прекрасна без всяких условий",
"твои глаза как звёзды",
"ты делаешь обычный день волшебным",
"с тобой хочется быть лучше",
"твой голос — мой любимый звук",
"ты самая искренняя",
"твоя доброта бесконечна",
"ты как солнце в пасмурный день",
"в твоих глазах хочется тонуть",
"ты — моё самое тёплое чувство",
"ты красивая в каждой мелочи",
"ты — моё сердце и мой покой",
"твоя улыбка освещает комнату",
"с тобой даже тишина уютная",
"ты делаешь меня счастливым",
"у тебя самый красивый смех",
"ты очень умная",
"ты очень заботливая",
"ты всегда понимаешь меня",
"с тобой легко быть собой",
"ты моя любимая причина улыбаться",
"ты как тёплый плед в холодный вечер",
"в тебе столько света",
"ты умеешь вдохновлять",
"ты самая настоящая",
"твоя нежность — это чудо",
"ты прекрасна утром и вечером",
"ты моя любимая мысль",
"с тобой хочется прожить всю жизнь",
"ты делаешь мир ярче",
"у тебя доброе сердце",
"ты очень красивая",
"твои глаза светятся счастьем",
"ты самая лучшая",
"ты моя гордость",
"ты как музыка для души",
"с тобой всё становится на место",
"ты умеешь слушать",
"ты очень чуткая",
"твоя улыбка — моя награда",
"ты моё вдохновение",
"ты как рассвет после ночи",
"в тебе есть особая магия",
"ты очень стильная",
"ты очень обаятельная",
"у тебя самый тёплый взгляд",
"ты умеешь любить по-настоящему",
"с тобой не страшно ничего",
"ты моя опора",
"ты моя радость",
"ты как лучик света",
"ты очень притягательная",
"ты умеешь удивлять",
"ты всегда рядом",
"ты моя вселенная",
"ты моя любимая",
"ты самая красивая девушка",
"у тебя самая красивая душа",
"ты как ангел",
"ты очень нежная",
"ты очень заботливая",
"ты моя мечта",
"ты моя судьба",
"ты моё счастье",
"ты моё всё",
"ты моя половинка",
"ты моя любимая улыбка",
"ты моё утро",
"ты мой вечер",
"ты моя ночь",
"ты моя жизнь",
"ты моя любовь",
"ты моя нежность",
"ты моя забота",
"ты моя сила",
"ты моя слабость",
"ты моя муза",
"ты моя радость",
"ты моя гордость",
"ты моё чудо",
"ты моя сказка",
"ты моя песня",
"ты моя мелодия",
"ты моя гармония",
"ты мой мир",
"ты мой космос",
"ты моё солнце",
"ты мои звёзды",
"ты моя луна",
"ты мой рассвет",
"ты мой закат",
"ты моя весна",
"ты моё лето",
"ты моя осень",
"ты моя зима",
"ты самая добрая на свете",
"ты никогда не проходишь мимо беды",
"у тебя золотое сердце",
"ты умеешь прощать",
"ты очень терпеливая",
"ты всегда находишь нужные слова",
"ты поддержь меня в трудный час",
"ты невероятно мудрая",
"ты умеешь радоваться мелочам",
"ты очень честная",
"ты всегда говоришь правду",
"ты умеешь признавать ошибки",
"ты очень скромная",
"ты никогда не хвастаешься",
"ты умеешь быть благодарной",
"ты очень верная",
"ты умеешь хранить секреты",
"ты очень надёжная",
"ты всегда держишь слово",
"ты умеешь дружить",
"ты очень преданная",
"ты умеешь сочувствовать",
"ты никогда не осуждаешь",
"ты очень тактичная",
"ты умеешь молчать, когда нужно",
"ты умеешь говорить, когда нужно",
"ты очень дипломатичная",
"ты умеешь сглаживать конфликты",
"ты очень спокойная",
"ты умеешь не терять голову",
"ты очень рассудительная",
"ты видишь хорошее в людях",
"ты никогда не злословишь",
"ты очень воспитанная",
"ты вежлива со всеми",
"ты очень внимательная",
"ты замечаешь то, что другие пропускают",
"ты умеешь заботиться о близких",
"ты чуткая к чужим чувствам",
"ты умеешь создать уют",
"ты очень гостеприимная",
"ты умеешь вкусно готовить",
"ты умеешь создать тепло",
"ты очень трудолюбивая",
"ты доводишь дело до конца",
"ты очень ответственная",
"ты умеешь планировать",
"ты очень организованная",
"ты умеешь расставлять приоритеты",
"ты очень целеустремлённая",
"ты умеешь мечтать",
"ты умеешь верить в лучшее",
"ты очень оптимистичная",
"ты заражаешь своим позитивом",
"ты очень жизнерадостная",
"ты умеешь смеяться над собой",
"ты очень лёгкая на подъём",
"ты умеешь быть спонтанной",
"ты очень смелая",
"ты умеешь рисковать",
"ты очень решительная",
"ты умеешь брать ответственность",
"ты очень самостоятельная",
"ты умеешь постоять за себя",
"ты очень сильная духом",
"ты умеешь не сдаваться",
"ты очень стойкая",
"ты умеешь переживать трудности",
"ты очень мудрая не по годам",
"ты умеешь делать выводы",
"ты очень наблюдательная",
"ты умеешь анализировать",
"ты очень умная",
"ты умеешь быстро учиться",
"ты очень любознательная",
"ты умеешь задавать вопросы",
"ты очень эрудированная",
"ты поддержишь любую беседу",
"ты очень интересная собеседница",
"ты умеешь слушать так, что хочется говорить",
"ты очень внимательная к деталям",
"ты умеешь запоминать мелочи",
"ты очень заботливая",
"ты умеешь предугадывать желания",
"ты очень предусмотрительная",
"ты умеешь создать комфорт",
"ты очень уютная",
"ты умеешь быть домом для других",
"ты очень тёплая",
"ты обнимаешь так, что всё проходит",
"ты очень ласковая",
"ты умеешь вселять надежду",
"ты очень вдохновляющая",
"ты умеешь мотивировать",
"ты очень творческая",
"ты видишь красоту в обычном",
"твоя улыбка — отдельный вид искусства",
"когда ты смеёшься, сердце тает",
"твой смех — моя любимая мелодия",
"ты улыбаешься глазами",
"твоя улыбка ярче солнца",
"с твоим смехом мир цветной",
"твой голос успокаивает меня",
"твой шёпот — моя любимая музыка",
"твой голос — как колыбельная",
"твоя улыбка — мой личный рассвет",
"твой смех — доказательство счастья",
"твой голос — как тёплый чай",
"твоя улыбка — моя любимая картина",
"твой голос — как весенний ручей",
"твоя улыбка — мой источник энергии",
"твой смех — как фейерверк",
"твоя улыбка — как солнечный зайчик",
"твой голос — как мягкий плюш",
"твоя улыбка — как первый снег",
"твой голос — как любимая песня",
"твой смех — как искорка",
"твой голос — как объятие",
"твоя улыбка — как подарок",
"твой голос — как любимый фильм",
"твоя улыбка — как открытка",
"твой голос — как шёпот ветра",
"твоя улыбка — как бабочка",
"твой голос — как тёплый дождь",
"твоя улыбка — как первый луч",
"твой голос — как любимая книга",
"твоя улыбка — как фейерверк",
"твой голос — как тихая гавань",
"твоя улыбка — как утренний кофе",
"твой голос — как любимый плейлист",
"твоя улыбка — как тёплый вечер",
"твой голос — как мягкий свет",
"твоя улыбка — как возвращение домой",
"твой голос — как дом",
"твоя улыбка — как обещание",
"твой голос — как прикосновение",
"твоя улыбка — как награда",
"твой голос — как мелодия сердца",
"твоя улыбка — причина вставать утром",
"твой голос — любимый звук на свете",
"твоя улыбка — лучшее, что случилось",
"твой голос — лучшее, что я слышал",
"твоя улыбка — лучшее, что я видел",
"твой голос — лучшее, что я знаю",
"твоя улыбка — лучшее, что я помню",
  ];

  const COLORS = [
    { r: 255, g: 45, b: 122 }, { r: 255, g: 92, b: 157 }, { r: 255, g: 133, b: 179 },
    { r: 255, g: 30, b: 86 }, { r: 255, g: 107, b: 157 }, { r: 233, g: 30, b: 99 },
    { r: 255, g: 77, b: 141 }, { r: 255, g: 163, b: 196 },
  ];

  const FONT_STACK = "Arial, 'Noto Sans', 'Noto Sans SC', 'Noto Sans JP', 'Noto Sans KR', 'Noto Sans Devanagari', 'Noto Sans Thai', system-ui, sans-serif";

  /* ── Математическое сердце ── */
  function heartPoint(t) {
    const s = Math.sin(t);
    const x = 16 * s * s * s;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return { x, y };
  }

  function buildHeartPolygon(scale, cx, cy, samples = 720) {
    const pts = new Array(samples);
    const yOffset = 2.45;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < samples; i++) {
      const t = (i / samples) * Math.PI * 2;
      const p = heartPoint(t);
      const sx = cx + p.x * scale;
      const sy = cy + (p.y - yOffset) * scale;
      pts[i] = { x: sx, y: sy };
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
    }
    return { pts, minX, maxX, minY, maxY };
  }

  function getHorizontalSpans(polyPts, y) {
    const xs = [];
    const n = polyPts.length;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const yi = polyPts[i].y;
      const yj = polyPts[j].y;
      if ((yi > y) !== (yj > y)) {
        const x = polyPts[j].x + ((y - yj) / (yi - yj)) * (polyPts[i].x - polyPts[j].x);
        xs.push(x);
      }
    }
    xs.sort((a, b) => a - b);
    const spans = [];
    for (let i = 0; i + 1 < xs.length; i += 2) spans.push([xs[i], xs[i + 1]]);
    return spans;
  }

  function intersectSpans(spansA, spansB) {
    const out = [];
    for (let i = 0; i < spansA.length; i++) {
      for (let j = 0; j < spansB.length; j++) {
        const left = Math.max(spansA[i][0], spansB[j][0]);
        const right = Math.min(spansA[i][1], spansB[j][1]);
        if (right - left > 8) out.push([left, right]);
      }
    }
    return out;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) * 0.5;

  /* ── Состояние ── */
  const app = {
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    isMobile: window.innerWidth < 768,
    cx: 0, cy: 0,
    heartScale: 16,
    poly: null,
    heartBounds: null,
    words: [],
    measureCanvas: document.createElement("canvas"),
    measureCtx: null,
    started: false,
    startTime: 0,
    particles: [],
    miniHearts: [],
    sparks: [],
    bgTexts: [],
    emberSprite: null,
    heartSprite: null,
    beat: 0,
  };
  app.measureCtx = app.measureCanvas.getContext("2d");

  /* ── Спрайты ── */
  function createSprites() {
    const ec = document.createElement("canvas");
    ec.width = 24; ec.height = 24;
    const ectx = ec.getContext("2d");
    const eg = ectx.createRadialGradient(12, 12, 0.5, 12, 12, 12);
    eg.addColorStop(0, "rgba(255,250,245,1)");
    eg.addColorStop(0.28, "rgba(255,155,175,0.85)");
    eg.addColorStop(0.62, "rgba(230,42,90,0.28)");
    eg.addColorStop(1, "rgba(230,28,78,0)");
    ectx.fillStyle = eg;
    ectx.fillRect(0, 0, 24, 24);
    app.emberSprite = ec;

    const hc = document.createElement("canvas");
    hc.width = 32; hc.height = 32;
    const hctx = hc.getContext("2d");
    hctx.translate(16, 17);
    hctx.beginPath();
    const s = 9;
    hctx.moveTo(0, s * 0.35);
    hctx.bezierCurveTo(-s * 0.15, -s * 0.1, -s, -s * 0.1, -s, s * 0.05);
    hctx.bezierCurveTo(-s, s * 0.45, -s * 0.35, s * 0.7, 0, s);
    hctx.bezierCurveTo(s * 0.35, s * 0.7, s, s * 0.45, s, s * 0.05);
    hctx.bezierCurveTo(s, -s * 0.1, s * 0.15, -s * 0.1, 0, s * 0.35);
    hctx.closePath();
    const hg = hctx.createRadialGradient(0, 0, 1, 0, 0, s);
    hg.addColorStop(0, "rgba(255,180,205,0.95)");
    hg.addColorStop(0.6, "rgba(255,60,120,0.85)");
    hg.addColorStop(1, "rgba(190,18,60,0.0)");
    hctx.fillStyle = hg;
    hctx.shadowColor = "rgba(255,60,120,0.8)";
    hctx.shadowBlur = 8;
    hctx.fill();
    app.heartSprite = hc;
  }

  /* ── Спрайты слов ── */
  function createWordSprites(text, fontSize, fontWeight, color, isFeatured = false) {
    const dpr = app.dpr;
    const pad = Math.ceil(fontSize * (isFeatured ? 1.1 : 0.75));
    app.measureCtx.font = `${fontWeight} ${fontSize}px ${FONT_STACK}`;
    const metrics = app.measureCtx.measureText(text);
    const textW = Math.ceil(metrics.width);
    const textH = Math.ceil(fontSize * 1.48);
    const cw = textW + pad * 2;
    const ch = textH + pad * 2;

    const base = document.createElement("canvas");
    base.width = Math.max(1, Math.ceil(cw * dpr));
    base.height = Math.max(1, Math.ceil(ch * dpr));
    const bctx = base.getContext("2d");
    bctx.scale(dpr, dpr);
    bctx.font = `${fontWeight} ${fontSize}px ${FONT_STACK}`;
    bctx.textAlign = "center";
    bctx.textBaseline = "middle";

    bctx.shadowColor = `rgba(${color.r},${color.g},${color.b},0.65)`;
    bctx.shadowBlur = Math.max(4, fontSize * 0.42);
    bctx.fillStyle = `rgb(${color.r},${color.g},${color.b})`;
    bctx.fillText(text, cw * 0.5, ch * 0.5);
    bctx.shadowBlur = 0;
    bctx.fillText(text, cw * 0.5, ch * 0.5);

    const bright = document.createElement("canvas");
    bright.width = base.width;
    bright.height = base.height;
    const hctx = bright.getContext("2d");
    hctx.scale(dpr, dpr);
    hctx.font = `${fontWeight} ${fontSize}px ${FONT_STACK}`;
    hctx.textAlign = "center";
    hctx.textBaseline = "middle";
    hctx.shadowColor = "rgba(255,224,236,0.95)";
    hctx.shadowBlur = Math.max(7, fontSize * 0.72);
    hctx.fillStyle = "#ffffff";
    hctx.fillText(text, cw * 0.5, ch * 0.5);
    hctx.shadowBlur = 0;
    hctx.fillText(text, cw * 0.5, ch * 0.5);

    return { base, bright, drawW: cw, drawH: ch, textW };
  }

  function pickColor(layer) {
    const pal = layer === 2 ? [COLORS[0], COLORS[1], COLORS[2]]
              : layer === 1 ? [COLORS[3], COLORS[4], COLORS[5]]
              : [COLORS[6], COLORS[7], COLORS[0]];
    return pal[(Math.random() * pal.length) | 0];
  }

  /* ── Фоновые комплименты ── */
  function buildBackgroundTexts() {
    app.bgTexts = [];
    // Больше объектов, чтобы 100 комплиментов успевали повторяться
    const count = app.isMobile ? 26 : 40;
    const baseFont = app.isMobile ? 10.5 : 14;

    for (let i = 0; i < count; i++) {
      const text = COMPLIMENTS[i % COMPLIMENTS.length];
      app.measureCtx.font = `500 ${baseFont}px ${FONT_STACK}`;
      const w = app.measureCtx.measureText(text).width;

      app.bgTexts.push({
        text,
        fontSize: baseFont + Math.random() * (app.isMobile ? 2 : 4),
        x: Math.random() * app.width,
        y: Math.random() * app.height,
        vx: (Math.random() - 0.5) * 7,
        vy: -(3 + Math.random() * 7),
        phase: Math.random() * Math.PI * 2,
        freq: 0.3 + Math.random() * 0.5,
        baseAlpha: 0.045 + Math.random() * 0.085,
        wobble: 12 + Math.random() * 24,
        width: w,
        compIndex: i % COMPLIMENTS.length,
      });
    }
  }

  function updateAndDrawBackgroundTexts(dt, elapsedSec, intensity = 1) {
    if (intensity <= 0.01) return;
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (const t of app.bgTexts) {
      t.x += (t.vx + Math.sin(elapsedSec * t.freq + t.phase) * t.wobble) * dt;
      t.y += t.vy * dt;

      if (t.y < -40) {
        t.y = app.height + 40;
        t.x = Math.random() * app.width;
        // При переходе наверх выбираем следующий комплимент по кругу
        t.compIndex = (t.compIndex + app.bgTexts.length) % COMPLIMENTS.length;
        t.text = COMPLIMENTS[t.compIndex];
        app.measureCtx.font = `500 ${t.fontSize}px ${FONT_STACK}`;
        t.width = app.measureCtx.measureText(t.text).width;
      }
      if (t.x < -t.width) t.x = app.width + t.width * 0.5;
      if (t.x > app.width + t.width) t.x = -t.width * 0.5;

      const tw = 0.55 + 0.45 * Math.sin(elapsedSec * t.freq * 1.3 + t.phase);
      const alpha = t.baseAlpha * tw * intensity;
      if (alpha < 0.01) continue;

      ctx.font = `500 ${t.fontSize}px ${FONT_STACK}`;
      ctx.fillStyle = `rgba(255, 150, 190, ${alpha.toFixed(3)})`;
      ctx.shadowColor = "rgba(255, 45, 122, 0.35)";
      ctx.shadowBlur = 6;
      ctx.fillText(t.text, t.x, t.y);
    }
    ctx.restore();
  }

  /* ── Раскладка сердца ── */
  function buildHeartLayout() {
    const W = app.width;
    const H = app.height;
    app.cx = W * 0.5;
    app.cy = H * 0.47;

    const maxHeartW = W * (app.isMobile ? 0.92 : 0.80);
    const maxHeartH = H * (app.isMobile ? 0.72 : 0.78);
    const scale = Math.min(maxHeartW / 32, maxHeartH / 29.5);
    app.heartScale = scale;

    const poly = buildHeartPolygon(scale, app.cx, app.cy, 720);
    app.poly = poly;
    const heartW = poly.maxX - poly.minX;
    const heartH = poly.maxY - poly.minY;

    const baseFont = clamp(scale * 0.72, 7.5, 17);
    const rowStep = baseFont * 1.42;
    const wordGap = clamp(baseFont * 0.72, 5, 13);

    app.measureCtx.font = `500 ${baseFont}px ${FONT_STACK}`;
    const phrasePool = PHRASES.map((text, idx) => ({
      text, idx,
      baseW: app.measureCtx.measureText(text).width,
    }));

    let deck = shuffle(phrasePool);
    let deckPos = 0;

    function takeFitting(maxW, lastIdx) {
      for (let attempt = 0; attempt < deck.length; attempt++) {
        const idx = (deckPos + attempt) % deck.length;
        const c = deck[idx];
        if (c.idx !== lastIdx && c.baseW <= maxW) {
          deckPos = (idx + 1) % deck.length;
          return c;
        }
      }
      let best = null;
      for (let i = 0; i < phrasePool.length; i++) {
        const c = phrasePool[i];
        if (c.baseW <= maxW && c.idx !== lastIdx) {
          if (!best || c.baseW > best.baseW) best = c;
        }
      }
      return best;
    }

    function packSpan(spanL, spanR, y, alignMode) {
      const spanW = spanR - spanL;
      if (spanW < baseFont * 2) return [];
      const spanWords = [];
      let usedW = 0;
      let lastIdx = -1;

      while (true) {
        const gapBefore = spanWords.length > 0 ? wordGap : 0;
        const remaining = spanW - usedW - gapBefore;
        if (remaining < baseFont * 1.85) break;

        const layer = Math.random() < 0.3 ? 0 : Math.random() < 0.75 ? 1 : 2;
        const sizeMul = layer === 2 ? lerp(1.02, 1.12, Math.random())
                      : layer === 1 ? lerp(0.94, 1.02, Math.random())
                      : lerp(0.84, 0.94, Math.random());

        const picked = takeFitting(remaining / sizeMul, lastIdx);
        if (!picked) break;

        const fontSize = Math.round(baseFont * sizeMul * 10) / 10;
        const fontWeight = layer === 2 ? 600 : layer === 1 ? 500 : 400;
        app.measureCtx.font = `${fontWeight} ${fontSize}px ${FONT_STACK}`;
        let realW = app.measureCtx.measureText(picked.text).width;

        if (realW > remaining) {
          const safeSize = Math.max(6, Math.floor((remaining / realW) * fontSize * 10) / 10);
          app.measureCtx.font = `${fontWeight} ${safeSize}px ${FONT_STACK}`;
          realW = app.measureCtx.measureText(picked.text).width;
          spanWords.push({ text: picked.text, fontSize: safeSize, fontWeight, layer, width: realW });
          usedW += gapBefore + realW;
        } else {
          spanWords.push({ text: picked.text, fontSize, fontWeight, layer, width: realW });
          usedW += gapBefore + realW;
        }
        lastIdx = picked.idx;
      }

      if (spanWords.length === 0) return [];

      const totalTextW = spanWords.reduce((a, b) => a + b.width, 0);
      const extra = spanW - totalTextW;
      const maxGap = wordGap * 2.1;
      let gap = wordGap;
      let curX;

      if (spanWords.length === 1) {
        if (alignMode === "left-edge") curX = spanL;
        else if (alignMode === "right-edge") curX = spanR - totalTextW;
        else curX = (spanL + spanR) * 0.5 - totalTextW * 0.5;
      } else {
        const distributed = extra / (spanWords.length - 1);
        if (distributed <= maxGap) {
          gap = distributed;
          curX = spanL;
        } else {
          gap = maxGap;
          const rowTotal = totalTextW + gap * (spanWords.length - 1);
          if (alignMode === "left-edge") curX = spanL;
          else if (alignMode === "right-edge") curX = spanR - rowTotal;
          else curX = (spanL + spanR) * 0.5 - rowTotal * 0.5;
        }
      }

      const out = [];
      for (let i = 0; i < spanWords.length; i++) {
        const sw = spanWords[i];
        out.push({
          ...sw,
          x: curX + sw.width * 0.5,
          y: y + (Math.random() - 0.5) * 1.2,
          isEdge: (alignMode === "both" && (i === 0 || i === spanWords.length - 1)),
        });
        curX += sw.width + gap;
      }
      return out;
    }

    const rowYs = [];
    const startY = poly.minY + rowStep * 0.62;
    const endY = poly.maxY - rowStep * 0.36;
    for (let y = startY; y <= endY; y += rowStep) rowYs.push(y);

    const rows = [];
    for (let r = 0; r < rowYs.length; r++) {
      const y = rowYs[r];
      const sCenter = getHorizontalSpans(poly.pts, y);
      const sTop = getHorizontalSpans(poly.pts, y - baseFont * 0.34);
      const sBot = getHorizontalSpans(poly.pts, y + baseFont * 0.34);

      let spans = intersectSpans(sTop, sBot);
      if (spans.length === 0) spans = sCenter;

      const rowItems = [];
      for (let s = 0; s < spans.length; s++) {
        const spanL = spans[s][0] + 4;
        const spanR = spans[s][1] - 4;
        if (spanR - spanL < baseFont * 2.1) continue;
        rowItems.push(...packSpan(spanL, spanR, y, "both"));
      }
      if (rowItems.length > 0) rows.push(rowItems);
    }

    const words = [];
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      const isExtreme = r <= 1 || r >= rows.length - 2;
      for (let i = 0; i < row.length; i++) {
        const item = row[i];
        const color = pickColor(item.layer);
        const sprites = createWordSprites(item.text, item.fontSize, item.fontWeight, color, false);
        const yNorm = clamp((item.y - poly.minY) / Math.max(1, heartH), 0, 1);
        const delayNorm = clamp(0.08 + yNorm * 0.72 + Math.random() * 0.06, 0.05, 0.92);

        words.push({
          text: item.text,
          x: item.x,
          y: item.y,
          width: item.width,
          fontSize: item.fontSize,
          layer: item.layer,
          color,
          sprites,
          delayNorm,
          revealDuration: 0.85 + Math.random() * 0.3,
          isContour: item.isEdge || isExtreme,
          sparked: false,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.7 + Math.random() * 1.3,
          twinkleAmp: 0.08 + Math.random() * 0.12,
          nx: (item.x - poly.minX) / Math.max(1, heartW),
          ny: yNorm,
        });
      }
    }

    words.sort((a, b) => a.layer - b.layer);
    app.words = words;

    const pad = Math.ceil(baseFont * 2.3);
    app.heartBounds = {
      x: Math.max(0, Math.floor(poly.minX - pad)),
      y: Math.max(0, Math.floor(poly.minY - pad)),
      w: Math.min(W, Math.ceil(poly.maxX + pad)) - Math.max(0, Math.floor(poly.minX - pad)),
      h: Math.min(H, Math.ceil(poly.maxY + pad)) - Math.max(0, Math.floor(poly.minY - pad)),
    };
  }

  /* ── Ресайз ── */
  function resize() {
    app.width = window.innerWidth;
    app.height = window.innerHeight;
    app.isMobile = app.width < 768;
    app.dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(app.width * app.dpr);
    canvas.height = Math.floor(app.height * app.dpr);
    canvas.style.width = app.width + "px";
    canvas.style.height = app.height + "px";
    ctx.setTransform(app.dpr, 0, 0, app.dpr, 0, 0);

    buildHeartLayout();
    buildParticles();
    buildBackgroundTexts();
  }

  /* ── Частицы ── */
  function buildParticles() {
    const count = app.isMobile ? 36 : 64;
    app.particles = [];
    for (let i = 0; i < count; i++) {
      app.particles.push({
        x: Math.random() * app.width,
        y: Math.random() * app.height,
        r: 0.7 + Math.random() * 1.9,
        vy: -(6 + Math.random() * 16),
        vx: (Math.random() - 0.5) * 8,
        phase: Math.random() * Math.PI * 2,
        freq: 0.6 + Math.random() * 1.4,
        alpha: 0.12 + Math.random() * 0.32,
        warm: Math.random() < 0.6,
      });
    }
  }

  function drawParticles(elapsedSec) {
    for (const p of app.particles) {
      p.x += (p.vx + Math.sin(elapsedSec * p.freq + p.phase) * 7) * 0.016;
      p.y += p.vy * 0.016;
      if (p.y < -12) { p.y = app.height + 12; p.x = Math.random() * app.width; }
      if (p.x < -12) p.x = app.width + 12;
      if (p.x > app.width + 12) p.x = -12;

      const tw = 0.65 + 0.35 * Math.sin(elapsedSec * p.freq * 1.4 + p.phase);
      const a = p.alpha * tw;
      if (a < 0.01) continue;
      ctx.fillStyle = p.warm
        ? `rgba(255,130,160,${a.toFixed(3)})`
        : `rgba(255,224,234,${(a * 0.75).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* ── Мини-сердечки ── */
  function spawnMiniHeart(x, y, scale = 1) {
    if (app.miniHearts.length > 90) return;
    app.miniHearts.push({
      x, y,
      vx: (Math.random() - 0.5) * 28,
      vy: -(20 + Math.random() * 38),
      size: (8 + Math.random() * 14) * scale,
      life: 0,
      maxLife: 1.6 + Math.random() * 1.6,
      rot: (Math.random() - 0.5) * 1.2,
      wobble: Math.random() * Math.PI * 2,
    });
  }

  function updateAndDrawMiniHearts(dt, elapsedSec) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = app.miniHearts.length - 1; i >= 0; i--) {
      const h = app.miniHearts[i];
      h.life += dt;
      if (h.life >= h.maxLife) { app.miniHearts.splice(i, 1); continue; }
      const t = h.life / h.maxLife;
      h.vx *= 0.985;
      h.vy = h.vy * 0.985 - 8 * dt;
      h.x += (h.vx + Math.sin(elapsedSec * 2 + h.wobble) * 10) * dt;
      h.y += h.vy * dt;

      const alpha = Math.sin(t * Math.PI) * 0.85;
      const sz = h.size * (1 - t * 0.3);
      if (!app.heartSprite) continue;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(h.x, h.y);
      ctx.rotate(h.rot + Math.sin(elapsedSec * 2 + h.wobble) * 0.15);
      ctx.drawImage(app.heartSprite, -sz * 0.5, -sz * 0.5, sz, sz);
      ctx.restore();
    }
    ctx.restore();
  }

  /* ── Искры ── */
  function spawnSparks(x, y, count) {
    if (app.sparks.length > 220) return;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 18 + Math.random() * 64;
      app.sparks.push({
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 10,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.7,
        size: 4 + Math.random() * 6,
      });
    }
  }

  function updateAndDrawSparks(dt) {
    if (app.sparks.length === 0 || !app.emberSprite) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = app.sparks.length - 1; i >= 0; i--) {
      const s = app.sparks[i];
      s.life += dt;
      if (s.life >= s.maxLife) { app.sparks.splice(i, 1); continue; }
      const t = s.life / s.maxLife;
      s.vx *= 0.985;
      s.vy = s.vy * 0.985 - 6 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      const alpha = Math.sin(t * Math.PI) * 0.9;
      const sz = s.size * (1 - t * 0.35);
      ctx.globalAlpha = alpha;
      ctx.drawImage(app.emberSprite, s.x - sz * 0.5, s.y - sz * 0.5, sz, sz);
    }
    ctx.restore();
  }

  /* ── Фон ── */
  function renderBackground(beat) {
    const W = app.width, H = app.height;
    const maxR = Math.hypot(W, H) * 0.65;
    const boost = beat * 10;
    const grad = ctx.createRadialGradient(app.cx, app.cy, 0, app.cx, app.cy, maxR);
    grad.addColorStop(0, `rgb(${21 + boost * 1.2 | 0}, ${4 + boost * 0.2 | 0}, ${11 + boost * 0.45 | 0})`);
    grad.addColorStop(0.46, "#070104");
    grad.addColorStop(1, "#010001");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  /* ── Контур сердца ── */
  function drawHeartOutline(poly, beat, alphaMul = 1) {
    if (!poly) return;
    ctx.save();
    ctx.beginPath();
    const pts = poly.pts;
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx.moveTo(pts[i].x, pts[i].y);
      else ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(255, 60, 120, ${(0.20 + beat * 0.16) * alphaMul})`;
    ctx.lineWidth = 1.4;
    ctx.shadowColor = "rgba(255, 45, 122, 0.9)";
    ctx.shadowBlur = 16 + beat * 10;
    ctx.stroke();
    ctx.restore();
  }

  /* ── Пульс ── */
  function getHeartbeat(timeMs) {
    const period = 1320;
    const p = (timeMs % period) / period;
    const d1 = (p - 0.12) / 0.062;
    const lub = Math.exp(-d1 * d1);
    const d2 = (p - 0.29) / 0.048;
    const dub = 0.68 * Math.exp(-d2 * d2);
    return clamp(lub + dub, 0, 1.15);
  }

  /* ── Главный рендер ── */
  function render(now) {
    const elapsedMs = now - app.startTime;
    const elapsedSec = elapsedMs / 1000;
    const dt = 0.016;

    const beat = getHeartbeat(elapsedMs);
    app.beat = beat;

    renderBackground(beat);
    updateAndDrawBackgroundTexts(dt, elapsedSec, 1);
    drawParticles(elapsedSec);

    const outlineT = clamp(elapsedSec / 4.5, 0, 1);
    drawHeartOutline(app.poly, beat, easeOutCubic(outlineT));

    const pulseScale = 1 + beat * 0.026;
    const assemblyDur = 6.4;
    const allWordsDone = elapsedSec > assemblyDur + 0.6;

    if (allWordsDone && !centerMessage.classList.contains("visible")) {
      centerMessage.classList.add("visible");
      if (replayButton) replayButton.classList.add("visible");
    }

    let waveActive = false;
    let wavePos = -2;
    if (allWordsDone) {
      const period = 4200;
      const phase = (elapsedMs % period) / period;
      waveActive = phase < 0.5;
      if (waveActive) wavePos = easeInOutSine(phase / 0.5) * 1.45 - 0.22;
    }

    for (let i = 0; i < app.words.length; i++) {
      const w = app.words[i];
      const startSec = w.delayNorm * assemblyDur;
      const local = (elapsedSec - startSec) / w.revealDuration;
      if (local <= 0) continue;

      const t = clamp(local, 0, 1);
      const eased = easeOutExpo(t);

      const dx = w.x - app.cx;
      const dy = w.y - app.cy;
      const scale = lerp(0.82, 1, eased) * pulseScale;
      const x = app.cx + dx * scale;
      const y = app.cy + dy * scale;

      const alpha = clamp(easeOutCubic(t * 1.45), 0, 1);
      const flashPeak = Math.exp(-Math.pow((t - 0.34) / 0.22, 2));

      if (!w.sparked && t > 0.3) {
        w.sparked = true;
        spawnSparks(w.x, w.y, w.isContour ? 2 : 1);
        if (Math.random() < 0.12) spawnMiniHeart(w.x, w.y, 0.8);
      }

      const twinkle = Math.sin(elapsedSec * w.twinkleSpeed + w.twinklePhase) * w.twinkleAmp;

      let shimmer = 0;
      if (waveActive) {
        const coord = w.nx * 0.62 + w.ny * 0.38;
        const dist = Math.abs(coord - wavePos);
        if (dist < 0.22) {
          const s = 1 - dist / 0.22;
          shimmer = s * s * 0.72;
        }
      }

      const beatGlow = beat * (w.layer === 2 ? 0.24 : 0.12);
      const finalAlpha = clamp(alpha + twinkle * alpha, 0.35, 1);
      const totalBright = clamp(shimmer + beatGlow + Math.max(0, twinkle * 1.2), 0, 0.92);

      const dw = w.sprites.drawW * scale;
      const dh = w.sprites.drawH * scale;

      ctx.globalAlpha = finalAlpha;
      ctx.drawImage(w.sprites.base, x - dw * 0.5, y - dh * 0.5, dw, dh);

      if (totalBright > 0.05 || flashPeak > 0.05) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = clamp(totalBright + flashPeak * 0.8, 0, 1) * finalAlpha;
        ctx.drawImage(w.sprites.bright, x - dw * 0.5, y - dh * 0.5, dw, dh);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;

    if (allWordsDone && Math.random() < dt * (app.isMobile ? 3 : 5)) {
      const w = app.words[(Math.random() * app.words.length) | 0];
      if (w) spawnMiniHeart(w.x, w.y, 0.7 + Math.random() * 0.6);
    }
    updateAndDrawMiniHearts(dt, elapsedSec);
    updateAndDrawSparks(dt);

    requestAnimationFrame(render);
  }

  /* ── Старт / рестарт ── */
  function startLove() {
    if (app.started) return;
    app.started = true;

    intro.style.display = "none";
    experience.classList.add("visible");

    resize();
    app.sparks.length = 0;
    app.miniHearts.length = 0;
    app.startTime = performance.now();
    requestAnimationFrame(render);
  }

  function replay() {
    app.sparks.length = 0;
    app.miniHearts.length = 0;
    buildHeartLayout();
    buildBackgroundTexts();
    for (const w of app.words) w.sparked = false;
    centerMessage.classList.remove("visible");
    if (replayButton) replayButton.classList.remove("visible");
    app.startTime = performance.now();
  }

  openButton.addEventListener("click", startLove);
  intro.addEventListener("click", (e) => {
    if (e.target === openButton || openButton.contains(e.target)) return;
    startLove();
  });
  if (replayButton) replayButton.addEventListener("click", replay);

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (app.started) resize();
    }, 120);
  });

  createSprites();
  canvas.width = Math.floor(app.width * app.dpr);
  canvas.height = Math.floor(app.height * app.dpr);
  ctx.setTransform(app.dpr, 0, 0, app.dpr, 0, 0);
})();