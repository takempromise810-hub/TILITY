let t, p = 0;
const $ = id => document.getElementById(id);

// ========== FINGERPRINT LOGIN ==========
function start(e) {
  e.preventDefault();
  $('finger').classList.add('on');
  $('ring').classList.add('on');
  $('line').classList.add('on');
  $('status').textContent = 'Scanning fingerprint...';
  if (navigator.vibrate) navigator.vibrate(50);
  t = setInterval(() => {
    p += 2;
    $('bar').style.width = p + '%';
    if (p >= 100) {
      clearInterval(t);
      success();
    }
  }, 30);
}

function stop() {
  if (p >= 100) return;
  clearInterval(t);
  p = 0;
  $('bar').style.width = 0;
  $('finger').classList.remove('on');
  $('ring').classList.remove('on');
  $('line').classList.remove('on');
  $('status').textContent = 'Hold longer to login';
}

function success() {
  $('status').textContent = '✅ Verified. Welcome back, Champion of Shalam';
  if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
  setTimeout(() => {
    $('login').style.display = 'none';
    $('home').style.display = 'block';
    $('blof').style.display = 'flex';
    dimBlof();
  }, 900);
}

$('btn').addEventListener('touchstart', start);
$('btn').addEventListener('touchend', stop);
$('btn').addEventListener('mousedown', start);
$('btn').addEventListener('mouseup', stop);

// ========== NAVIGATION ==========
function hideAll() {
  $('home').style.display = 'none';
  $('menuPage').style.display = 'none';
  $('biblePage').style.display = 'none';
  $('mentorPage').style.display = 'none';
  $('chatInputBar').style.display = 'none';
}

function showHome() {
  hideAll();
  $('home').style.display = 'block';
  window.scrollTo(0, 0);
}

function showMenu() {
  hideAll();
  $('menuPage').style.display = 'block';
  window.scrollTo(0, 0);
}

function showBible() {
  hideAll();
  $('biblePage').style.display = 'block';
  showBooks();
  window.scrollTo(0, 0);
}

function showMentor() {
  hideAll();
  $('mentorPage').style.display = 'block';
  $('chatInputBar').style.display = 'flex';
  if (!mentorStarted) {
    mentorStarted = true;
    addMsg("Shalam Champion 💚\n\nI am MENTROL, your real AI mentor.\nInternet ON, I can answer anything.\n\n2027 is your Year for DOMINION 👑\nAsk me anything.", 'mentrol');
  }
  window.scrollTo(0, document.body.scrollHeight);
}

// ========== MENTROL AI ==========
let mentorStarted = false;
let chatHistory = [];

function addMsg(text, who) {
  const d = document.createElement('div');
  d.className = 'msg ' + who;
  d.textContent = text;
  $('chatBox').appendChild(d);
  window.scrollTo(0, document.body.scrollHeight);
  return d;
}

async function mentorAI(userText) {
  const typing = addMsg('MENTROL is thinking... 🧠', 'mentrol');
  const systemPrompt = "You are MENTROL, personal mentor AI inside TILITY OF SHALAM app. Owner is Takem Promise Delight Ekonja, call him Champion. Motto: RESISTANCE - DELIGHT - PEACE. Theme: 2027, TAKEM PROMISE DELIGHT EKONJA, Year for DOMINION. Resolutions: morning prayer, TeeVo daily, Bible x2 in 6 months, church 3x/week, study after prayer and before sleep, no eating from classmates, no staying after school, sleep max 5hrs, forex from scratch, money management, bank account, piano compose songs, read 12+ books 2027, fasting, memory verses. Be warm, strict mentor, Christian, short clear answers.";
  const fullPrompt = systemPrompt + "\n\nConversation:\n" + chatHistory.join("\n") + "\nChampion: " + userText + "\nMENTROL:";

  try {
    const r = await fetch('https://text.pollinations.ai/' + encodeURIComponent(fullPrompt) + '?model=openai');
    if (!r.ok) throw new Error('failed');
    const answer = (await r.text()).trim();
    typing.textContent = answer;
    chatHistory.push("Champion: " + userText, "MENTROL: " + answer);
    if (chatHistory.length > 20) chatHistory = chatHistory.slice(-20);
  } catch (e) {
    typing.textContent = mentorReply(userText) + "\n\n(Offline mode: turn internet ON for real AI MENTROL)";
  }
  window.scrollTo(0, document.body.scrollHeight);
}

