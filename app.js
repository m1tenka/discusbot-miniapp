/* ==========================================================================
   Дискуссионный клуб · Интерактивная логика 11 экранов
   ========================================================================== */

const QUESTIONS = [
  { n: 1, text: 'Почему нам кажется, что истина простая?', note: 'Знание задним числом, «я так и знал»' },
  { n: 2, text: 'А как её получили на самом деле?', note: 'Цинга, Земмельвейс: десятки лет ошибок' },
  { n: 3, text: 'Почему мозг связывает что угодно с чем угодно?', note: 'Мёд, голуби Скиннера и ложные связи' },
  { n: 4, text: 'Дешевле ошибиться, чем пропустить тигра', note: 'Эволюционная цена ошибки' },
  { n: 5, text: 'Как с этим справилась наука?', note: 'Контрольная группа, плацебо, слепой метод' },
  { n: 6, text: 'Что делать нам?', note: '«Мне помогло» — гипотеза, а не знание' },
];

const state = {
  screen: 'splash',
  selectedMeetingId: 'truth',
  meetings: [
    {
      id: 'truth',
      dateMeta: 'ВС, 20 ДЕКАБРЯ · 19:00',
      shortDate: '20 декабря, 19:00',
      title: 'Психология правды',
      desc: 'Почему мозг ищет связи там, где их нет.',
      cover: 'assets/cover_truth.jpg',
      coverMasked: true,
      seatsTaken: 14,
      seatsMax: 16,
      waitlist: 0,
      status: 'open', // open | booked | waitlist | checkin_sent | confirmed
      hoursUntil: 18, // <24ч -> отмена закрыта на экране записи
    },
    {
      id: 'will',
      dateMeta: 'ВС, 27 ДЕКАБРЯ · 19:00',
      shortDate: '27 декабря, 19:00',
      title: 'Свобода воли',
      desc: 'Решения или объяснения задним числом.',
      cover: 'assets/svg/scales.svg',
      coverMasked: false,
      seatsTaken: 16,
      seatsMax: 16,
      waitlist: 3,
      status: 'open',
      hoursUntil: 168,
    },
    {
      id: 'prod',
      dateMeta: 'ВС, 3 ЯНВАРЯ · 19:00',
      shortDate: '3 января, 19:00',
      title: 'Культ успеха',
      desc: 'Когда оптимизация рождает тревогу.',
      cover: 'assets/svg/hourglass.svg',
      coverMasked: false,
      seatsTaken: 9,
      seatsMax: 16,
      waitlist: 0,
      status: 'booked',
      hoursUntil: 336,
    },
  ],
  // Живая встреча
  questionIdx: 2, // 0-based -> Вопрос 3 из 6
  speakerName: 'Марина К.',
  timerSec: 102, // 01:42
  timerMax: 120, // 02:00
  waitingSec: 720, // 12:00
  reaction: 'convincing', // convincing | fresh | question | null
  handRaised: true,
  queue: [
    { name: 'Олег Т.', tag: '1-е слово · следующий', me: false },
    { name: 'Ира С.', tag: '1-е слово · ~2 мин', me: false },
    { name: 'Вы', tag: '● по рейтингу', me: true },
  ],
  // Темы и Архив
  topicsTab: 'voting', // voting | archive
  votesLeft: 2,
  topics: [
    { id: 't1', title: 'Психология правды', sub: '6 вопросов · ваш голос стоит', votes: 14, voted: true, cover: 'assets/cover_truth.jpg', coverMasked: true },
    { id: 't2', title: 'Свобода воли и мозг', sub: 'перенесено · 4 вопроса', votes: 9, voted: false, cover: 'assets/svg/scales.svg', coverMasked: false },
    { id: 't3', title: 'Культ продуктивности', sub: '5 вопросов · Олег Т.', votes: 6, voted: false, cover: 'assets/svg/hourglass.svg', coverMasked: false },
    { id: 't4', title: 'Споры и убеждения', sub: 'перенесено · 3 вопроса', votes: 4, voted: false, cover: 'assets/svg/bust.svg', coverMasked: false },
  ],
  archive: [
    { date: '13 МАЯ', title: 'Цена внимания в эпоху алгоритмов', speakers: '15 участников · 24 выступления', summary: 'Пришли к выводу, что главная защита от скроллинга — не сила воли, а дизайн среды.' },
    { date: '6 МАЯ', title: 'Зачем люди врут себе', speakers: '14 участников · 21 выступление', summary: 'Самообман снижает тревогу в моменте, но копит скрытый долг в отношениях.' },
  ],
  // Пульт админа
  pendingGuests: [
    { id: 'g1', name: 'Алексей М.', sub: 'Отметился 1 мин назад', confirmed: false },
    { id: 'g2', name: 'Ксения В.', sub: 'Отметилась только что', confirmed: false },
  ],
  inHallCount: 14,
};

const hostEl = document.getElementById('screen-host');
const navEl = document.getElementById('bottom-nav');
const sheetBackdrop = document.getElementById('sheet-backdrop');
const sheetContent = document.getElementById('sheet-content');
const toastEl = document.getElementById('toast');
let toastTimer = null;
let splashTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
}

