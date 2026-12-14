'use strict';

const TEXT = {
  tr: {
    title: 'Cinimo: Taş Eşleştirme', switch: 'English', skip: 'İçeriğe geç',
    navHow: 'Nasıl oynanır', navPlates: 'Tabaklar', navFaq: 'Sorular',
    h1: 'Dönen tabaktan taşı al, rafta üçle.',
    lead: 'El boyaması çini tabaklarda oynanan sakin bir taş eşleştirme bulmacası.',
    soon: 'Yakında Google Play’de', ios: 'iPhone sürümü ardından gelecek.',
    f1: 'İnternetsiz oynanır', f2: 'Can ve enerji yok', f3: 'Türkçe ve İngilizce',
    try: 'Şimdi dene: bir taşa dokun, üç aynısını topla.',
    again: 'Yeni tabak', win: 'Tabak tamam', lose: 'Raf doldu',
    moves: (n) => `Hamle ${n}`,
    howTitle: 'Üç hamlede öğrenilir',
    s1t: 'Tabağı izle', s1: 'Halkalar döner. İstediğin taşın fırça hattına geldiği anı kolla.',
    s2t: 'Rafa al, üçle', s2: 'Aynı motiften üç taş rafta buluşunca temizlenir. Raf dolmadan tabağı bitir.',
    s3t: 'Sandığını aç', s3: 'Her bölümün sonunda sandık, coin ve güçlendirici. En az hamleyle üç yıldız.',
    wallTitle: '24 bölüm, 24 tabak',
    wall: 'Bitirdiğin her bölümün tabağı Çini duvarına asılır. Yakından bakmak için bir tabağa dokun.',
    chapter: (n) => `${n}. bölümün tabağı`,
    prev: 'Önceki', next: 'Sonraki', close: 'Kapat',
    moreTitle: 'Her güne bir tabak',
    d1t: 'Günlük tabak', d1: 'Her gün yeni bir bulmaca. Seri yap, ödülünü al.',
    d2t: 'Takıldığında yardım', d2: 'Geri al, İpucu ve Karıştır. Coin ile ya da ödüllü reklamla.',
    d3t: 'Görevler ve giriş ödülü', d3: 'Her gün küçük hedefler, geri döndüğünde seni bekleyen ödül.',
    d4t: 'Gözüne göre', d4: 'Koyu tema, renk körlüğüne uygun görünüm, tek elle dikey oyun.',
    faqTitle: 'Merak edilenler',
    q1: 'Ne zaman çıkıyor?', a1: 'Yakında. Önce Android için Google Play’de, ardından iPhone’da.',
    q2: 'İnternet gerekir mi?', a2: 'Hayır. Bütün seviyeler çevrimdışı açıktır.',
    q3: 'Can ya da enerji sistemi var mı?', a3: 'Yok. Seviyeyi kaybedersen “Tekrar dene” der, hemen devam edersin.',
    q4: 'Reklam ve satın alma nasıl?', a4: 'Oyun reklam içerir. Ödüllü reklamlar isteğe bağlıdır. Tek seferlik “Reklamları kaldır” satın almasıyla reklamlar kapanır. Coin satılmaz; oynayarak ve ödüllü reklamla kazanılır.',
    q5: 'Renkleri ayırt etmekte zorlanıyorum, oynayabilir miyim?', a5: 'Evet. Ayarlarda renk körlüğüne uygun görünüm var; taşlara küçük şekil işaretleri eklenir.',
    bye: 'Bir tabak, bir bulmaca.', privacy: 'Gizlilik politikası',
    motifs: { lale: 'Lale', karanfil: 'Karanfil', nar: 'Nar', uzum: 'Üzüm', sumbul: 'Sümbül', gul: 'Gül' },
    shelf: (n) => `Rafta ${n} taş`,
    screens: { play_board: 'Oyun tahtası', play_shelf: 'Rafta dizilen taşlar', chest: 'Açılmış bölüm sandığı', home: 'Ana ekran', daily: 'Günlük tabak', dark: 'Koyu tema' },
  },
  en: {
    title: 'Cinimo: Tile Match Puzzle', switch: 'Türkçe', skip: 'Skip to content',
    navHow: 'How to play', navPlates: 'Plates', navFaq: 'Questions',
    h1: 'Grab from the spinning plate, match three.',
    lead: 'A calm tile-matching puzzle played on hand-painted ceramic plates.',
    soon: 'Coming soon to Google Play', ios: 'The iPhone version follows.',
    f1: 'Plays offline', f2: 'No lives, no energy', f3: 'English and Turkish',
    try: 'Try it now: tap a tile and collect three alike.',
    again: 'New plate', win: 'Plate cleared', lose: 'Shelf full',
    moves: (n) => `Moves ${n}`,
    howTitle: 'Learned in three moves',
    s1t: 'Watch the plate', s1: 'The rings turn. Wait for your tile to reach the brush line.',
    s2t: 'Shelve and match', s2: 'Three tiles with the same motif clear. Finish the plate before the shelf fills.',
    s3t: 'Open the chest', s3: 'A chest with coins and power-ups after every chapter. Fewer moves, three stars.',
    wallTitle: '24 chapters, 24 plates',
    wall: 'Each chapter you finish hangs its plate on your wall. Tap a plate to look closer.',
    chapter: (n) => `The plate of chapter ${n}`,
    prev: 'Previous', next: 'Next', close: 'Close',
    moreTitle: 'A plate for every day',
    d1t: 'Daily plate', d1: 'A new puzzle every day. Keep a streak, claim your reward.',
    d2t: 'Help when stuck', d2: 'Undo, Hint and Shuffle, for coins or a rewarded ad.',
    d3t: 'Missions and login rewards', d3: 'Small goals each day and a reward waiting when you return.',
    d4t: 'Easy on your eyes', d4: 'Dark theme, a colour-blind friendly look, one-handed portrait play.',
    faqTitle: 'Questions',
    q1: 'When is it out?', a1: 'Soon. First on Google Play for Android, then on iPhone.',
    q2: 'Do I need internet?', a2: 'No. Every level is available offline.',
    q3: 'Are there lives or energy?', a3: 'No. Lose a level, tap “Try again” and carry on at once.',
    q4: 'What about ads and purchases?', a4: 'The game contains ads. Rewarded ads are optional. A one-time “Remove ads” purchase turns ads off. Coins are not sold; you earn them by playing and from rewarded ads.',
    q5: 'I find colours hard to tell apart. Can I play?', a5: 'Yes. A colour-blind friendly look in settings adds small shape marks to the tiles.',
    bye: 'One plate, one puzzle.', privacy: 'Privacy policy',
    motifs: { lale: 'Tulip', karanfil: 'Carnation', nar: 'Pomegranate', uzum: 'Grapes', sumbul: 'Hyacinth', gul: 'Rose' },
    shelf: (n) => `${n} tiles on the shelf`,
    screens: { play_board: 'Game board', play_shelf: 'Tiles on the shelf', chest: 'Opened chapter chest', home: 'Home screen', daily: 'Daily plate', dark: 'Dark theme' },
  },
};