function mentorReply(q) {
  q = q.toLowerCase();
  if (q.includes('tired')) return "Champion, rest is part of Shalam, but laziness is not. Pray 2 minutes, do ONE small task. 💚";
  if (q.includes('pray')) return "Father, give Takem Promise Delight Ekonja strength for DOMINION in 2027. Amen 🙏";
  if (q.includes('study')) return "25 minutes study, phone away, 5 minutes rest. Repeat 📚";
  if (q.includes('forex') || q.includes('money')) return "Learn first, demo second, real money last. No gambling 💰";
  return "I hear you Champion. RESISTANCE - DELIGHT - PEACE.";
}

function sendMsg() {
  const txt = $('chatText').value.trim();
  if (!txt) return;
  $('chatText').value = '';
  addMsg(txt, 'me');
  mentorAI(txt);
}

function quickSend(txt) {
  addMsg(txt, 'me');
  mentorAI(txt);
}

// ========== BIBLE ==========
const books = [
  ["Genesis", 50], ["Exodus", 40], ["Leviticus", 27], ["Numbers", 36], ["Deuteronomy", 34],
  ["Joshua", 24], ["Judges", 21], ["Ruth", 4], ["1 Samuel", 31], ["2 Samuel", 24],
  ["1 Kings", 22], ["2 Kings", 25], ["1 Chronicles", 29], ["2 Chronicles", 36], ["Ezra", 10],
  ["Nehemiah", 13], ["Esther", 10], ["Job", 42], ["Psalms", 150], ["Proverbs", 31],
  ["Ecclesiastes", 12], ["Song of Solomon", 8], ["Isaiah", 66], ["Jeremiah", 52], ["Lamentations", 5],
  ["Ezekiel", 48], ["Daniel", 12], ["Hosea", 14], ["Joel", 3], ["Amos", 9],
  ["Obadiah", 1], ["Jonah", 4], ["Micah", 7], ["Nahum", 3], ["Habakkuk", 3],
  ["Zephaniah", 3], ["Haggai", 2], ["Zechariah", 14], ["Malachi", 4],
  ["Matthew", 28], ["Mark", 16], ["Luke", 24], ["John", 21], ["Acts", 28],
  ["Romans", 16], ["1 Corinthians", 16], ["2 Corinthians", 13], ["Galatians", 6], ["Ephesians", 6],
  ["Philippians", 4], ["Colossians", 4], ["1 Thessalonians", 5], ["2 Thessalonians", 3], ["1 Timothy", 6],
  ["2 Timothy", 4], ["Titus", 3], ["Philemon", 1], ["Hebrews", 13], ["James", 5],
  ["1 Peter", 5], ["2 Peter", 3], ["1 John", 5], ["2 John", 1], ["3 John", 1],
  ["Jude", 1], ["Revelation", 22]
];

function showBooks() {
  let h = '<h3 style="color:#ffe45e;margin-top:10px">OLD TESTAMENT</h3><div class="bookGrid">';
  books.slice(0, 39).forEach((b, i) => {
    h += `<button class="bookBtn" onclick="showChapters(\( {i})"> \){b[0]}<br><small>${b[1]} chapters</small></button>`;
  });
  h += '</div><h3 style="color:#ffe45e">NEW TESTAMENT</h3><div class="bookGrid">';
  books.slice(39).forEach((b, j) => {
    let i = j + 39;
    h += `<button class="bookBtn" onclick="showChapters(\( {i})"> \){b[0]}<br><small>${b[1]} chapters</small></button>`;
  });
  $('bibleContent').innerHTML = h + '</div>';
}

function showChapters(i) {
  const book = books[i][0];
  const total = books[i][1];
  let h = `<button class="back" onclick="showBooks()"><span class="arrow">‹</span> All Books</button>
           <h3 style="color:#3dff73">${book}</h3>
           <div class="chapGrid">`;
  for (let c = 1; c <= total; c++) {
    h += `<button class="chapBtn" onclick="loadChapter(\( {i}, \){c})">${c}</button>`;
  }
  $('bibleContent').innerHTML = h + '</div>';
  window.scrollTo(0, 0);
}