function fmtMMSS(sec) {
  const s = Math.max(0, sec);
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${m}:${r}`;
}

function openSheet(html) {
  sheetContent.innerHTML = `<div class="sheet__handle"></div>${html}`;
  sheetBackdrop.classList.add('is-open');
}

function closeSheet() {
  sheetBackdrop.classList.remove('is-open');
}

sheetBackdrop.addEventListener('click', (e) => {
  if (e.target === sheetBackdrop) closeSheet();
});

// Переход с параллакс-анимацией для диорам
function go(nextScreen) {
  clearTimeout(splashTimer);
  closeSheet();
  const activeDiorama = hostEl.querySelector('.diorama');
  if (activeDiorama && state.screen !== nextScreen) {
    if (activeDiorama.classList.contains('is-exiting')) return;
    activeDiorama.classList.add('is-exiting');
    setTimeout(() => {
      state.screen = nextScreen;
      render();
    }, 520);
  } else {
    state.screen = nextScreen;
    render();
  }
}

// Бумажная диорама (общий SVG-пейзаж для 0. Загрузка и 4. Ожидание старта)
function dioramaMarkup({ topHtml, statusHtml, bottomBtnHtml = '' }) {
  return `
    <div class="screen screen--diorama">
      <div class="diorama">
        <div class="diorama__content">${topHtml}</div>
        <div class="diorama__sun"></div>
        <div class="diorama__cloud diorama__cloud--l"></div>
        <div class="diorama__cloud diorama__cloud--r"></div>
        <div class="diorama__status">${statusHtml}</div>
        <div class="diorama__hills">
          <svg class="hill-layer hill-layer--1" viewBox="0 0 407 320" fill="none">
            <defs>
              <linearGradient id="hDark1" x1="0" y1="40" x2="0" y2="320" gradientUnits="userSpaceOnUse"><stop stop-color="#353B41"/><stop offset="1" stop-color="#1E2226"/></linearGradient>
              <linearGradient id="olyGlow" x1="322" y1="26" x2="322" y2="62" gradientUnits="userSpaceOnUse"><stop stop-color="#F07333" stop-opacity="0.72"/><stop offset="1" stop-color="#E86120" stop-opacity="0.14"/></linearGradient>
            </defs>
            <!-- Бумажный храм Олимпа на гребне дальней горы (уезжает в параллаксе вместе со склоном) -->
            <g transform="translate(278, 8) scale(0.92)">
              <rect x="20" y="25" width="56" height="29" fill="url(#olyGlow)"/>
              <path d="M48 4L88 21H8L48 4Z" fill="#2E3339"/>
              <path d="M48 9L75 19H21L48 9Z" fill="#23272C"/>
              <rect x="11" y="21" width="74" height="5" rx="0.5" fill="#2E3339"/>
              <rect x="17" y="26" width="5.5" height="28" fill="#2E3339"/>
              <rect x="28.5" y="26" width="5.5" height="28" fill="#2E3339"/>
              <rect x="40" y="26" width="5.5" height="28" fill="#2E3339"/>
              <rect x="50.5" y="26" width="5.5" height="28" fill="#2E3339"/>
              <rect x="62" y="26" width="5.5" height="28" fill="#2E3339"/>
              <rect x="73.5" y="26" width="5.5" height="28" fill="#2E3339"/>
              <rect x="10" y="54" width="76" height="4.5" fill="#2E3339"/>
              <path d="M4 58.5 H92 V98 L4 88 Z" fill="#2B3036"/>
            </g>
            <path d="M0 190 C95 112, 225 220, 407 80 L407 320 L0 320 Z" fill="url(#hDark1)"/>
          </svg>
          <svg class="hill-layer hill-layer--2" viewBox="0 0 407 230" fill="none">
            <path d="M0 70 C115 18, 220 140, 407 95 L407 230 L0 230 Z" fill="url(#hCream1)"/>
            <defs><linearGradient id="hCream1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F5EEDC"/><stop offset="1" stop-color="#DFD2B6"/></linearGradient></defs>
          </svg>
          <svg class="hill-layer hill-layer--3" viewBox="0 0 407 185" fill="none">
            <path d="M0 45 C120 90, 260 12, 407 70 L407 185 L0 185 Z" fill="url(#hDark2)"/>
            <defs><linearGradient id="hDark2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2B3036"/><stop offset="1" stop-color="#171A1E"/></linearGradient></defs>
          </svg>
          <svg class="hill-layer hill-layer--4" viewBox="0 0 407 115" fill="none">
            <path d="M0 55 C110 8, 260 85, 407 35 L407 115 L0 115 Z" fill="url(#hCream2)"/>
            <defs><linearGradient id="hCream2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F1E8D4"/><stop offset="1" stop-color="#D7C9AA"/></linearGradient></defs>
          </svg>
        </div>
        ${bottomBtnHtml}
      </div>
    </div>
  `;
}

function getSelectedMeeting() {
  return state.meetings.find((m) => m.id === state.selectedMeetingId) || state.meetings[0];
}

// ==========================================================================
// Рендер всех 11 экранов
// ==========================================================================
function render() {
  // Синхронизация демо-кнопок и нижнего меню
  document.querySelectorAll('.demo-pill').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.jump === state.screen);
  });

  const hideNavScreens = ['splash', 'waiting', 'admin'];
  navEl.classList.toggle('is-hidden', hideNavScreens.includes(state.screen));

  const tabMap = {
    afisha: 'afisha',
    topic: 'afisha',
    booking: 'afisha',
    meeting: 'meeting',
    summary: 'meeting',
    topics: 'topics',
    profile: 'profile',
  };
  const activeTab = tabMap[state.screen] || '';
  navEl.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === activeTab);
  });

  switch (state.screen) {
    case 'splash': renderSplash(); break;
    case 'afisha': renderAfisha(); break;
    case 'topic': renderTopic(); break;
    case 'booking': renderBooking(); break;
    case 'waiting': renderWaiting(); break;
    case 'meeting': renderMeeting(); break;
    case 'summary': renderSummary(); break;
    case 'topics': renderTopics(); break;
    case 'profile': renderProfile(); break;
    case 'admin': renderAdmin(); break;
  }
}

// 0. ЗАГРУЗКА (Диорама)
function renderSplash() {
  hostEl.innerHTML = dioramaMarkup({
    topHtml: `
      <div class="t-meta t-meta--accent" style="margin-top:40px">ВС, 20 ДЕКАБРЯ · 19:00 · OUTPOST, УБУД</div>
      <div class="t-h1" style="margin-top:8px">Психология правды</div>
      <div class="t-body t-body--muted" style="margin-top:8px;font-size:13px">6 вопросов · 14 участников · 2 из 3 голосов</div>
    `,
    statusHtml: `
      <div class="t-meta">ЗАГРУЖАЕМ КЛУБ…</div>
      <div class="diorama__progress"><div class="diorama__progress-fill"></div></div>
    `,
  });
  hostEl.querySelector('.diorama').addEventListener('click', () => go('afisha'));
  splashTimer = setTimeout(() => {
    if (state.screen === 'splash') go('afisha');
  }, 1900);
}

// 1. АФИША ВСТРЕЧ
function renderAfisha() {
  const rows = state.meetings.map((m) => {
    const left = m.seatsMax - m.seatsTaken;
    let rightBadge = '';
    if (m.status === 'booked' || m.status === 'checkin_sent' || m.status === 'confirmed') {
      rightBadge = `<span style="color:var(--accent)">● Вы записаны</span>`;
    } else if (m.status === 'waitlist') {
      rightBadge = `<span style="color:var(--accent)">В ожидании #${m.waitlist}</span>`;
    } else if (left > 0) {
      rightBadge = `<span style="color:var(--accent)">Осталось ${left} места →</span>`;
    } else {
      rightBadge = `<span style="color:var(--muted)">Лист ожидания (${m.waitlist}) →</span>`;
    }

    const leftText = left > 0 ? `${m.seatsTaken} / ${m.seatsMax} мест` : `${m.seatsMax} / ${m.seatsMax} · мест нет`;

    return `
      <article class="meeting-row" data-open-meeting="${m.id}">
        <div class="meeting-row__thumb">
          <img class="${m.coverMasked ? 'cover-masked' : 'thumb-svg'}" src="${m.cover}" alt="${m.title}" />
        </div>
        <div class="meeting-row__body">
          <div class="t-meta ${m.id === 'truth' ? 't-meta--accent' : ''}">${m.dateMeta}</div>
          <div class="t-h2" style="margin-top:4px">${m.title}</div>
          <p class="t-body t-body--muted" style="margin-top:6px;font-size:13.5px;line-height:19px">${m.desc}</p>
          <div class="meeting-row__meta">
            <span style="color:${left > 0 ? 'var(--ink)' : 'var(--muted-light)'}">${leftText}</span>
            ${rightBadge}
          </div>
        </div>
      </article>
    `;
  }).join('');

  hostEl.innerHTML = `
    <div class="screen">
      <div class="t-meta">ДИСКУССИОННЫЙ КЛУБ · OUTPOST, УБУД</div>
      <h1 class="t-h1" style="margin-top:8px">Ближайшие встречи</h1>
      <div class="rule rule--strong" style="margin-bottom:4px"></div>
      ${rows}
      <p class="t-body t-body--muted" style="font-size:12px;text-align:center;margin-top:20px">
        Запись ограничена 16 местами. Отменить участие можно не позднее чем за 24 часа.
      </p>
    </div>
  `;

  hostEl.querySelectorAll('[data-open-meeting]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedMeetingId = el.dataset.openMeeting;
      const m = getSelectedMeeting();
      if (m.status === 'booked' || m.status === 'checkin_sent' || m.status === 'confirmed' || m.status === 'waitlist') {
        go('booking');
      } else {
        go('topic');
      }
    });
  });
}

