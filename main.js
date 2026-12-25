'use strict';

const TEXT = {
  tr: {
    title: "Cinimo: Taş Eşleştirme",
    switch: "English",
    skip: "İçeriğe geç",
    navHow: "Nasıl oynanır",
    navOwn: "Kendi tabağın",
    navPlates: "Tabaklar",
    navFaq: "Sorular",
    h1: "Halkayı çevir, çiniyi al, üçle.",
    lead: "El boyaması çini tabaklarda oynanan, düşündüren bir bulmaca. Süre yok; her hamleyi sen seçersin.",
    cta: "Burada dene",
    status: "Android ve iPhone için hazırlanıyor.",
    f1: "İnternetsiz oynanır",
    f2: "Can ve enerji yok",
    f3: "Coin satılmaz",
    hint: "Bir çiniye dokun ya da halkayı yana kaydır. Üç aynısını topla.",
    blocked: "Önündeki çini yolu kapatıyor. Önce onu al ya da dış halkayı çevir.",
    plate: "Oynanabilir tabak. Sol ve sağ ok tuşları seçili çininin halkasını çevirir.",
    brush: "Fırçadaki çiniyi al",
    again: "Yeni tabak",
    win: "Tabak tamam",
    lose: "Raf doldu",
    howTitle: "Kolay öğrenilir, düşündürür",
    s1t: "Halkayı çevir",
    s1: "İçteki çiniye ulaşmak için dış halkada bir boşluğu fırçanın önüne getir.",
    s2t: "Rafta üçle",
    s2: "Aynı çiniden üç tane rafta buluşunca temizlenir. Yer az, sırayı iyi seç.",
    s3t: "Az hamleyle bitir",
    s3: "Tabak boşalınca seviye biter. Ne kadar az hamle, o kadar çok yıldız.",
    rulesTitle: "İlerledikçe yeni kurallar",
    rules: "Her kural kolay bir seviyeyle tanıtılır, sonra öbürleriyle birleşir.",
    r1t: "Kolsuz halka",
    r1: "Kendisi dönmez. Bağlı olduğu halkayı çevirirsin, o da döner.",
    r2t: "Kırık çini",
    r2: "Rafta yer kaplar. Her üçlü bir kırığı siler.",
    r3t: "Buzlu çini",
    r3: "Yanındaki çiniyi alınca buzu erir.",
    r4t: "Üç halka",
    r4: "Dıştan içe, üç kat düşün.",
    r5t: "Mühür",
    r5: "Üç anahtarlı çiniyi topla, mühürlü halka açılsın.",
    r6t: "Fırın sırası",
    r6: "Üçlüleri istenen sırayla tamamla.",
    level: "{n}. seviye",
    ownTitle: "Kendi tabağını yap",
    own: "Deseni ve rengini seç, fırına ver. Seviye kazandıkça pişer; saat beklemezsin. Çıkınca Çini duvarına asılır.",
    o1t: "24 desen, 12 renk",
    o1: "Üç desenle başlarsın, bitirdiğin her bölüm bir desen daha açar.",
    o2t: "İlk tabak hediye",
    o2: "Sonrakileri oynayarak kazandığın coinlerle yaparsın.",
    wallTitle: "24 desenin hepsi",
    wall: "Yakından bakmak için bir tabağa dokun.",
    chapter: "{n}. bölümün deseni",
    prev: "Önceki",
    next: "Sonraki",
    close: "Kapat",
    moreTitle: "Her güne bir tabak",
    d1t: "Günlük tabak",
    d1: "Her gün yeni bir bulmaca. Üst üste geldikçe serin büyür.",
    d2t: "Görevler ve giriş ödülü",
    d2: "Her gün üç küçük hedef ve küçük bir ödül.",
    d3t: "Takıldığında yardım",
    d3: "Geri al, İpucu ve Karıştır. Hakkın bitince coinle ya da istersen reklam izleyerek.",
    d4t: "Gözüne göre",
    d4: "Koyu tema ve renk körlüğüne uygun görünüm. Tek elle, dikey oynanır.",
    faqTitle: "Merak edilenler",
    q1: "Nereden indirebilirim?",
    a1: "Oyun henüz mağazalarda değil. Önce Android, ardından iPhone sürümü yayınlanacak.",
    q2: "İnternet gerekir mi?",
    a2: "Hayır. Bütün seviyeler çevrimdışı oynanır. Reklam izlemek ve satın almak için bağlantı gerekir.",
    q3: "Can ya da enerji sistemi var mı?",
    a3: "Yok. Seviyeyi kaybedersen “Tekrar dene” der, hemen devam edersin.",
    q4: "Reklam ve satın alma nasıl?",
    a4: "Oyun reklam içerir. Ödüllü reklamlar isteğe bağlıdır. Tek seferlik ödemeyle “Reklamları kaldır” seviyeler arasındaki reklamları kaldırır; ödül videoları isteğe bağlı kalır. Coin satılmaz; oynayarak ve ödüllü reklamla kazanılır.",
    q5: "Renkleri ayırt etmekte zorlanıyorum, oynayabilir miyim?",
    a5: "Evet. Ayarlarda renk körlüğüne uygun görünüm var; çinilere küçük şekil işaretleri eklenir.",
    bye: "Bir tabak, bir bulmaca.",
    privacy: "Gizlilik politikası",
    moves: (n) => `Hamle ${n}`,
    shelf: (n) => `Rafta ${n} çini`,
    ring: ['dış halka', 'iç halka'],
    motifs: {"lale": "Lale", "karanfil": "Karanfil", "nar": "Nar", "uzum": "Üzüm"},
    screens: {"turn": "Üç halkalı oyun tahtası", "match": "Rafta iki aynı çini, üçüncüsü fırçada", "win": "Seviye tamamlandı kartı", "rule": "Kolsuz halka tanıtımı", "broken": "Rafta kırık çini", "make": "Tabak yapma sayfası", "out": "Fırından yeni çıkan tabak", "wall": "Çini duvarında asılı tabaklar", "home": "Ana ekran", "daily": "Günlük tabak", "dark": "Koyu temada ana ekran"},
  },
  en: {
    title: "Cinimo: Tile Match Puzzle",
    switch: "Türkçe",
    skip: "Skip to content",
    navHow: "How to play",
    navOwn: "Your own plate",
    navPlates: "Plates",
    navFaq: "Questions",
    h1: "Turn the ring, take the tile, match three.",
    lead: "A thoughtful puzzle played on hand-painted ceramic plates. No timer; every move is yours to choose.",
    cta: "Try it here",
    status: "In the making for Android and iPhone.",
    f1: "Plays offline",
    f2: "No lives, no energy",
    f3: "Coins are never sold",
    hint: "Tap a tile or drag a ring sideways. Collect three alike.",
    blocked: "The tile in front is in the way. Take it first, or turn the outer ring.",
    plate: "Playable plate. Left and right arrow keys turn the ring of the focused tile.",
    brush: "Take the tile at the brush",
    again: "New plate",
    win: "Plate cleared",
    lose: "Shelf full",
    howTitle: "Easy to learn, made to think",
    s1t: "Turn the ring",
    s1: "To reach an inner tile, bring a gap in the outer ring to the brush.",
    s2t: "Match on the shelf",
    s2: "Three alike on the shelf clear away. Space is short, so pick your order well.",
    s3t: "Finish in few moves",
    s3: "Empty the plate to clear the level. The fewer the moves, the more the stars.",
    rulesTitle: "New rules as you go",
    rules: "Each rule arrives with an easy level, then joins the others.",
    r1t: "No handle",
    r1: "This ring does not turn by itself. Turn the ring it is linked to and it follows.",
    r2t: "Broken tile",
    r2: "It takes up shelf space. Every match clears one.",
    r3t: "Frozen tile",
    r3: "Take the tile next to it and the ice melts.",
    r4t: "Three rings",
    r4: "From the outside in, think three layers deep.",
    r5t: "Seal",
    r5: "Collect three key tiles to open the sealed ring.",
    r6t: "Kiln order",
    r6: "Finish your matches in the order asked.",
    level: "Level {n}",
    ownTitle: "Make your own plate",
    own: "Pick a pattern and its colours, then send it to the kiln. It fires as you win levels, never by the clock. When it is done, it hangs on your wall.",
    o1t: "24 patterns, 12 colours",
    o1: "You start with three patterns, and each chapter you finish opens another.",
    o2t: "The first plate is a gift",
    o2: "Make the next ones with coins you earn by playing.",
    wallTitle: "All 24 patterns",
    wall: "Tap a plate to look closer.",
    chapter: "The pattern of chapter {n}",
    prev: "Previous",
    next: "Next",
    close: "Close",
    moreTitle: "A plate for every day",
    d1t: "Daily plate",
    d1: "A new puzzle every day. Come back day after day and your streak grows.",
    d2t: "Missions and login rewards",
    d2: "Three small goals a day, and a small reward.",
    d3t: "Help when stuck",
    d3: "Undo, Hint and Shuffle. When you run out, use coins, or watch an ad if you like.",
    d4t: "Easy on your eyes",
    d4: "A dark theme and a colour-blind friendly look. Portrait, one-handed play.",
    faqTitle: "Questions",
    q1: "Where can I get it?",
    a1: "The game is not in the stores yet. Android comes first, then iPhone.",
    q2: "Do I need internet?",
    a2: "No. Every level plays offline. Only ads and purchases need a connection.",
    q3: "Are there lives or energy?",
    a3: "No. Lose a level, tap “Try again” and carry on at once.",
    q4: "What about ads and purchases?",
    a4: "The game contains ads. Rewarded ads are optional. “Remove ads” is a one-time payment that takes away the ads between levels; reward videos stay optional. Coins are not sold; you earn them by playing and from rewarded ads.",
    q5: "I find colours hard to tell apart. Can I play?",
    a5: "Yes. A colour-blind friendly look in settings adds small shape marks to the tiles.",
    bye: "One plate, one puzzle.",
    privacy: "Privacy policy",
    moves: (n) => `Moves ${n}`,
    shelf: (n) => `${n} tiles on the shelf`,
    ring: ['outer ring', 'inner ring'],
    motifs: {"lale": "Tulip", "karanfil": "Carnation", "nar": "Pomegranate", "uzum": "Grapes"},
    screens: {"turn": "Game board with three rings", "match": "Two alike on the shelf, the third at the brush", "win": "Level complete card", "rule": "The no-handle ring being introduced", "broken": "A broken tile on the shelf", "make": "The plate making page", "out": "A plate fresh from the kiln", "wall": "Plates hanging on the wall", "home": "Home screen", "daily": "Daily plate", "dark": "Home screen in the dark theme"},
  },
};