async function loadChapter(i, chap) {
  const book = books[i][0];
  const total = books[i][1];
  const bookNo = i + 1;
  const head = `<button class="back" onclick="showChapters(${i})"><span class="arrow">‹</span> ${book} Chapters</button>
                <h3 style="color:#3dff73;margin-bottom:10px">${book} ${chap} (KJV)</h3>`;
  $('bibleContent').innerHTML = head + '<p>Loading verses... Internet must be ON</p>';

  try {
    const r = await fetch(`https://api.getbible.net/v2/kjv/\( {bookNo}/ \){chap}.json`);
    if (!r.ok) throw new Error('failed');
    const d = await r.json();
    let h = head;
    d.verses.forEach(v => {
      h += `<div class="verse"><b>${v.verse}</b> ${v.text}</div>`;
    });
    if (chap < total) {
      h += `<button class="back" onclick="loadChapter(\( {i}, \){chap + 1})">Next Chapter ${chap + 1} <span class="arrow">›</span></button>`;
    }
    $('bibleContent').innerHTML = h;
  } catch (e) {
    $('bibleContent').innerHTML = head + '<div class="verse">❌ Verses did not load. Turn ON internet and tap again.</div>';
  }
  window.scrollTo(0, 0);
}

// ========== DAY OF YEAR ==========
function updateDayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayNumber = Math.floor((now - start) / (1000 * 60 * 60 * 24));
  const isLeap = (now.getFullYear() % 4 === 0 && now.getFullYear() % 100 !== 0) || (now.getFullYear() % 400 === 0);
  const totalDays = isLeap ? 366 : 365;
  $('dayOfYear').textContent = 'Day ' + dayNumber;
  $('dayLeft').textContent = `of ${totalDays} in ${now.getFullYear()} • ${totalDays - dayNumber} days left`;
}
updateDayOfYear();
setInterval(updateDayOfYear, 60000);

// ========== TODAY CARD ==========
const todayKey = new Date().toDateString();
$('date').textContent = todayKey;

let day = new Date().getDay();
let special = '💪 Normal Day of Shalam - Work and make complete';
if (day === 3) special = '🙏 TODAY: Prayer of the Righteous';
if (day === 6) special = '🎵 TODAY: Evening of Praise & Worship (my songs)';
if (day === 0) special = '🔥 TODAY: Fasting Sunday';