// 2. ОБЗОР ТЕМЫ (NYT-композиция)
function renderTopic() {
  const m = getSelectedMeeting();
  const left = m.seatsMax - m.seatsTaken;
  const ctaLabel = left > 0 ? `Записаться · осталось ${left} места` : `Встать в лист ожидания (${m.waitlist})`;

  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:175px">
      <div class="row-between">
        <button class="link-back" id="btn-back-afisha">← Афиша</button>
        <span class="t-meta t-meta--accent">${m.seatsTaken} / ${m.seatsMax} МЕСТ</span>
      </div>

      <div class="t-h2" style="text-align:center;margin-top:12px">Дискуссионный клуб</div>
      <div class="t-meta" style="text-align:center;margin-top:6px">${m.dateMeta} · 6 ВОПРОСОВ · OUTPOST</div>
      <div class="rule rule--strong" style="margin:14px 0 8px"></div>

      <div class="hero-slot">
        <img class="${m.coverMasked ? 'cover-masked' : 'thumb-svg'}" src="${m.cover}" alt="${m.title}" />
      </div>

      <h1 class="t-h1" style="text-align:center">${m.title}</h1>
      <p class="t-body" style="text-align:center;margin-top:14px">
        Почему нам кажется, что истина очевидна? Мозг связывает любые совпадения — от голубей Скиннера до «мне помогло». Разберём, как наука обходит эти ловушки.
      </p>

      <div class="rule"></div>
      <div class="row-between">
        <span class="t-meta">ПЛАН ВОПРОСОВ (6)</span>
        <button class="link-back" id="btn-all-questions" style="font-size:11.5px;color:var(--accent)">Все вопросы →</button>
      </div>
      <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px">
        <div class="t-body" style="font-weight:500">1. ${QUESTIONS[0].text}</div>
        <div class="t-body" style="opacity:0.46">2. ${QUESTIONS[1].text}</div>
        <div class="t-body" style="opacity:0.24">3. ${QUESTIONS[2].text}</div>
      </div>
    </div>
    <div class="cta-dock">
      <button class="btn-primary" id="btn-book-start">${ctaLabel}</button>
    </div>
  `;

  document.getElementById('btn-back-afisha').addEventListener('click', () => go('afisha'));
  document.getElementById('btn-all-questions').addEventListener('click', openQuestionsSheet);
  document.getElementById('btn-book-start').addEventListener('click', () => {
    if (left > 0) {
      openBooking24Sheet(m);
    } else {
      m.status = 'waitlist';
      m.waitlist += 1;
      showToast(`Вы #${m.waitlist} в листе ожидания`);
      go('booking');
    }
  });
}

