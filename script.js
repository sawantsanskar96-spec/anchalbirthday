/* =====================================================
   AANCHALLL'S LITTLE UNIVERSE — EDIT EVERYTHING HERE
   ===================================================== */
const CONFIG = {
  music: 'assets/music/background.mp3',
  voice: 'assets/audio/birthday-voice.mp3.mpeg',

  // ---- ACT 1: five missions (answer = index of the correct option, starting at 0) ----
  // gift: [ 'title', 'message' ]
  quest: [
    { title: 'The Beginning of Us', q: "Where did our story actually begin?", options: ['Instagram / Chat', 'Our first meeting', 'The day we confessed our feelings', 'Somewhere in another universe 😭'], answer: 0, win: 'Thanks to insta T_T',
      gift: ['Gift #1 — The First Little Spark', 'You know what? I\'m genuinely glad Instagram brought us together. One random conversation turned into someone who became such a special part of my life. If I could go back, I\'d still send that first message. Every single time. ❤️'] },
    { title: 'The Flower Chapter', q: 'What did I bring you when I confessed my feelings? [tricky question]', options: ['Roses', 'Sunflowers', 'Lilies', 'Nothing'], answer: 3, win: 'Broo it was soo random Mujhe laga bolna chahiye and bol diya hehehe',
      gift: ['Gift #2 — The No-Reason Coupon', 'Redeem this coupon for one completely random date planned by me. No occasion, no reason, no questions asked. Just you, me, and a little adventure. And yes, I\'ll make sure you get your flowers this time 😭🌷'] },
    { title: 'About you', q: 'What do I find ridiculously cute about you?', options: ['Your smile', 'Your sleepy face', 'Literally everything 😭', 'Your angry expressions'], answer: 2, win: 'Obvv its everything 😭',
      gift: ['Gift #3 — A Wish', 'I wish for you a year where everything you worry about turns out better than you imagined.'] },
    { title: 'The Missing Piece', q: 'What do I miss the most when we\'re apart?', options: ['Your smile', 'Your hugs & kisses', 'Your random talks', 'Your presence'], answer: 1, win: 'Sending the biggest hug 🫂',
      gift: ['Gift #4 — Hugs and Kisses', 'One giant virtual hug, fully charged, to be redeemed in person with interest. No expiry date.'] },
    { title: 'The Final Promise', q: 'What do I want most for our future?', options: ['PTM 😭', 'More adventures', 'More silly memories', 'More time together'], answer: 0, win: 'Five! All keys found 🗝️',
      gift: ['Gift #5 — Our Next Chapter', 'I don\'t know exactly what the future has planned for us, but I know I want you in all the little moments of it. More silly memories, more adventures, more random conversations, more laughter and obviously more PTM 😭. Here\'s to everything we haven\'t experienced yet. Happy birthday, my favourite girl. ❤️'] }
  ],

  // ---- ACT 2: museum rooms. Replace src paths with your own photos. ----
  rooms: [
    { id: 'masterpiece', icon: '🖼️', title: 'EXHIBIT 001 — THE MASTERPIECE', intro: 'Some people look at beautiful paintings. I just happen to have my favourite masterpiece saved in my gallery.',
      photos: [
        { src: 'assets/photos/masterpiece-1.jpeg', cap: 'My favourite masterpiece' },
        { src: 'assets/photos/masterpiece-2.jpeg', cap: 'Pretty, pretty girl' },
        { src: 'assets/photos/masterpiece-3.jpeg', cap: 'Art needs no explanation' }] },
    { id: 'smile', icon: '😊', title: 'EXHIBIT 002 — THE SMILE COLLECTION', intro: 'Your smile fixes my worst days without even trying.',
      photos: [
        { src: 'assets/photos/smile-1.jpeg', cap: 'Her biggest, happiest smile' },
        { src: 'assets/photos/smile-2.jpeg', cap: 'I could look at this all day' }] },
    { id: 'little', icon: '🎀', title: 'EXHIBIT 003 — THE LITTLE THINGS', intro: 'Tiny things you probably don\'t even realise I notice...',
      photos: [
        { src: 'assets/photos/little-1.jpeg', cap: 'That cute expression' },
        { src: 'assets/photos/little-2.jpeg', cap: 'Just so you' }],
      notes: ['The way you laugh at my jokes', 'The way you wink continuously', 'How you care about me', 'Your cutest pout you make'] },
    { id: 'lily', icon: '🌷', title: 'EXHIBIT 004 — THE LILY ROOM', intro: 'One day I will hand you a whole bouquet of lilies in person. Until then, here is a little garden just for you.',
      photos: [{ src: 'assets/flowers/lily-1.png', cap: 'Lilies for my lily girl' }], petals: true },
    { id: 'timeline', icon: '📮', title: 'EXHIBIT 005 — OUR LITTLE TIMELINE', intro: 'Our story, one little memory at a time.', timeline: true,
      photos: [
        { src: 'assets/photos/timeline-1.jpeg', date: '18~05~2026', title: 'Where it began', cap: 'Our first little moment' },
        { src: 'assets/photos/timeline-2.jpeg', date: '03~09~2026', title: 'A favourite conversation', cap: 'Best conversation for me on that bench' },
        { src: 'assets/photos/timeline-3.jpeg', date: '04~08~2026', title: 'Our first date', cap: 'Best day ever' },
        { src: 'assets/photos/timelie-4.jpeg', date: '13~09~2026', title: 'A favourite memory', cap: 'Saved forever' },
        { src: 'assets/photos/timeline-5.jpeg', date: '08~11~2026', title: 'Still going', cap: 'And many more to come' }] },
    { id: 'future', icon: '✨', title: 'EXHIBIT 006 — THE FUTURE GALLERY', intro: 'Things we still have to do together. Tap a card!',
      photos: [
        { src: 'assets/photos/future-1.jpeg', cap: 'More adventures' },
        { src: 'assets/photos/future-2.jpeg', cap: 'You\'ll come for PTM with me??' }],
      cards: [['More dates 🍰', 'So many cafes still left to try.'], ['More flowers 🌷', 'Lilies, every time.'], ['More adventures 🗺️', 'Anywhere, with you.'], ['More photographs 📸', 'Together this time.'], ['More hugs 🫂', 'Hugs with interest, pending delivery.'], ['More birthdays 🎂', 'Every single one, side by side.']] }
  ],

  // ---- Secret room letter (one string per paragraph) ----
  letter: [
    'Happiest birthdayyy, my prettiest girl. ❤️',
    "I know I can't be beside you today, give you a proper birthday hug or see your beautiful smile in person.",
    "But I wanted to make a little place where you could find all the tiny reasons why you're so special to me.",
    "From all our silly conversations to our favourite memories, from your cutest expressions to all the little things you probably don't even realise I notice...",
    'I love having you in my life.',
    'I hope this new year brings you endless happiness, beautiful opportunities and everything your heart wishes for.',
    'More birthdays, more memories and many, many hugs waiting for us. 🫂'
  ]
};