const $ = (id) => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang = (navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en';

/* ---------- playable plate: two rings turning against each other ---------- */
const MOTIFS = ['lale', 'karanfil', 'nar', 'uzum', 'sumbul', 'gul'];
const RINGS = [{ slots: 12, dir: 1, el: null, turn: 0 }, { slots: 6, dir: -1, el: null, turn: 0 }];
const CAPACITY = 6;
let tiles = [], shelf = [], moves = 0, busy = false, over = null, held = false, idleAt = 0, beat = 0, round = 0;

const src = (motif) => `assets/m_${motif}.webp`;

function newPlate() {
  const bag = MOTIFS.flatMap((m) => [m, m, m]);
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  shelf = []; moves = 0; over = null; busy = false; round++; tiles = [];
  $('done').hidden = true;
  $('ring').replaceChildren(...RINGS.map((ring, r) => {
    ring.turn = 0;
    ring.el = document.createElement('div');
    if (r) ring.el.className = 'inner';
    for (let k = 0; k < ring.slots; k++) {
      const arm = document.createElement('div');
      arm.className = 'arm';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tile';
      const tile = { motif: bag[tiles.length], ring, k, arm, button };
      button.innerHTML = `<img src="${src(tile.motif)}" alt="">`;
      button.addEventListener('click', () => take(tile));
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

const angle = (t) => t.k * (360 / t.ring.slots) + t.ring.turn;

function place() {
  tiles.forEach((t) => {
    const a = angle(t);
    t.arm.style.transform = `rotate(${a}deg)`;
    t.button.style.transform = `translate(-50%, -50%) rotate(${-a}deg)`;
    t.button.classList.toggle('at', !t.button.disabled && (((a % 360) + 360) % 360) === 180);
  });
}

function drawText() {
  tiles.forEach((t) => t.button.setAttribute('aria-label', TEXT[lang].motifs[t.motif]));
  $('moves').textContent = TEXT[lang].moves(moves);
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

/* The tile leaves the brush line and lands on its shelf slot. */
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
  ], { duration: still ? 1 : 380, easing: 'cubic-bezier(.4, 0, .2, 1)' }).finished.catch(() => {});
  flyer.remove();
}

const pause = (ms) => new Promise((done) => setTimeout(done, still ? 0 : ms));

async function take(tile) {
  if (busy || over || tile.button.disabled) return;
  busy = true;
  idleAt = Date.now();
  const mine = round;
  // Turn this ring the shortest way until the tile sits on the brush line.
  tile.ring.turn += ((((180 - angle(tile)) % 360) + 540) % 360) - 180;
  place();
  await pause(520);
  if (mine !== round) return;
  const mate = shelf.lastIndexOf(tile.motif);
  const at = mate < 0 ? shelf.length : mate + 1;
  tile.button.classList.remove('at');
  const flight = fly(tile, at);
  tile.button.disabled = true;
  await flight;
  if (mine !== round) return;
  shelf.splice(at, 0, tile.motif);
  moves++;
  drawText();
  const match = shelf.filter((m) => m === tile.motif).length === 3;
  drawShelf(match ? tile.motif : null);
  if (match) {
    await pause(430);
    if (mine !== round) return;
    shelf = shelf.filter((m) => m !== tile.motif);
    drawShelf();
  }
  busy = false;
  if (tiles.every((t) => t.button.disabled)) finish('win');
  else if (shelf.length >= CAPACITY) finish('lose');
}

$('again').addEventListener('click', newPlate);
const plate = $('plate');
plate.addEventListener('pointerenter', (e) => { held = e.pointerType === 'mouse'; });
plate.addEventListener('pointerleave', () => { held = false; });
plate.addEventListener('focusin', (e) => { held = e.target.matches(':focus-visible'); });
plate.addEventListener('focusout', () => { held = false; });
if (!still) {
  setInterval(() => {
    if (busy || over || held || document.hidden || scrollY > innerHeight || Date.now() - idleAt < 3000) return;
    const ring = RINGS[beat++ % 2];
    ring.turn += ring.dir * (360 / ring.slots);
    place();
  }, 1100);
}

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
  $('pchapter').textContent = TEXT[lang].chapter(shown + 1);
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