// 2б. Лист подтверждения записи (Правило 24 часов)
function openBooking24Sheet(m) {
  openSheet(`
    <div class="t-meta t-meta--accent">ПРАВИЛО ЗАПИСИ</div>
    <h2 class="t-h1" style="margin-top:6px">Места ограничены</h2>
    <p class="t-body" style="margin-top:12px">
      На встречу «${m.title}» помещается ровно ${m.seatsMax} участников, чтобы каждый успел высказаться.
    </p>
    <div class="rule"></div>
    <p class="t-body" style="font-weight:600;color:var(--ink)">
      Отменить запись можно не позднее чем за 24 часа до начала.
    </p>
    <p class="t-body t-body--muted" style="margin-top:8px">
      Если планы изменятся раньше — место перейдёт первому человеку из листа ожидания. Позже 24 часов отмена закрыта.
    </p>
    <button class="btn-primary" id="sheet-confirm-book" style="margin-top:22px">Понятно, записываюсь</button>
    <button class="btn-ghost" id="sheet-cancel">Вернуться к описанию</button>
  `);

  document.getElementById('sheet-confirm-book').addEventListener('click', () => {
    m.status = 'booked';
    m.seatsTaken = Math.min(m.seatsMax, m.seatsTaken + 1);
    closeSheet();
    showToast('Вы записаны на встречу!');
    go('booking');
  });
  document.getElementById('sheet-cancel').addEventListener('click', closeSheet);
}

function openQuestionsSheet() {
  const list = QUESTIONS.map((q, i) => {
    const isPast = i < state.questionIdx;
    const isNow = i === state.questionIdx;
    const op = isNow ? 1 : isPast ? 0.55 : 0.35;
    return `
      <div style="padding:10px 0;border-bottom:1px solid var(--rule);opacity:${op}">
        <div class="t-body" style="font-weight:${isNow ? 600 : 500}">
          ${isNow ? '<span style="color:var(--accent)">● </span>' : ''}${q.n}. ${q.text}
        </div>
        <div class="t-body t-body--muted" style="font-size:12px;margin-top:2px">${q.note}</div>
      </div>
    `;
  }).join('');

  openSheet(`
    <div class="t-meta">ПЛАН ВСТРЕЧИ · 6 ВОПРОСОВ</div>
    <h2 class="t-h2" style="margin-top:6px">Психология правды</h2>
    <div style="margin-top:12px">${list}</div>
    <button class="btn-ghost" id="close-q" style="margin-top:8px">Закрыть</button>
  `);
  document.getElementById('close-q').addEventListener('click', closeSheet);
}