/* ================== HELPERS ================== */
const $ = id => document.getElementById(id);
const KEY = 'aanchall-universe-v1';
let state = { keys: [false, false, false, false, false], unlocked: false, seen: [] };
// Start fresh on every visit: old saved progress is wiped when the page loads.
try { localStorage.removeItem(KEY); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2600); }
function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.remove('active')); $(id).classList.add('active'); window.scrollTo(0, 0); }
function beep(f, d = .15) { // tiny synthesized sound, no files needed
  try { const c = beep.c || (beep.c = new (window.AudioContext || window.webkitAudioContext)()); const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = f; g.gain.value = .08; o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + d); } catch (e) {} }
// Image with themed placeholder if file is missing
function img(src, alt) {
  const i = new Image(); i.src = src; i.alt = alt || ''; i.loading = 'lazy';
  const w = document.createElement('div'); w.style.height = '100%'; w.append(i);
  i.onerror = () => { w.innerHTML = '<div class="ph-miss">🌷<small>photo coming soon</small></div>'; };
  return w;
}

/* ================== PETALS ================== */
(function () {
  const box = $('petals'), em = ['🌸', '🌷', '💗', '✿'];
  for (let n = 0; n < 14; n++) { const p = document.createElement('i'); p.textContent = em[n % 4];
    p.style.left = Math.random() * 100 + 'vw'; p.style.fontSize = 12 + Math.random() * 14 + 'px';
    p.style.animationDuration = 9 + Math.random() * 10 + 's'; p.style.animationDelay = -Math.random() * 15 + 's'; box.append(p); }
})();