\( ('todayCard').innerHTML = `<small>TODAY'S ASSIGNMENT</small><br><b> \){special}</b><br><small>Offline 6:30pm - 6:30am</small>`;

// ========== GOALS / CHECKLIST ==========
const data = {
  spiritual: [
    "Morning prayer",
    "Follow TeeVo of today",
    "Bible reading today",
    "Attend church program (3/week)"
  ],
  study: [
    "Study after morning prayer",
    "Draw daily calendar before leaving house",
    "Don't eat from classmates",
    "No staying after school",
    "Study before sleeping",
    "Dress well & talk well",
    "Sleep max 5hrs"
  ],
  money: [
    "Forex class from scratch",
    "Learn money management",
    "Invest in physical company",
    "Open bank account in my name"
  ],
  goals: [
    "2 memory verses this week",
    "Fast 3x this month",
    "Last Sunday: All Night",
    "Read 12+ books in 2027",
    "Have a piano",
    "Post max 2x/week, unlimited if edifying"
  ]
};

function render(id, list) {
  list.forEach((txt, i) => {
    const key = id + i + todayKey;
    const checked = localStorage.getItem(key) === '1';
    $(id).innerHTML += `
      <label class="${checked ? 'done' : ''}">
        <input type="checkbox" \( {checked ? 'checked' : ''} onchange="save(' \){key}', this)">
        <span>${txt}</span>
      </label>`;
  });
}

function save(k, el) {
  localStorage.setItem(k, el.checked ? '1' : '0');
  el.parentElement.classList.toggle('done', el.checked);
  update();
}

function update() {
  const all = document.querySelectorAll('#menuPage input');
  const done = [...all].filter(x => x.checked).length;
  const pct = Math.round(done / all.length * 100);
  $('pct').textContent = pct + '%';
  $('scoreText').textContent = pct === 100
    ? '✅ SHALAM COMPLETE TODAY!'
    : `${done} / ${all.length} done - keep working 💪`;
}

Object.keys(data).forEach(k => render(k, data[k]));
update();

// ========== CLOCK ==========
function tickClock() {
  const n = new Date();
  $('clockTime').textContent = String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0');
  $('clockSec').textContent = String(n.getSeconds()).padStart(2, '0') + ' sec';
}
tickClock();
setInterval(tickClock, 1000);

// ========== BLOF FLOATING BUTTON ==========
const blof = $('blof');
let dragging = false;
let moved = false;
let offsetX, offsetY, idleTimer, timer1, timer2, startX, startY, pressStart;

function brightBlof() {
  blof.style.opacity = '1';
  clearTimeout(idleTimer);
  idleTimer = setTimeout(dimBlof, 2000);
}

function dimBlof() {
  blof.style.opacity = '0.25';
}

function msg(txt) {
  const m = $('pressMsg');
  m.textContent = txt;
  m.style.display = 'block';
  setTimeout(() => m.style.display = 'none', 2000);
}

document.addEventListener('touchstart', e => {
  if (!blof.contains(e.target)) dimBlof();
}, { passive: true });

document.addEventListener('mousedown', e => {
  if (!blof.contains(e.target)) dimBlof();
});

function startDrag(e) {
  dragging = true;
  moved = false;
  pressStart = Date.now();
  brightBlof();
  blof.classList.add('pressing');

  const touch = e.touches ? e.touches[0] : e;
  startX = touch.clientX;
  startY = touch.clientY;

  const rect = blof.getBoundingClientRect();
  offsetX = touch.clientX - rect.left;
  offsetY = touch.clientY - rect.top;

  const navVisible = $('bottomNav').style.display === 'flex';

  timer1 = setTimeout(() => {
    if (!moved) {
      showMenu();
      msg('📋 BLOF: Menu opened');
      if (navigator.vibrate) navigator.vibrate(120);
    }
  }, 1000);

  timer2 = setTimeout(() => {
    if (moved) return;
    if (navVisible) {
      $('bottomNav').style.display = 'none';
      msg('❌ BLOF: Profile etc removed');
    } else {
      $('bottomNav').style.display = 'flex';
      msg('🏠 BLOF: Profile etc appeared');
    }
    if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
  }, 2000);
}

function moveDrag(e) {
  if (!dragging) return;
  const touch = e.touches ? e.touches[0] : e;

  if (Math.abs(touch.clientX - startX) > 8 || Math.abs(touch.clientY - startY) > 8) {
    moved = true;
    clearTimeout(timer1);
    clearTimeout(timer2);
  }

  if (!moved) return;
  e.preventDefault();
  brightBlof();

  let x = touch.clientX - offsetX;
  let y = touch.clientY - offsetY;
  x = Math.max(0, Math.min(x, window.innerWidth - blof.offsetWidth));
  y = Math.max(0, Math.min(y, window.innerHeight - blof.offsetHeight));

  blof.style.left = x + 'px';
  blof.style.top = y + 'px';
  blof.style.right = 'auto';
  blof.style.bottom = 'auto';
}

function endDrag() {
  const pressTime = Date.now() - pressStart;
  dragging = false;
  blof.classList.remove('pressing');
  clearTimeout(timer1);
  clearTimeout(timer2);
  brightBlof();

  if (!moved && pressTime < 350) {
    showMentor();
    msg('🧠 MENTROL AI DM');
    if (navigator.vibrate) navigator.vibrate(60);
  }
}

blof.addEventListener('touchstart', startDrag, { passive: false });
blof.addEventListener('touchmove', moveDrag, { passive: false });
blof.addEventListener('touchend', endDrag);
blof.addEventListener('mousedown', startDrag);
document.addEventListener('mousemove', moveDrag);
document.addEventListener('mouseup', endDrag);