// 3. МОЯ ЗАПИСЬ И ЧЕК-ИН (Выход в список + Лист ожидания + Я пришёл)
function renderBooking() {
  const m = getSelectedMeeting();
  const isWaitlist = m.status === 'waitlist';
  const isCheckinSent = m.status === 'checkin_sent';
  const canCancel = m.hoursUntil >= 24;

  let statusTag = 'ВЫ ЗАПИСАНЫ';
  if (isWaitlist) statusTag = `ЛИСТ ОЖИДАНИЯ #${m.waitlist}`;
  if (isCheckinSent) statusTag = 'ЖДЁМ АДМИНА';

  let ctaHtml = '';
  if (isWaitlist) {
    ctaHtml = `<button class="btn-dark" id="btn-leave-wait">Покинуть лист ожидания</button>`;
  } else if (isCheckinSent) {
    ctaHtml = `
      <button class="btn-primary" id="btn-sim-confirm">Симулировать подтверждение админа →</button>
    `;
  } else {
    ctaHtml = `<button class="btn-primary" id="btn-checkin">Я пришёл на встречу</button>`;
  }

  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:175px">
      <div class="row-between">
        <button class="link-back" id="btn-back-list">← К списку встреч</button>
        <span class="t-meta t-meta--accent">${statusTag}</span>
      </div>

      <h1 class="t-h1" style="margin-top:16px">${m.title}</h1>
      <div class="t-body t-body--muted" style="margin-top:6px">${m.shortDate} · Outpost, зал B</div>
      <div class="rule rule--strong"></div>

      <div class="split-hero">
        <div class="split-hero__left">
          <div class="t-meta">ДО НАЧАЛА ВСТРЕЧИ</div>
          <div class="t-timer" style="margin-top:6px">${isWaitlist ? '7 дн.' : '00:18:45'}</div>
        </div>
        <div class="accent-slot" style="height:98px">
          <img src="assets/svg/bust.svg" alt="Рептилоид" />
        </div>
      </div>

      <div class="rule"></div>

      ${isWaitlist ? `
        <div class="t-meta">КАК РАБОТАЕТ ОЖИДАНИЕ</div>
        <p class="t-body" style="margin-top:8px">
          Вы № ${m.waitlist} в очереди. Если кто-то отменит запись до закрытия (за 24ч), бот в Telegram сразу пришлёт приглашение занять место.
        </p>
      ` : isCheckinSent ? `
        <div class="t-meta t-meta--accent">ЗАПРОС ОТПРАВЛЕН АДМИНИСТРАТОРУ</div>
        <p class="t-body" style="margin-top:8px">
          Вы отметились в зале. Как только администратор нажмёт «Подтвердить» в пульте, откроется экран ожидания старта.
        </p>
      ` : `
        <div class="t-meta">ПОДТВЕРЖДЕНИЕ НА МЕСТЕ</div>
        <p class="t-body" style="margin-top:8px">
          Когда придёте в зал, нажмите «Я пришёл на встречу». Администратор подтвердит ваш вход, и откроется доступ к очереди и реакциям.
        </p>
      `}

      <div class="rule"></div>
      <div class="row-between" style="padding:4px 0">
        <span class="t-body t-body--muted">Участники</span>
        <span class="t-body" style="font-weight:500">${m.seatsTaken} из ${m.seatsMax}</span>
      </div>
      <div class="rule" style="margin:12px 0"></div>
      <div class="row-between" style="padding:4px 0">
        <span class="t-body t-body--muted">Отмена записи</span>
        ${canCancel && !isWaitlist
          ? `<button class="link-back" id="btn-cancel-book" style="color:var(--accent)">Отменить (> 24ч)</button>`
          : `<span class="t-body t-body--muted" style="font-size:13px">Закрыта (&lt; 24ч до старта)</span>`}
      </div>
    </div>
    <div class="cta-dock">${ctaHtml}</div>
  `;

  document.getElementById('btn-back-list').addEventListener('click', () => go('afisha'));

  const cancelBtn = document.getElementById('btn-cancel-book');
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      m.status = 'open';
      m.seatsTaken = Math.max(0, m.seatsTaken - 1);
      showToast('Запись отменена · место передано в очередь');
      go('afisha');
    });
  }

  const leaveWait = document.getElementById('btn-leave-wait');
  if (leaveWait) {
    leaveWait.addEventListener('click', () => {
      m.status = 'open';
      m.waitlist = Math.max(0, m.waitlist - 1);
      showToast('Вы вышли из листа ожидания');
      go('afisha');
    });
  }

  const checkinBtn = document.getElementById('btn-checkin');
  if (checkinBtn) {
    checkinBtn.addEventListener('click', () => {
      m.status = 'checkin_sent';
      showToast('Отправлено администратору');
      render();
    });
  }

  const simBtn = document.getElementById('btn-sim-confirm');
  if (simBtn) {
    simBtn.addEventListener('click', () => {
      m.status = 'confirmed';
      state.inHallCount = Math.min(16, state.inHallCount + 1);
      showToast('Администратор подтвердил ваш вход!');
      go('waiting');
    });
  }
}

// 4. ОЖИДАНИЕ СТАРТА (Диорама после подтверждения админа)
function renderWaiting() {
  hostEl.innerHTML = dioramaMarkup({
    topHtml: `
      <div class="row-between" style="margin-bottom:28px">
        <button class="link-back" id="wait-back">← Афиша</button>
        <span class="t-meta t-meta--accent">${state.inHallCount} В ЗАЛЕ</span>
      </div>
      <div class="t-meta">НАЧНЁМ ЧЕРЕЗ</div>
      <div class="t-timer" id="wait-timer" style="margin-top:4px">${fmtMMSS(state.waitingSec)}</div>
      <div class="t-body t-body--muted" style="margin-top:8px;font-size:13px">Психология правды · Outpost, зал B</div>
    `,
    statusHtml: `
      <div class="t-body" style="font-size:13px;color:var(--muted)">Ведущий скоро откроет микрофон</div>
    `,
    bottomBtnHtml: `
      <div class="cta-dock cta-dock--solo">
        <button class="btn-primary" id="btn-enter-live">Войти во встречу →</button>
      </div>
    `,
  });

  document.getElementById('wait-back').addEventListener('click', () => go('afisha'));
  document.getElementById('btn-enter-live').addEventListener('click', () => go('meeting'));
}

// 5. ЖИВАЯ ВСТРЕЧА (План + Таймер + 3 позитивные реакции без минусов + Очередь)
function renderMeeting() {
  const curQ = QUESTIONS[state.questionIdx] || QUESTIONS[0];
  const nextQ = QUESTIONS[state.questionIdx + 1];
  const pct = Math.min(100, Math.round((state.timerSec / state.timerMax) * 100));

  const qRows = state.queue.map((item, idx) => `
    <div class="queue-row ${item.me ? 'is-me' : ''}">
      <div class="queue-row__left">
        <span class="queue-row__num">${idx + 1}</span>
        <span class="queue-row__name">${item.name}</span>
      </div>
      <span class="queue-row__tag">${item.tag}</span>
    </div>
  `).join('');

  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:175px">
      <div class="row-between">
        <span class="t-meta">ВОПРОС ${curQ.n} ИЗ ${QUESTIONS.length}</span>
        <button class="link-back" id="live-plan" style="font-size:11px;color:var(--accent)">План · ${state.inHallCount} в зале</button>
      </div>

      <h2 class="t-h3" style="margin-top:8px">${curQ.text}</h2>
      ${nextQ
        ? `<div class="t-body" style="font-size:12px;opacity:0.36;margin-top:4px">Далее · ${nextQ.n}. ${nextQ.text}</div>`
        : `<div class="t-body" style="font-size:12px;opacity:0.36;margin-top:4px">Финальный вопрос встречи</div>`}

      <div class="rule" style="margin:14px 0 16px"></div>

      <div class="split-hero">
        <div class="split-hero__left">
          <div class="t-meta">ГОВОРИТ ${state.speakerName.toUpperCase()}</div>
          <div class="t-timer ${state.timerSec <= 15 ? 'is-urgent' : ''}" id="live-timer" style="margin-top:4px">${fmtMMSS(state.timerSec)}</div>
          <div class="t-body t-body--muted" style="font-size:12px">из ${fmtMMSS(state.timerMax)}</div>
          <div class="timer-bar"><div class="timer-bar__fill" id="live-bar" style="width:${pct}%"></div></div>
        </div>
        <div class="accent-slot accent-slot--hourglass">
          <img src="assets/svg/hourglass.svg" alt="Песочные часы" />
        </div>
      </div>

      <!-- 3 конструктивные реакции БЕЗ минусов -->
      <div class="reaction-bar" role="group" aria-label="Реакции на выступление">
        <button class="reaction-btn ${state.reaction === 'convincing' ? 'is-active' : ''}" data-react="convincing">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3.5V16.5M3.5 10H16.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          <span class="reaction-btn__title">Убедительно</span>
          <span class="reaction-btn__sub">+1 к рейтингу</span>
        </button>
        <button class="reaction-btn ${state.reaction === 'fresh' ? 'is-active' : ''}" data-react="fresh">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3L11.6 8.4L17 10L11.6 11.6L10 17L8.4 11.6L3 10L8.4 8.4L10 3Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
          <span class="reaction-btn__title">Свежий взгляд</span>
          <span class="reaction-btn__sub">новая мысль</span>
        </button>
        <button class="reaction-btn ${state.reaction === 'question' ? 'is-active' : ''}" data-react="question">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.4"/><path d="M8.5 8C8.5 7 9.2 6.5 10 6.5C10.9 6.5 11.5 7.1 11.5 7.9C11.5 8.8 10.5 9.2 10 9.9V10.6M10 13.2V13.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
          <span class="reaction-btn__title">Есть вопрос</span>
          <span class="reaction-btn__sub">уточнить</span>
        </button>
      </div>

      <div class="row-between">
        <span class="t-meta">ОЧЕРЕДЬ НА ОТВЕТ</span>
        <span class="t-meta">${state.queue.length} В ОЧЕРЕДИ</span>
      </div>
      <div class="rule" style="margin:10px 0 0"></div>
      ${qRows}
    </div>
    <div class="cta-dock">
      <button class="${state.handRaised ? 'btn-dark' : 'btn-primary'}" id="btn-hand">
        ${state.handRaised ? 'Опустить руку' : 'Поднять руку'}
      </button>
    </div>
  `;

  document.getElementById('live-plan').addEventListener('click', openQuestionsSheet);

  hostEl.querySelectorAll('[data-react]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.react;
      state.reaction = state.reaction === val ? null : val;
      const labels = { convincing: 'Отмечено: Убедительно (+1)', fresh: 'Отмечено: Свежий взгляд', question: 'Ведущий видит, что у вас есть вопрос' };
      if (state.reaction) showToast(labels[state.reaction]);
      render();
    });
  });

  document.getElementById('btn-hand').addEventListener('click', () => {
    state.handRaised = !state.handRaised;
    if (state.handRaised) {
      if (!state.queue.some((x) => x.me)) {
        state.queue.push({ name: 'Вы', tag: '● по рейтингу', me: true });
      }
      showToast('Вы в очереди (#3 · по рейтингу)');
    } else {
      state.queue = state.queue.filter((x) => !x.me);
      showToast('Вы опустили руку');
    }
    render();
  });
}