/* ================== MUSIC ================== */
const bg = new Audio(CONFIG.music); bg.loop = true;
$('music-btn').onclick = () => {
  if (bg.paused) bg.play().then(() => $('music-btn').classList.add('on')).catch(() => toast('Add assets/music/background.mp3 to enable music 🎵'));
  else { bg.pause(); $('music-btn').classList.remove('on'); }
};

/* ================== ACT 1: QUEST ================== */
function renderKeys() {
  ['keys', 'keys-done'].forEach(id => { $(id).innerHTML = state.keys.map(k => `<span class="${k ? 'got' : ''}">🗝️</span>`).join(''); });
  $('bar-fill').style.width = state.keys.filter(Boolean).length * 20 + '%';
}
function renderMission() {
  renderKeys();
  const idx = state.keys.indexOf(false);
  if (idx === -1) { $('mission-box').innerHTML = ''; $('mission-indicator').textContent = 'All missions complete!'; $('quest-done').hidden = false; return; }
  $('quest-done').hidden = true;
  const m = CONFIG.quest[idx];
  $('mission-indicator').textContent = `Mission ${idx + 1} of 5 — ${m.title}`;
  $('mission-box').innerHTML = `<h2>${m.q}</h2>` + m.options.map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('') + '<div id="feedback"></div>';
  $('mission-box').querySelectorAll('.opt').forEach(b => b.onclick = () => {
    const ok = +b.dataset.i === m.answer;
    if (ok) { b.classList.add('good'); beep(880); beep(1175, .3); $('feedback').textContent = '✔ ' + m.win;
      state.keys[idx] = true; save(); renderKeys();
      $('mission-box').querySelectorAll('.opt').forEach(o => o.disabled = true);
      $('mission-box').insertAdjacentHTML('beforeend', `<div class="gift"><div class="gift-box">🎁</div><h3>${m.gift[0]}</h3><p class="hand">${m.gift[1]}</p><button class="btn" id="next-btn">${idx === 4 ? 'See my keys 🗝️' : 'Next mission →'}</button></div>`);
      $('next-btn').onclick = renderMission; }
    else { b.classList.add('bad'); beep(200, .25); $('feedback').textContent = 'Oops, try again, pretty girl 💗'; setTimeout(() => b.classList.remove('bad'), 450); }
  });
}