const $ = (id) => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang = (navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en';

/* ---------- playable plate: the game's own rules, two rings with handles ---------- */
const MOTIFS = ['lale', 'karanfil', 'nar', 'uzum'];
const RINGS = [
  { slots: 10, gaps: [2, 7], turn: 0, el: null },
  { slots: 6, gaps: [1, 4], turn: 0, el: null },
];
const CAPACITY = 5;
let tiles = [], shelf = [], moves = 0, busy = false, over = null, blocked = false, round = 0;

const src = (motif) => `assets/m_${motif}.webp`;
const pause = (ms) => new Promise((done) => setTimeout(done, still ? 0 : ms));

function newPlate() {
  const bag = MOTIFS.flatMap((m) => [m, m, m]);
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  shelf = []; moves = 0; over = null; busy = false; blocked = false; round++; tiles = [];
  $('done').hidden = true;
  $('ring').replaceChildren(...RINGS.map((ring, r) => {
    ring.turn = 0;
    ring.el = document.createElement('div');
    if (r) ring.el.className = 'inner';
    for (let k = 0; k < ring.slots; k++) {
      if (ring.gaps.includes(k)) continue;
      const arm = document.createElement('div');
      arm.className = 'arm';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tile';
      const tile = { motif: bag[tiles.length], ring, r, k, arm, button };
      button.innerHTML = `<img src="${src(tile.motif)}" alt="" draggable="false">`;
      button.addEventListener('click', () => { if (!dragged) bring(tile); });
      button.addEventListener('keydown', (e) => {
        const dir = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
        if (dir) { e.preventDefault(); turn(tile.ring, dir); }
      });
      tiles.push(tile);
      arm.append(button);
      ring.el.append(arm);
    }
    return ring.el;
  }));
  place();
  drawShelf();
  drawText();
}

/* Steps (signed, the shortest way) that bring the tile to the brush. */
function stepsTo(t) {
  const n = t.ring.slots;
  const d = (((n / 2 - t.k - t.ring.turn) % n) + n) % n;
  return d > n / 2 ? d - n : d;
}

const onPlate = (t) => !t.button.disabled;
/* The outermost tile on the brush line, the only one the brush can take. */
const atBrush = () => tiles.find((t) => onPlate(t) && stepsTo(t) === 0);

function place() {
  const next = atBrush();
  tiles.forEach((t) => {
    const a = (t.k + t.ring.turn) * (360 / t.ring.slots);
    t.arm.style.transform = `rotate(${a}deg)`;
    t.button.style.transform = `translate(-50%, -50%) rotate(${-a}deg)`;
    t.button.classList.toggle('at', t === next);
  });
}

function drawText() {
  const t = TEXT[lang];
  tiles.forEach((x) => x.button.setAttribute('aria-label', `${t.motifs[x.motif]}, ${t.ring[x.r]}`));
  $('moves').textContent = t.moves(moves);
  $('say').textContent = blocked ? t.blocked : t.hint;
  $('plate').setAttribute('aria-label', t.plate);
  $('brush').setAttribute('aria-label', t.brush);
}

function drawShelf(popping = null) {
  $('shelf').replaceChildren(...Array.from({ length: CAPACITY }, (_, i) => {
    const slot = document.createElement('div');
    const motif = shelf[i];
    slot.className = 'slot' + (motif ? ' full' : '') + (motif && motif === popping ? ' pop' : '');
    if (motif) slot.innerHTML = `<img src="${src(motif)}" alt="${TEXT[lang].motifs[motif]}">`;
    return slot;
  }));
  $('shelf').setAttribute('aria-label', TEXT[lang].shelf(shelf.length));
}

function finish(result) {
  over = result;
  $('doneText').textContent = TEXT[lang][result];
  $('done').hidden = false;
}

function turn(ring, steps) {
  if (busy || over || !steps) return;
  ring.turn += steps;
  moves += Math.abs(steps);
  blocked = false;
  place();
  drawText();
}

/* The tile leaves the brush and lands on its shelf slot. */
async function fly(tile, slotIndex) {
  const from = tile.button.getBoundingClientRect();
  const to = $('shelf').children[slotIndex].getBoundingClientRect();
  const flyer = document.createElement('img');
  flyer.className = 'flyer';
  flyer.src = src(tile.motif);
  flyer.alt = '';
  Object.assign(flyer.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
  document.body.append(flyer);
  const dx = to.left - from.left, dy = to.top - from.top;
  await flyer.animate([
    { transform: 'translate(0, 0) scale(1)' },
    { transform: `translate(${dx / 2}px, ${dy / 2 - 30}px) scale(1.18)`, offset: .45 },
    { transform: `translate(${dx}px, ${dy}px) scale(${to.width / from.width})` },
  ], { duration: still ? 1 : 340, easing: 'cubic-bezier(.4, 0, .2, 1)' }).finished.catch(() => {});
  flyer.remove();
}

/* Turns the tile's own ring to the brush, then takes it: the game's tap. */
async function bring(tile) {
  if (busy || over || !onPlate(tile)) return;
  const front = tile.r && tiles.find((t) => !t.r && onPlate(t) && stepsTo(t) === 0);
  if (front) {
    blocked = true;
    drawText();
    if (!still) front.button.animate([{ translate: '0' }, { translate: '-6px' }, { translate: '6px' }, { translate: '0' }], 260);
    return;
  }
  const mine = round, steps = stepsTo(tile), focused = document.activeElement === tile.button;
  turn(tile.ring, steps);
  blocked = false;
  busy = true;
  if (steps) await pause(420);
  if (mine !== round) return;
  const mate = shelf.lastIndexOf(tile.motif);
  const at = mate < 0 ? shelf.length : mate + 1;
  tile.button.classList.remove('at');
  const flight = fly(tile, at);
  tile.button.disabled = true;
  if (focused) (tiles.find(onPlate)?.button ?? $('brush')).focus({ preventScroll: true });
  await flight;
  if (mine !== round) return;
  shelf.splice(at, 0, tile.motif);
  moves++;
  const match = shelf.filter((m) => m === tile.motif).length === 3;
  drawText();
  place();
  drawShelf(match ? tile.motif : null);
  if (match) {
    await pause(430);
    if (mine !== round) return;
    shelf = shelf.filter((m) => m !== tile.motif);
    drawShelf();
  }
  busy = false;
  if (!tiles.some(onPlate)) finish('win');
  else if (shelf.length >= CAPACITY) finish('lose');
}

$('brush').addEventListener('click', () => { const t = atBrush(); if (t) bring(t); });
$('again').addEventListener('click', newPlate);

/* A sideways drag turns the ring under the finger, one slot at a time. */
const plate = $('plate');
let drag = null, dragged = false;
const polar = (e) => {
  const b = plate.getBoundingClientRect();
  const x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2;
  return { r: Math.hypot(x, y) / b.width, a: Math.atan2(y, x) * 180 / Math.PI };
};
plate.addEventListener('pointerdown', (e) => {
  dragged = false;
  const p = polar(e);
  drag = p.r > .07 && p.r < .42 ? { ring: RINGS[p.r > .225 ? 0 : 1], a: p.a } : null;
});
addEventListener('pointermove', (e) => {
  if (!drag) return;
  const p = polar(e), size = 360 / drag.ring.slots;
  const d = ((p.a - drag.a + 540) % 360) - 180;
  if (Math.abs(d) < size / 2) return;
  dragged = true;
  turn(drag.ring, Math.sign(d));
  drag.a += Math.sign(d) * size;
});
['pointerup', 'pointercancel'].forEach((n) => addEventListener(n, () => { drag = null; }));

/* ---------- navigation ---------- */
const nav = $('top');
const solid = () => nav.classList.toggle('solid', scrollY > 30);
addEventListener('scroll', solid, { passive: true });
solid();

/* ---------- plate wall and viewer ---------- */
const COUNT = window.PLATES.tr.length;
const pad = (i) => String(i + 1).padStart(2, '0');
let shown = 0;

$('plates').replaceChildren(...Array.from({ length: COUNT }, (_, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.innerHTML = `<img src="assets/plate_${pad(i)}.webp" alt="" width="320" height="320" loading="lazy">`;
  button.addEventListener('click', () => { show(i); $('viewer').showModal(); });
  return button;
}));

function show(i) {
  shown = (i + COUNT) % COUNT;
  const name = window.PLATES[lang][shown];
  $('big').src = `assets/big_${pad(shown)}.webp`;
  $('big').alt = name;
  $('pname').textContent = name;
  $('pchapter').textContent = TEXT[lang].chapter.replace('{n}', shown + 1);
}

$('prev').addEventListener('click', () => show(shown - 1));
$('next').addEventListener('click', () => show(shown + 1));
$('close').addEventListener('click', () => $('viewer').close());
$('viewer').addEventListener('click', (e) => { if (e.target === $('viewer')) $('viewer').close(); });
$('viewer').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(shown - 1);
  if (e.key === 'ArrowRight') show(shown + 1);
});

/* ---------- language ---------- */
function setLang(next) {
  lang = next;
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t]; });
  document.querySelectorAll('[data-screen]').forEach((el) => {
    el.src = `assets/screen_${lang}_${el.dataset.screen}.webp`;
    el.alt = t.screens[el.dataset.screen];
  });
  document.querySelectorAll('[data-level]').forEach((el) => { el.textContent = t.level.replace('{n}', el.dataset.level); });
  $('plates').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-label', window.PLATES[lang][i]));
  $('lang').textContent = t.switch;
  $('lang').lang = lang === 'tr' ? 'en' : 'tr';
  $('privacy').href = $('privacy').href.replace(/privacy-\w\w/, `privacy-${lang}`);
  drawText();
  drawShelf();
  if (over) finish(over);
}

$('lang').addEventListener('click', () => setLang(lang === 'tr' ? 'en' : 'tr'));
newPlate();
setLang(lang);