// 6. ИТОГИ ВСТРЕЧИ
function renderSummary() {
  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:175px">
      <div class="t-meta t-meta--accent">ВСТРЕЧА ЗАВЕРШЕНА · 20 ДЕКАБРЯ</div>
      <h1 class="t-h1" style="margin-top:6px">Психология правды</h1>
      <div class="t-body t-body--muted" style="font-size:12.5px;margin-top:6px">${state.inHallCount} участников · 6 вопросов · 26 выступлений</div>
      <div class="rule rule--strong"></div>

      <div class="t-meta">ИТОГ ВЕДУЩЕГО</div>
      <p class="t-body" style="margin-top:8px">
        Сошлись на том, что личный опыт («мне помогло») — это отличное начало гипотезы, но не доказательство. Больше всего споров вызвал вопрос о голубе Скиннера и иллюзии контроля.
      </p>

      <div class="rule"></div>
      <div class="t-meta">ОТМЕТКИ КЛУБА</div>
      <div class="queue-row"><span class="t-body t-body--muted">Убедительная аргументация</span><span class="t-body" style="font-weight:600">Марина К. · 9</span></div>
      <div class="queue-row"><span class="t-body t-body--muted">Свежий взгляд</span><span class="t-body" style="font-weight:600">Олег Т. · 6</span></div>
      <div class="queue-row"><span class="t-body" style="font-weight:500">Ваш вклад сегодня</span><span class="t-body" style="font-weight:600;color:var(--accent)">2 выступления · +5</span></div>

      <div class="t-meta" style="margin-top:20px">РАЗОБРАННЫЕ ВОПРОСЫ</div>
      <div class="t-body t-body--muted" style="font-size:13px;line-height:22px;margin-top:8px">
        ● 1. Почему истина кажется простой?<br/>
        ● 2. Цинга и Земмельвейс: цена ошибок<br/>
        ● 3. Голуби Скиннера и ложные связи
      </div>
    </div>
    <div class="cta-dock">
      <button class="btn-primary" id="btn-share">Поделиться итогом в чат</button>
    </div>
  `;

  document.getElementById('btn-share').addEventListener('click', () => {
    showToast('Итог отправлен в чат клуба!');
  });
}

// 7. ТЕМЫ И АРХИВ
function renderTopics() {
  const isVoting = state.topicsTab === 'voting';

  const votingHtml = state.topics.map((tp) => `
    <div class="topic-row">
      <div class="topic-row__thumb">
        <img class="${tp.coverMasked ? 'cover-masked' : 'thumb-svg'}" src="${tp.cover || 'assets/svg/bust.svg'}" alt="${tp.title}" />
      </div>
      <div style="flex:1;min-width:0">
        <div class="t-body" style="font-weight:600;color:var(--ink)">${tp.title}</div>
        <div class="t-body" style="font-size:12px;color:${tp.voted ? 'var(--accent)' : 'var(--muted-light)'};margin-top:3px">
          ${tp.voted ? 'ваш голос стоит' : tp.sub}
        </div>
      </div>
      <button class="vote-chip ${tp.voted ? 'is-voted' : ''}" data-vote="${tp.id}">
        ${tp.voted ? `${tp.votes} ✓` : `+${tp.votes}`}
      </button>
    </div>
  `).join('');

  const archiveHtml = state.archive.map((ar) => `
    <div style="padding:16px 0;border-bottom:1px solid var(--rule)">
      <div class="t-meta">${ar.date} · ${ar.speakers}</div>
      <div class="t-h2" style="margin-top:6px">${ar.title}</div>
      <p class="t-body t-body--muted" style="margin-top:6px">${ar.summary}</p>
    </div>
  `).join('');

  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:175px">
      <div class="t-meta">КЛУБ · ${isVoting ? 'ГОЛОСОВАНИЕ' : 'АРХИВ ВСТРЕЧ'}</div>

      <div class="segmented">
        <button class="segmented__btn ${isVoting ? 'is-active' : ''}" data-seg="voting">Голосование</button>
        <button class="segmented__btn ${!isVoting ? 'is-active' : ''}" data-seg="archive">Архив</button>
      </div>

      ${isVoting ? `
        <div class="split-hero">
          <div class="split-hero__left">
            <h1 class="t-h1">${state.votesLeft} из 3 голосов</h1>
            <div class="t-body t-body--muted" style="font-size:12.5px;margin-top:6px">Закроется в пятницу, 18:00</div>
          </div>
          <div class="accent-slot" style="height:88px">
            <img src="assets/svg/scales.svg" alt="Весы" />
          </div>
        </div>
        <div class="rule rule--strong" style="margin-bottom:4px"></div>
        ${votingHtml}
      ` : `
        <h1 class="t-h1">Прошедшие встречи</h1>
        <div class="rule rule--strong" style="margin-bottom:4px"></div>
        ${archiveHtml}
      `}
    </div>
    ${isVoting ? `
      <div class="cta-dock">
        <button class="btn-primary" id="btn-new-topic">Предложить тему</button>
      </div>
    ` : ''}
  `;

  hostEl.querySelectorAll('[data-seg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.topicsTab = btn.dataset.seg;
      render();
    });
  });

  hostEl.querySelectorAll('[data-vote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tp = state.topics.find((t) => t.id === btn.dataset.vote);
      if (!tp) return;
      if (tp.voted) {
        tp.voted = false;
        tp.votes -= 1;
        state.votesLeft += 1;
      } else {
        if (state.votesLeft <= 0) {
          showToast('Все 3 голоса использованы — снимите один');
          return;
        }
        tp.voted = true;
        tp.votes += 1;
        state.votesLeft -= 1;
      }
      render();
    });
  });

  const newBtn = document.getElementById('btn-new-topic');
  if (newBtn) {
    newBtn.addEventListener('click', () => {
      openSheet(`
        <div class="t-meta t-meta--accent">НОВАЯ ТЕМА</div>
        <h2 class="t-h2" style="margin-top:6px">Предложить на голосование</h2>
        <input class="field" id="inp-topic-title" placeholder="Название темы, например: Цена доверия" />
        <textarea class="field" id="inp-topic-q" rows="3" placeholder="1–5 вопросов для обсуждения"></textarea>
        <p class="t-body t-body--muted" style="font-size:12px;margin-top:8px">Тема появится в списке сразу после короткой проверки ведущим.</p>
        <button class="btn-primary" id="submit-topic" style="margin-top:16px">Отправить тему</button>
        <button class="btn-ghost" id="cancel-topic">Отмена</button>
      `);
      document.getElementById('cancel-topic').addEventListener('click', closeSheet);
      document.getElementById('submit-topic').addEventListener('click', () => {
        const val = document.getElementById('inp-topic-title').value.trim();
        if (!val) { showToast('Введите название темы'); return; }
        state.topics.unshift({ id: `t${Date.now()}`, title: val, sub: 'предложено вами · на модерации', votes: 1, voted: false });
        closeSheet();
        showToast('Тема отправлена на голосование!');
        render();
      });
    });
  }
}