/* ================== ACT 2: MUSEUM ================== */
function renderMuseum() {
  $('rooms').innerHTML = CONFIG.rooms.map((r, i) => `<button class="room ${state.seen.includes(r.id) ? 'seen' : ''}" data-id="${r.id}" style="animation-delay:${i * .1}s"><i>${r.icon}</i><b>${r.title.split('—')[1].trim()}</b><small>${r.title.split('—')[0].trim()}</small></button>`).join('');
  $('rooms').querySelectorAll('.room').forEach(b => b.onclick = () => openRoom(b.dataset.id));
  const left = CONFIG.rooms.length - state.seen.length;
  $('secret-btn').hidden = left > 0;
  $('secret-hint').textContent = left > 0 ? `Explore ${left} more exhibit${left > 1 ? 's' : ''} to find a secret room… 🤫` : 'You found everything. One last room is waiting… 💌';
}
function polaroid(p, r) {
  const b = document.createElement('button'); b.className = 'polaroid';
  const ph = document.createElement('div'); ph.className = 'ph'; ph.append(img(p.src, p.cap)); b.append(ph);
  b.insertAdjacentHTML('beforeend', `${p.date ? `<span class="date">${p.date}</span>` : ''}<small>${p.title ? p.title + ' — ' : ''}${p.cap}</small>`);
  b.onclick = () => openLightbox(p); return b;
}
function openRoom(id) {
  const r = CONFIG.rooms.find(x => x.id === id);
  $('room-title').textContent = r.title; $('room-intro').textContent = r.intro;
  const c = $('room-content'); c.innerHTML = '';
  const g = document.createElement('div'); g.className = 'grid' + (r.timeline ? ' timeline' : '');
  r.photos.forEach(p => g.append(polaroid(p, r))); c.append(g);
  if (r.notes) { const n = document.createElement('div'); n.className = 'grid'; n.innerHTML = r.notes.map(t => `<div class="note">${t}</div>`).join(''); c.append(n); }
  if (r.cards) { const n = document.createElement('div'); n.className = 'grid';
    r.cards.forEach(([t, d]) => { const k = document.createElement('button'); k.className = 'note'; k.textContent = t;
      k.onclick = () => { k.textContent = k.textContent === t ? d : t; beep(700); }; n.append(k); }); c.append(n); }
  if (r.petals) { c.insertAdjacentHTML('beforeend', '<p class="hand center">🌷 🌸 🌷 🌸 🌷</p>'); }
  $('room-modal').hidden = false;
  if (!state.seen.includes(id)) { state.seen.push(id); save(); renderMuseum(); }
}
function openLightbox(p) { $('lb-img').innerHTML = ''; $('lb-img').append(img(p.src, p.cap)); $('lb-cap').textContent = (p.title ? p.title + ' — ' : '') + p.cap + (p.date ? ' (' + p.date + ')' : ''); $('lightbox').hidden = false; }
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { $(b.dataset.close).hidden = true; });
document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.hidden = true; }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal').forEach(m => m.hidden = true); });

/* ================== SECRET ROOM ================== */
$('letter-text').innerHTML = CONFIG.letter.map(t => `<p>${t}</p>`).join('');
const voice = $('voice'); voice.src = CONFIG.voice;
voice.onerror = () => { $('voice-note').textContent = 'Voice message not added yet (assets/audio/birthday-voice.mp3).'; };
$('envelope').onclick = () => { $('envelope').classList.add('open'); beep(600); setTimeout(() => { $('envelope').hidden = true; $('letter').hidden = false; }, 900); };

/* ================== NAVIGATION ================== */
// Browsers block sound until the visitor taps something, so music starts on the first tap (the start button).
function startMusic() { bg.play().then(() => $('music-btn').classList.add('on')).catch(() => {}); }
bg.play().then(() => $('music-btn').classList.add('on')).catch(() => {}); // works only if the browser allows it
$('start-btn').onclick = () => { if (bg.paused) startMusic(); renderMission(); show(state.unlocked ? 'screen-museum' : 'screen-quest'); if (state.unlocked) renderMuseum(); };
$('unlock-btn').onclick = () => { state.unlocked = true; save(); renderMuseum(); show('screen-museum'); };
$('museum-back').onclick = () => { renderMission(); show('screen-quest'); };
$('secret-btn').onclick = () => { $('envelope').hidden = false; $('envelope').classList.remove('open'); $('letter').hidden = true; show('screen-letter'); };
$('letter-back').onclick = () => { voice.pause(); show('screen-museum'); };
renderKeys();