// 8. ПРОФИЛЬ
function renderProfile() {
  const myBookings = state.meetings.filter((m) => ['booked', 'checkin_sent', 'confirmed', 'waitlist'].includes(m.status));

  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:120px">
      <div class="split-hero">
        <div class="split-hero__left">
          <div class="t-meta">ПРОФИЛЬ УЧАСТНИКА</div>
          <h1 class="t-h1" style="margin-top:6px">Дмитрий</h1>
          <div class="t-body t-body--muted" style="font-size:13px;margin-top:4px">@dim_z · в клубе с марта</div>
        </div>
        <div class="accent-slot" style="height:96px">
          <img src="assets/svg/bust.svg" alt="Аватар" />
        </div>
      </div>

      <div class="rule rule--strong"></div>

      <div class="stats-grid">
        <div>
          <div class="t-h1">12</div>
          <div class="stat-item__lbl">Встреч посещено</div>
        </div>
        <div>
          <div class="t-h1">28</div>
          <div class="stat-item__lbl">Выступлений</div>
        </div>
        <div>
          <div class="t-h1">41</div>
          <div class="stat-item__lbl">«Убедительно» · #4</div>
        </div>
        <div>
          <div class="t-h1" style="color:var(--accent)">100%</div>
          <div class="stat-item__lbl">Без отмен (&lt; 24ч)</div>
        </div>
      </div>

      <div class="rule"></div>
      <div class="t-meta t-meta--accent">СТАТУС В КЛУБЕ</div>
      <div class="t-h3" style="margin-top:4px">Надёжный участник</div>
      <p class="t-body t-body--muted" style="margin-top:4px">
        Вы приходите на все встречи без поздних отмен — открыт ранний доступ к записи за 1 час до общего анонса.
      </p>

      <div class="rule"></div>
      <div class="t-meta">МОИ БЛИЖАЙШИЕ ЗАПИСИ (${myBookings.length})</div>
      ${myBookings.length ? myBookings.map((m) => `
        <div class="queue-row" style="cursor:pointer" data-open-booking="${m.id}">
          <div>
            <div class="t-body" style="font-weight:600">${m.title}</div>
            <div class="t-body t-body--muted" style="font-size:12px">${m.shortDate}</div>
          </div>
          <span class="t-body" style="font-size:12px;font-weight:500;color:var(--accent)">
            ${m.status === 'waitlist' ? 'Ожидание →' : 'Записан →'}
          </span>
        </div>
      `).join('') : `<p class="t-body t-body--muted" style="margin-top:10px">Пока нет активных записей</p>`}

      <button class="btn-ghost" id="open-admin-from-profile" style="margin-top:18px">Открыть пульт ведущего (Админ) →</button>
    </div>
  `;

  hostEl.querySelectorAll('[data-open-booking]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedMeetingId = el.dataset.openBooking;
      go('booking');
    });
  });

  document.getElementById('open-admin-from-profile').addEventListener('click', () => go('admin'));
}

// 9. ПУЛЬТ ВЕДУЩЕГО И ЧЕК-ИН (Админ)
function renderAdmin() {
  const guestsHtml = state.pendingGuests.map((g) => `
    <div class="queue-row">
      <div>
        <div class="t-body" style="font-weight:600">${g.name}</div>
        <div class="t-body t-body--muted" style="font-size:12px">${g.confirmed ? 'В зале · подтверждён' : g.sub}</div>
      </div>
      <button class="btn-confirm-sm ${g.confirmed ? 'is-done' : ''}" data-confirm-guest="${g.id}">
        ${g.confirmed ? 'В зале ✓' : 'Подтвердить'}
      </button>
    </div>
  `).join('');

  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:130px">
      <div class="row-between">
        <button class="link-back" id="adm-back">← Вернуться в клуб</button>
        <span class="t-meta t-meta--accent">В ЗАЛЕ ${state.inHallCount} / 16</span>
      </div>
      <h1 class="t-h1" style="margin-top:12px">Пульт встречи</h1>
      <div class="rule rule--strong"></div>

      <div class="t-meta">ПОДТВЕРЖДЕНИЕ ВХОДА (ЧЕК-ИН)</div>
      ${guestsHtml}

      <div class="t-meta" style="margin-top:22px">УПРАВЛЕНИЕ ЭФИРОМ · ВОПРОС ${state.questionIdx + 1} ИЗ ${QUESTIONS.length}</div>
      <div class="t-h3" style="margin-top:6px">Сейчас: ${state.speakerName} · <span id="adm-timer">${fmtMMSS(state.timerSec)}</span></div>

      <div class="reaction-bar" style="margin:14px 0 20px;padding:14px 4px">
        <button class="reaction-btn is-active" id="adm-plus1"><span class="reaction-btn__title">+1 минута</span></button>
        <button class="reaction-btn" id="adm-skip"><span class="reaction-btn__title">Пропустить</span></button>
        <button class="reaction-btn" id="adm-nextq"><span class="reaction-btn__title">След. вопрос</span></button>
      </div>

      <div class="t-meta">ОЧЕРЕДЬ (ПРИОРИТЕТ)</div>
      <div class="rule" style="margin:10px 0 0"></div>
      ${state.queue.map((x, i) => `
        <div class="queue-row">
          <span class="t-body" style="font-weight:500">${i + 1}. ${x.name}</span>
          <span class="t-body t-body--muted" style="font-size:12px">${x.tag}</span>
        </div>
      `).join('')}
    </div>
    <div class="cta-dock cta-dock--solo">
      <button class="btn-primary" id="adm-next-speaker">Следующий спикер →</button>
      <button class="btn-ghost" id="adm-finish">Завершить встречу и открыть итоги</button>
    </div>
  `;

  document.getElementById('adm-back').addEventListener('click', () => go('meeting'));

  hostEl.querySelectorAll('[data-confirm-guest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = state.pendingGuests.find((x) => x.id === btn.dataset.confirmGuest);
      if (g && !g.confirmed) {
        g.confirmed = true;
        state.inHallCount = Math.min(16, state.inHallCount + 1);
        showToast(`${g.name} подтверждён в зале!`);
        render();
      }
    });
  });

  document.getElementById('adm-plus1').addEventListener('click', () => {
    state.timerSec += 60;
    state.timerMax = Math.max(state.timerMax, state.timerSec);
    showToast('+1 минута добавлена спикеру');
    render();
  });

  document.getElementById('adm-skip').addEventListener('click', () => {
    if (state.queue.length > 0) {
      const skipped = state.queue.shift();
      showToast(`${skipped.name} пропущен`);
      render();
    }
  });

  document.getElementById('adm-nextq').addEventListener('click', () => {
    state.questionIdx = (state.questionIdx + 1) % QUESTIONS.length;
    showToast(`Открыт вопрос ${state.questionIdx + 1} из ${QUESTIONS.length}`);
    render();
  });

  document.getElementById('adm-next-speaker').addEventListener('click', () => {
    if (state.queue.length > 0) {
      const next = state.queue.shift();
      state.speakerName = next.name === 'Вы' ? 'Дмитрий (Вы)' : next.name;
      state.timerSec = 120;
      state.timerMax = 120;
      if (next.me) state.handRaised = false;
      showToast(`Слово перешло: ${state.speakerName}`);
      render();
    } else {
      showToast('Очередь пуста');
    }
  });

  document.getElementById('adm-finish').addEventListener('click', () => go('summary'));
}

// Нижняя навигация и демо-панель
navEl.querySelectorAll('.nav-item').forEach((btn) => {
  btn.addEventListener('click', () => go(btn.dataset.tab));
});

document.querySelectorAll('.demo-pill').forEach((btn) => {
  btn.addEventListener('click', () => go(btn.dataset.jump));
});

// Живой таймер (тикает каждую секунду на Встрече, Ожидании и Пульте)
setInterval(() => {
  if (state.screen === 'meeting' || state.screen === 'admin') {
    if (state.timerSec > 0) state.timerSec -= 1;
    const tEl = document.getElementById('live-timer');
    const bEl = document.getElementById('live-bar');
    const aEl = document.getElementById('adm-timer');
    if (tEl) {
      tEl.textContent = fmtMMSS(state.timerSec);
      tEl.classList.toggle('is-urgent', state.timerSec <= 15);
    }
    if (bEl) bEl.style.width = `${Math.min(100, Math.round((state.timerSec / state.timerMax) * 100))}%`;
    if (aEl) aEl.textContent = fmtMMSS(state.timerSec);
  }
  if (state.screen === 'waiting') {
    if (state.waitingSec > 0) state.waitingSec -= 1;
    const wEl = document.getElementById('wait-timer');
    if (wEl) wEl.textContent = fmtMMSS(state.waitingSec);
  }
}, 1000);

// Старт
render();
