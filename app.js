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

// Правила клуба (дословно из ТЗ, хранятся в одном массиве для удобного переноса)
const RULES = {
  chat: [
    { n: 1, title: 'Спорим с идеями, а не с людьми.', desc: 'Без оскорблений и переходов на личности.' },
    { n: 2, title: 'Ничего не продаём.', desc: 'Без рекламы, своих услуг и рассылок.' },
    { n: 3, title: 'Научный подход.', desc: 'Утверждения подкрепляем данными и источниками. «Я где-то читал» не аргумент.' },
    { n: 4, title: 'Политика, религия, эзотерика', desc: 'Только с научной точки зрения. Агитировать за партии и веру или доказывать астрологию здесь не будем.' },
    { n: 5, title: 'Следим за логикой.', desc: 'Частые ошибки на соседней вкладке.', linkToFallacies: true },
  ],
  meeting: [
    { n: 6, title: 'Мест 14.', desc: 'Записываемся заранее, отменить можно не позже чем за сутки: место перейдёт следующему из листа ожидания.' },
    { n: 7, title: 'Слово по очереди.', desc: 'Поднимаем руку, первыми говорят те, кто ещё не выступал на этой встрече.' },
    { n: 8, title: '2 минуты на выступление.', desc: 'Ведущий может добавить минуту.' },
    { n: 9, title: 'Перескажи предыдущего.', desc: 'Прежде чем возражать, коротко повтори мысль того, кто говорил до тебя.' },
    { n: 10, title: 'Ведущий следит за порядком', desc: 'И может остановить выступление, если правила нарушены.' },
  ],
  footer: 'Нарушения: предупреждение → мут на сутки → бан',
};

// 10 логических ошибок (дословно из ТЗ, с контурными рисунками тушь + терракота)
const FALLACIES = [
  {
    n: 1, id: 'chuchelo', title: 'Соломенное чучело',
    short: 'Спорить не с тем, что сказали, а с удобной искажённой версией.',
    sounds: '«Ты за удалёнку? Значит, хочешь, чтобы все сидели дома и ничего не делали».',
    reply: '«Я говорил другое. Моя мысль такая: …»',
    svg: `<svg width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M17 6V29M8 14H26" stroke="#1C1B18" stroke-width="1.4" stroke-linecap="round"/><circle cx="17" cy="9" r="3.5" stroke="#1C1B18" stroke-width="1.4"/><path d="M12 6.5L17 3L22 6.5" stroke="#E86120" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 14L11 23H23L22 14" stroke="#1C1B18" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
  },
  {
    n: 2, id: 'lichnosti', title: 'Переход на личности',
    short: 'Оценивать человека вместо довода.',
    sounds: '«Что ты понимаешь в экономике, у тебя даже машины нет».',
    reply: '«Давай про довод, а не про меня».',
    svg: `<svg width="34" height="34" viewBox="0 0 34 34" fill="none"><circle cx="22" cy="11" r="4" stroke="#1C1B18" stroke-width="1.4"/><path d="M16 26C17 21 19 19 22 19C25 19 27 21 28 26" stroke="#1C1B18" stroke-width="1.4" stroke-linecap="round"/><path d="M5 17H14M11 14L14.5 17L11 20" stroke="#E86120" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    n: 3, id: 'dilemma', title: 'Ложная дилемма',
    short: 'Оставить два варианта, когда их больше.',
    sounds: '«Либо запрещаем соцсети детям, либо нам плевать на их психику».',
    reply: '«Есть и другие варианты, например …»',
    svg: `<svg width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M17 28V17M17 17L8 8M17 17L26 8" stroke="#1C1B18" stroke-width="1.4" stroke-linecap="round"/><path d="M8 13V8H13M21 8H26V13" stroke="#E86120" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    n: 4, id: 'avtoritet', title: 'Ссылка на авторитет',
    short: '«Так сказал известный человек» вместо данных.',
    sounds: '«Илон Маск сказал, значит так и есть».',
    reply: '«А на чём основано его мнение? Он специалист в этом?»',
    svg: `<svg width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M7 24L9 11L14.5 16L17 8L19.5 16L25 11L27 24H7Z" stroke="#1C1B18" stroke-width="1.4" stroke-linejoin="round"/><path d="M7 27H27" stroke="#E86120" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  },
  {
    n: 5, id: 'dorozhka', title: 'Скользкая дорожка',
    short: 'Цепочка «а потом, а потом», где каждый шаг не доказан.',
    sounds: '«Разрешим одно, потом другое, а там и до развала общества».',
    reply: '«Почему первый шаг обязательно ведёт ко второму?»',
    svg: `<svg width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M5 10H12V16H19V22H26V28" stroke="#1C1B18" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="14" r="3" stroke="#E86120" stroke-width="1.5"/></svg>`,
  },
  {
    n: 6, id: 'sluchay', title: 'Случай из жизни вместо данных',
    short: 'Один пример против статистики.',
    sounds: '«Мой дед курил и дожил до 90».',
    reply: '«Это один случай. Что говорят большие исследования?»',
    svg: `<svg width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M7 26V18M13 26V14M19 26V10M25 26V21" stroke="#1C1B18" stroke-width="1.5" stroke-linecap="round"/><circle cx="25" cy="14" r="2.8" stroke="#E86120" stroke-width="1.5"/></svg>`,
  },
  {
    n: 7, id: 'sovpadenie', title: 'Совпадение — не причина',
    short: 'Два события рядом ещё не значит, что одно вызвало другое.',
    sounds: '«Летом больше продают мороженого и больше тонут. Значит, мороженое опасно».',
    reply: '«Может, у обоих общая причина — жара?»',
    svg: `<svg width="34" height="34" viewBox="0 0 34 34" fill="none"><circle cx="11" cy="17" r="4.5" stroke="#1C1B18" stroke-width="1.4"/><circle cx="23" cy="17" r="4.5" stroke="#1C1B18" stroke-width="1.4"/><path d="M16 17H18" stroke="#E86120" stroke-width="1.6" stroke-dasharray="2 2"/></svg>`,
  },
  {
    n: 8, id: 'bolshinstvo', title: 'Мнение большинства',
    short: '«Все так считают» вместо довода.',
    sounds: '«Миллионы людей не могут ошибаться».',
    reply: '«Могут. Какие доводы, кроме числа людей?»',
    svg: `<svg width="34" height="34" viewBox="0 0 34 34" fill="none"><circle cx="10" cy="13" r="2.5" stroke="#1C1B18" stroke-width="1.3"/><circle cx="17" cy="11" r="2.8" stroke="#E86120" stroke-width="1.4"/><circle cx="24" cy="13" r="2.5" stroke="#1C1B18" stroke-width="1.3"/><path d="M6 25C7 21 9 20 11 20M13 25C14 20 16 19 17 19C18 19 20 20 21 25M23 20C25 20 27 21 28 25" stroke="#1C1B18" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  },
  {
    n: 9, id: 'dokazatelstvo', title: 'Перекладывание доказательства',
    short: 'Требовать опровергнуть, вместо того чтобы доказать.',
    sounds: '«Докажи, что это не так».',
    reply: '«Доказывает тот, кто утверждает».',
    svg: `<svg width="34" height="34" viewBox="0 0 34 34" fill="none"><path d="M10 19C10 15 13 12 17 12C21 12 24 15 24 19V22H10V19Z" stroke="#1C1B18" stroke-width="1.4" stroke-linejoin="round"/><path d="M24 15H27C28.5 15 29 18 27 19H24M10 17L6 15" stroke="#E86120" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  },
  {
    n: 10, id: 'vyborochnye', title: 'Выборочные факты',
    short: 'Брать только удобное и молчать про остальное.',
    sounds: '«Вот три исследования, которые подтверждают» (а двадцать против — ни слова).',
    reply: '«А что говорят остальные исследования по теме?»',
    svg: `<svg width="34" height="34" viewBox="0 0 34 34" fill="none"><circle cx="15" cy="15" r="7" stroke="#1C1B18" stroke-width="1.4"/><path d="M20.5 20.5L27 27" stroke="#1C1B18" stroke-width="1.6" stroke-linecap="round"/><circle cx="15" cy="15" r="2.2" fill="#E86120"/></svg>`,
  },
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
  // Альманах («Полезное»), Статьи, Правила и Ошибки
  selectedArticleId: 'chuchelo',
  articleBackTo: 'almanac', // almanac | series
  rulesTab: 'rules', // rules | fallacies
  rulesBackTo: 'almanac',
  openFallacyIdx: 0,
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

function openSheet(html, tall = false) {
  sheetContent.classList.toggle('sheet--tall', tall);
  sheetContent.innerHTML = `<div class="sheet__handle"></div>${html}`;
  sheetBackdrop.classList.add('is-open');
}

function closeSheet() {
  sheetBackdrop.classList.remove('is-open');
}

sheetBackdrop.addEventListener('click', (e) => {
  if (e.target === sheetBackdrop) closeSheet();
});

// Плавный переход с диорамы: #bottom-nav САМ плавно морфится из Холма 9 в пилюлю (0 рывков и перерисовок!)
function go(nextScreen) {
  clearTimeout(splashTimer);
  closeSheet();
  const activeDiorama = hostEl.querySelector('.diorama');
  if (activeDiorama && state.screen !== nextScreen) {
    if (activeDiorama.classList.contains('is-exiting')) return;
    activeDiorama.classList.add('is-exiting');

    // Сразу запускаем плавный 950ms GPU-морфинг самого #bottom-nav из Холма 9 в пилюлю меню!
    if (nextScreen !== 'splash' && nextScreen !== 'waiting' && nextScreen !== 'admin') {
      navEl.classList.remove('is-hill-mode', 'is-hidden');
    }

    setTimeout(() => {
      state.screen = nextScreen;
      render();
    }, 820);
  } else {
    state.screen = nextScreen;
    render();
  }
}

// Бумажная диорама: Белый Олимп приварен к вершине широкой светлой горы + бумажные SVG-облака спереди + Холм 9 морфится в меню
function dioramaMarkup({ topHtml, statusHtml, bottomBtnHtml = '' }) {
  return `
    <div class="screen screen--diorama">
      <div class="diorama">
        <div class="diorama__content">${topHtml}</div>

        <!-- Левая и правая стаи птиц (парят и плавно улетают при выходе) -->
        <svg class="diorama__birds diorama__birds--l" viewBox="0 0 96 68" fill="none">
          <path class="bird bird--1" d="M36 14 Q41 9 46 14 Q51 9 56 14 Q51 12 46 16 Q41 12 36 14 Z" fill="#1C1B18"/>
          <path class="bird bird--2" d="M16 26 Q20 22 24 26 Q28 22 32 26 Q28 24 24 28 Q20 24 16 26 Z" fill="#1C1B18"/>
          <path class="bird bird--3" d="M44 28 Q49 24 53 28 Q57 24 62 28 Q57 26 53 30 Q49 26 44 28 Z" fill="#1C1B18"/>
          <path class="bird bird--4" d="M26 42 Q32 37 37 42 Q42 37 48 42 Q42 40 37 44 Q32 40 26 42 Z" fill="#1C1B18"/>
          <path class="bird bird--5" d="M62 40 Q66 37 69 40 Q72 37 76 40 Q72 39 69 42 Q66 39 62 40 Z" fill="#1C1B18"/>
        </svg>

        <svg class="diorama__birds diorama__birds--r" viewBox="0 0 102 62" fill="none">
          <path class="bird bird--2" d="M18 18 Q22 14 26 18 Q30 14 34 18 Q30 16 26 20 Q22 16 18 18 Z" fill="#1C1B18"/>
          <path class="bird bird--1" d="M48 14 Q55 7 61 14 Q67 7 74 14 Q67 11 61 17 Q55 11 48 14 Z" fill="#1C1B18"/>
          <path class="bird bird--4" d="M36 32 Q42 27 47 32 Q52 27 58 32 Q52 30 47 34 Q42 30 36 32 Z" fill="#1C1B18"/>
          <path class="bird bird--3" d="M70 28 Q75 24 79 28 Q83 24 88 28 Q83 26 79 30 Q75 26 70 28 Z" fill="#1C1B18"/>
          <path class="bird bird--5" d="M56 44 Q60 41 64 44 Q68 41 72 44 Q68 43 64 46 Q60 43 56 44 Z" fill="#1C1B18"/>
        </svg>

        <div class="diorama__sun"></div>

        <!-- Рельефные бумажные SVG-облака спереди гор -->
        <svg class="diorama__cloud diorama__cloud--l" viewBox="0 0 112 46" fill="none">
          <defs>
            <linearGradient id="clGradL" x1="56" y1="2" x2="56" y2="44" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FBF6EC"/><stop offset="1" stop-color="#E7DBC4"/>
            </linearGradient>
          </defs>
          <path d="M8 38 C2 38, 2 31, 9 28 C16 25, 25 22, 34 14 C42 6, 51 4, 59 10 C67 16, 76 23, 89 27 C101 30, 108 35, 102 40 C95 44, 72 41, 52 41 C31 41, 15 41, 8 38 Z" fill="url(#clGradL)"/>
        </svg>

        <svg class="diorama__cloud diorama__cloud--r" viewBox="0 0 128 58" fill="none">
          <defs>
            <linearGradient id="clGradR" x1="64" y1="2" x2="64" y2="54" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FBF6EC"/><stop offset="1" stop-color="#E7DBC4"/>
            </linearGradient>
          </defs>
          <path d="M10 44 C2 42, 4 33, 14 29 C24 25, 34 12, 49 7 C61 3, 72 11, 80 19 C89 27, 102 28, 114 33 C124 37, 125 47, 114 51 C100 56, 86 48, 70 46 C52 44, 24 49, 10 44 Z" fill="url(#clGradR)"/>
        </svg>

        <div class="diorama__status">${statusHtml}</div>

        <div class="diorama__hills">
          <!-- Дальние фоновые горы (Дымчатый эвкалипт) -->
          <svg class="hill-layer hill-layer--bg" viewBox="0 0 407 430" fill="none">
            <defs>
              <linearGradient id="bgL" x1="0" y1="20" x2="0" y2="260" gradientUnits="userSpaceOnUse"><stop stop-color="#3A4D45"/><stop offset="1" stop-color="#293831"/></linearGradient>
              <linearGradient id="bgR" x1="0" y1="15" x2="0" y2="260" gradientUnits="userSpaceOnUse"><stop stop-color="#30413A"/><stop offset="1" stop-color="#212D28"/></linearGradient>
            </defs>
            <path d="M-40 220 C-8 145, 22 46, 62 32 C98 20, 134 115, 180 215 L180 430 L-40 430 Z" fill="url(#bgL)"/>
            <path d="M235 215 C278 115, 314 22, 354 32 C390 42, 415 130, 445 220 L445 430 L235 430 Z" fill="url(#bgR)"/>
          </svg>

          <!-- Широкая светлая гора Олимп + Белый храм В ОДНОМ SVG (стоит намертво на вершине!) -->
          <svg class="hill-layer hill-layer--oly" viewBox="0 0 407 496" fill="none">
            <defs>
              <linearGradient id="mBroadWeb" x1="203" y1="68" x2="203" y2="366" gradientUnits="userSpaceOnUse">
                <stop stop-color="#F9F4E8"/><stop offset="0.55" stop-color="#F1E8D4"/><stop offset="1" stop-color="#E2D5B9"/>
              </linearGradient>
              <linearGradient id="tWhiteWeb" x1="54" y1="2" x2="54" y2="66" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FDFBF5"/><stop offset="1" stop-color="#EDE4D1"/>
              </linearGradient>
            </defs>
            <!-- Широкая светлая гора -->
            <path d="M-12 312 C30 268, 70 150, 124 86 C140 74, 154 72, 203 72 C252 72, 266 74, 282 86 C336 150, 376 268, 419 312 L419 496 L-12 496 Z" fill="url(#mBroadWeb)"/>
            <!-- Белый храм Олимпа прямо на плато (y=8..74 -> опирается на гору y=72 без щели!) -->
            <g transform="translate(149.5, 9)">
              <path d="M54 3L100 22H8L54 3Z" fill="url(#tWhiteWeb)"/>
              <path d="M54 8.5L84 20H24L54 8.5Z" fill="#E3D8C2"/>
              <rect x="11" y="22" width="86" height="5" rx="0.5" fill="url(#tWhiteWeb)"/>
              <rect x="17" y="27" width="6.5" height="28" fill="url(#tWhiteWeb)"/>
              <rect x="30.5" y="27" width="6.5" height="28" fill="url(#tWhiteWeb)"/>
              <rect x="44" y="27" width="6.5" height="28" fill="url(#tWhiteWeb)"/>
              <rect x="57.5" y="27" width="6.5" height="28" fill="url(#tWhiteWeb)"/>
              <rect x="71" y="27" width="6.5" height="28" fill="url(#tWhiteWeb)"/>
              <rect x="84.5" y="27" width="6.5" height="28" fill="url(#tWhiteWeb)"/>
              <rect x="9" y="55" width="90" height="5" fill="url(#tWhiteWeb)"/>
              <rect x="4" y="60" width="100" height="6" fill="#E2D6BE"/>
            </g>
          </svg>

          <!-- Средние светлые холмы -->
          <svg class="hill-layer hill-layer--1" viewBox="0 0 407 290" fill="none">
            <defs><linearGradient id="hCreamMid1" x1="0" y1="0" x2="0" y2="290" gradientUnits="userSpaceOnUse"><stop stop-color="#F5EEDC"/><stop offset="1" stop-color="#E0D3B7"/></linearGradient></defs>
            <path d="M0 44 C108 82, 220 128, 407 20 L407 290 L0 290 Z" fill="url(#hCreamMid1)"/>
          </svg>

          <svg class="hill-layer hill-layer--2" viewBox="0 0 407 235" fill="none">
            <defs><linearGradient id="hSandMid" x1="0" y1="0" x2="0" y2="235" gradientUnits="userSpaceOnUse"><stop stop-color="#E7DBC4"/><stop offset="1" stop-color="#D2C2A3"/></linearGradient></defs>
            <path d="M0 120 C125 66, 255 12, 407 32 L407 235 L0 235 Z" fill="url(#hSandMid)"/>
          </svg>

          <!-- Холм 5 · Левый склон (Дымчатый эвкалипт!) -->
          <svg class="hill-layer hill-layer--3" viewBox="0 0 407 195" fill="none">
            <defs><linearGradient id="hEuc5" x1="0" y1="0" x2="0" y2="195" gradientUnits="userSpaceOnUse"><stop stop-color="#33453D"/><stop offset="1" stop-color="#222F29"/></linearGradient></defs>
            <path d="M0 18 C115 48, 215 104, 296 195 L0 195 Z" fill="url(#hEuc5)"/>
          </svg>

          <!-- Светлая передняя лента папируса -->
          <svg class="hill-layer hill-layer--4" viewBox="0 0 407 132" fill="none">
            <defs><linearGradient id="hPapFront" x1="0" y1="0" x2="0" y2="132" gradientUnits="userSpaceOnUse"><stop stop-color="#F6EFE0"/><stop offset="1" stop-color="#E3D6BA"/></linearGradient></defs>
            <path d="M0 48 C98 18, 232 62, 407 18 L407 132 L0 132 Z" fill="url(#hPapFront)"/>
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

  const isDiorama = state.screen === 'splash' || state.screen === 'waiting';
  if (isDiorama) {
    // На диораме #bottom-nav сам принимает форму Холма 9
    navEl.classList.remove('is-hidden');
    navEl.classList.add('is-hill-mode');
  } else if (state.screen === 'admin') {
    navEl.classList.remove('is-hill-mode');
    navEl.classList.add('is-hidden');
  } else {
    navEl.classList.remove('is-hill-mode', 'is-hidden');
  }

  const tabMap = {
    afisha: 'afisha',
    topic: 'afisha',
    booking: 'afisha',
    meeting: 'meeting',
    summary: 'meeting',
    almanac: 'almanac',
    series: 'almanac',
    article: 'almanac',
    rules: 'almanac',
    profile: 'profile',
  };
  const activeTab = tabMap[state.screen] || '';
  navEl.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === activeTab);
  });

  // Поддержка системной кнопки «Назад» в Telegram Mini App
  const tgBack = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.BackButton;
  if (tgBack) {
    if (['article', 'series', 'rules', 'topic', 'booking'].includes(state.screen)) {
      tgBack.show();
    } else {
      tgBack.hide();
    }
  }

  switch (state.screen) {
    case 'splash': renderSplash(); break;
    case 'afisha': renderAfisha(); break;
    case 'topic': renderTopic(); break;
    case 'booking': renderBooking(); break;
    case 'waiting': renderWaiting(); break;
    case 'meeting': renderMeeting(); break;
    case 'summary': renderSummary(); break;
    case 'almanac': renderAlmanac(); break;
    case 'series': renderSeries(); break;
    case 'article': renderArticle(); break;
    case 'rules': renderRules(); break;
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
  }, 3000);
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
        Запись ограничена 14 местами. Отменить участие можно не позднее чем за 24 часа.
      </p>
      <button class="btn-ghost" id="afisha-rules" style="font-size:12.5px;padding-top:6px">Правила клуба →</button>
    </div>
  `;

  document.getElementById('afisha-rules').addEventListener('click', () => openRules('rules', 'afisha'));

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
    <button class="btn-ghost" id="sheet-rules-link" style="font-size:12px;padding:12px 0 4px">
      Записываясь, вы принимаете <span style="color:var(--accent)">правила клуба</span>
    </button>
    <button class="btn-primary" id="sheet-confirm-book" style="margin-top:10px">Понятно, записываюсь</button>
    <button class="btn-ghost" id="sheet-cancel">Вернуться к описанию</button>
  `);

  document.getElementById('sheet-rules-link').addEventListener('click', () => {
    closeSheet();
    openRules('rules', 'topic');
  });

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
      <div class="t-meta">СКОРО НАЧНЁМ</div>
      <div class="diorama__progress"><div class="diorama__progress-fill"></div></div>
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
        <div style="display:flex;align-items:center;gap:12px">
          <button class="link-back" id="live-plan" style="font-size:11.5px;color:var(--muted)">План</button>
          <button class="link-back" id="live-fallacies" style="font-size:11.5px;color:var(--accent)">Ошибки</button>
        </div>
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
  document.getElementById('live-fallacies').addEventListener('click', openFallaciesSheet);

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

// ==========================================================================
// 7. ПОЛЕЗНОЕ · АЛЬМАНАХ КЛУБА (Авторская композиция, Figma 167:2)
// ==========================================================================
function openRules(tab = 'rules', backTo = 'almanac') {
  state.rulesTab = tab;
  state.rulesBackTo = backTo;
  go('rules');
}

function openArticle(id, from = 'almanac') {
  state.selectedArticleId = id;
  state.articleBackTo = from;
  go('article');
}

function renderAlmanac() {
  const list = window.ARTICLES || [];
  const featured = list[0];
  const chapters = list.slice(1, 4); // Главы 2, 3, 4 в книжном оглавлении

  const chaptersHtml = chapters.map((a) => `
    <article class="chapter-row" data-read-article="${a.id}">
      <span class="chapter-row__num">${a.n}</span>
      <div style="flex:1;min-width:0">
        <div class="t-body" style="font-weight:600;color:var(--ink)">${a.title}</div>
        <div class="t-body t-body--muted" style="font-size:12px;line-height:17px;margin-top:2px">${a.short}</div>
      </div>
      <div class="chapter-row__thumb">
        <img class="cover-masked" src="${a.cover}" alt="${a.title}" loading="lazy" />
      </div>
    </article>
  `).join('');

  const archiveHtml = state.archive.length ? `
    <div style="margin-top:22px">
      <div class="t-meta">АРХИВ ИТОГОВ ВСТРЕЧ</div>
      ${state.archive.map((ar) => `
        <div style="padding:12px 0;border-bottom:1px solid var(--rule);cursor:pointer" data-open-summary="1">
          <div class="row-between">
            <span class="t-h2" style="font-size:21px;line-height:25px">${ar.title}</span>
            <span class="t-body t-body--muted" style="font-size:12px;flex-shrink:0">${ar.date.toLowerCase()} →</span>
          </div>
          <p class="t-body t-body--muted" style="font-size:12.5px;line-height:18px;margin-top:5px">${ar.summary}</p>
        </div>
      `).join('')}
    </div>
  ` : '';

  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:112px">
      <div class="t-meta" style="text-align:center">АЛЬМАНАХ КЛУБА · ВЫПУСК I</div>
      <h1 class="t-h1" style="text-align:center;margin-top:4px">Полезное</h1>
      <div class="rule rule--strong" style="margin:14px 0 0"></div>

      <!-- Светлая объёмная бумажная панель (без зелёного фона!): Правила и Шпаргалка -->
      <div class="reaction-bar reaction-bar--two" role="group" aria-label="Правила и шпаргалка">
        <button class="reaction-btn" id="alm-open-rules">
          <span class="reaction-btn__title">Правила клуба</span>
          <span class="reaction-btn__sub">чат и встреча · 10 пунктов</span>
        </button>
        <button class="reaction-btn is-active" id="alm-open-fallacies">
          <span class="reaction-btn__title">Шпаргалка</span>
          <span class="reaction-btn__sub">10 ошибок в споре</span>
        </button>
      </div>

      ${featured ? `
        <article class="almanac-spotlight" data-read-article="${featured.id}">
          <div class="almanac-spotlight__thumb">
            <img class="cover-masked" src="${featured.cover}" alt="${featured.title}" />
          </div>
          <div class="almanac-spotlight__body">
            <div class="t-meta t-meta--accent">РАЗБОР НЕДЕЛИ · ${featured.min} МИН</div>
            <h2 class="t-h2" style="margin-top:6px">${featured.title}</h2>
            <p class="t-body t-body--muted" style="font-size:12.5px;line-height:18px;margin-top:8px">
              Почему мы спорим с карикатурой на чужую мысль, а не с ней самой.
            </p>
            <div style="font-size:12.5px;font-weight:600;color:var(--accent);margin-top:10px">Читать разбор →</div>
          </div>
        </article>
      ` : ''}

      <div class="rule" style="margin:22px 0 18px"></div>

      <div class="row-between">
        <span class="t-meta">СЕРИЯ · ЛОГИЧЕСКИЕ ОШИБКИ</span>
        <button class="link-back" id="alm-all-series" style="color:var(--accent);font-size:12px">Все ${list.length} →</button>
      </div>

      <div style="margin-top:4px">${chaptersHtml}</div>

      ${archiveHtml}
    </div>
  `;

  document.getElementById('alm-open-rules').addEventListener('click', () => openRules('rules', 'almanac'));
  document.getElementById('alm-open-fallacies').addEventListener('click', () => openRules('fallacies', 'almanac'));
  document.getElementById('alm-all-series').addEventListener('click', () => go('series'));

  hostEl.querySelectorAll('[data-read-article]').forEach((el) => {
    el.addEventListener('click', () => openArticle(el.dataset.readArticle, 'almanac'));
  });
  hostEl.querySelectorAll('[data-open-summary]').forEach((el) => {
    el.addEventListener('click', () => go('summary'));
  });
}

// 7б. Полный список серии (10 разборов)
function renderSeries() {
  const list = window.ARTICLES || [];
  const rows = list.map((a) => `
    <article class="chapter-row" data-read-article="${a.id}">
      <span class="chapter-row__num">${a.n}</span>
      <div style="flex:1;min-width:0">
        <div class="t-body" style="font-weight:600;color:var(--ink)">${a.title}</div>
        <div class="t-body t-body--muted" style="font-size:12px;line-height:17px;margin-top:2px">${a.short}</div>
      </div>
      <div class="chapter-row__thumb">
        <img class="cover-masked" src="${a.cover}" alt="${a.title}" loading="lazy" />
      </div>
    </article>
  `).join('');

  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:112px">
      <button class="link-back" id="series-back" style="min-height:44px">← Полезное</button>
      <div class="t-meta t-meta--accent" style="margin-top:2px">СЕРИЯ · ${list.length} РАЗБОРОВ</div>
      <h1 class="t-h1" style="margin-top:6px">Логические ошибки</h1>
      <div class="rule rule--strong" style="margin-bottom:4px"></div>
      ${rows}
    </div>
  `;

  document.getElementById('series-back').addEventListener('click', () => go('almanac'));
  hostEl.querySelectorAll('[data-read-article]').forEach((el) => {
    el.addEventListener('click', () => openArticle(el.dataset.readArticle, 'series'));
  });
}

// 7в. Статья (газетная полоса)
function renderArticle() {
  const list = window.ARTICLES || [];
  const idx = Math.max(0, list.findIndex((a) => a.id === state.selectedArticleId));
  const a = list[idx] || list[0];
  if (!a) return;
  const next = list[idx + 1] || null;
  const whyParagraphs = a.why.split('\n\n').map((p) => `<p>${p}</p>`).join('');
  const spotItems = (a.spot || []).map((s) => `<li>${s}</li>`).join('');

  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:112px">
      <div class="row-between">
        <button class="link-back" id="art-back" style="min-height:44px">
          ← ${state.articleBackTo === 'series' ? 'Вся серия' : 'Полезное'}
        </button>
        <span class="t-meta">${a.min} МИН · ${a.n} ИЗ ${list.length}</span>
      </div>

      <div class="article-cover">
        <img class="cover-masked" src="${a.cover}" alt="${a.title}" />
      </div>

      <div class="t-meta t-meta--accent" style="text-align:center">${a.series.toUpperCase()}</div>
      <h1 class="t-h1" style="text-align:center;margin-top:8px">${a.title}</h1>
      <p class="article-lead">${a.essence}</p>

      <div class="rule" style="margin:24px 0"></div>

      <h2 class="t-h3">Как это выглядит</h2>
      <div class="article-dialog">
        <div>
          <div class="t-meta">СКАЗАЛИ · ${a.said[0].toUpperCase()}</div>
          <div class="article-quote">«${a.said[1]}»</div>
        </div>
        <div>
          <div class="t-meta t-meta--accent">УСЛЫШАЛИ · ${a.heard[0].toUpperCase()}</div>
          <div class="article-quote">«${a.heard[1]}»</div>
        </div>
      </div>

      <section class="article-section">
        <h2 class="t-h3">Почему это работает</h2>
        ${whyParagraphs}
      </section>

      <section class="article-section">
        <h2 class="t-h3">Как заметить</h2>
        <ul class="article-list">${spotItems}</ul>
      </section>

      <section class="article-section">
        <h2 class="t-h3">Что делать на встрече</h2>
        <p>${a.tip}</p>
        <div class="article-answer">
          <div class="t-meta t-meta--accent">ЧТО ОТВЕТИТЬ</div>
          <p style="margin-top:6px;font-weight:500;color:var(--ink)">«${a.answer}»</p>
        </div>
      </section>

      <div class="rule" style="margin:26px 0 18px"></div>

      ${next ? `
        <button class="article-next" id="art-next">
          <div>
            <div class="t-meta">ДАЛЬШЕ · ${next.n} ИЗ ${list.length}</div>
            <div class="t-h3" style="margin-top:4px">${next.title} →</div>
          </div>
          <div class="article-next__thumb">
            <img class="cover-masked" src="${next.cover}" alt="${next.title}" />
          </div>
        </button>
      ` : `
        <button class="article-next" id="art-all-series">
          <div>
            <div class="t-meta t-meta--accent">КОНЕЦ СЕРИИ</div>
            <div class="t-h3" style="margin-top:4px">Вся серия →</div>
          </div>
        </button>
      `}
    </div>
  `;

  document.getElementById('art-back').addEventListener('click', () => go(state.articleBackTo === 'series' ? 'series' : 'almanac'));
  const nextBtn = document.getElementById('art-next');
  if (nextBtn && next) {
    nextBtn.addEventListener('click', () => openArticle(next.id, state.articleBackTo));
  }
  const endBtn = document.getElementById('art-all-series');
  if (endBtn) endBtn.addEventListener('click', () => go('series'));
}

// ==========================================================================
// 8. КАК МЫ СПОРИМ · ПРАВИЛА | ОШИБКИ (Переключатель 44px в Дымчатом эвкалипте)
// ==========================================================================
function fallacyListMarkup(openIdx) {
  return FALLACIES.map((f, i) => {
    const isOpen = i === openIdx;
    return `
      <div class="fallacy-item ${isOpen ? 'is-open' : ''}" data-fallacy-idx="${i}">
        <button class="fallacy-trigger" type="button">
          <div class="fallacy-icon">${f.svg}</div>
          <div style="flex:1;min-width:0">
            <div class="t-body" style="font-weight:600;color:var(--ink)">${f.n}. ${f.title}</div>
            <div class="t-body t-body--muted" style="font-size:12.5px;line-height:17px;margin-top:2px">${f.short}</div>
          </div>
          <span style="font-size:17px;color:${isOpen ? 'var(--accent)' : 'var(--muted-light)'};padding-top:1px">${isOpen ? '−' : '+'}</span>
        </button>
        <div class="fallacy-panel">
          <div class="fallacy-panel__inner">
            <div class="fallacy-detail">
              <div>
                <div class="t-meta">КАК ЗВУЧИТ</div>
                <div class="t-body" style="font-size:13px;line-height:19px;margin-top:3px">${f.sounds}</div>
              </div>
              <div>
                <div class="t-meta t-meta--accent">КАК ОТВЕТИТЬ</div>
                <div class="t-body" style="font-size:13px;line-height:19px;font-weight:500;color:var(--ink);margin-top:3px">${f.reply}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function bindFallacyAccordion(container, onToggle) {
  container.querySelectorAll('[data-fallacy-idx]').forEach((el) => {
    el.querySelector('.fallacy-trigger').addEventListener('click', () => {
      const idx = Number(el.dataset.fallacyIdx);
      onToggle(idx);
    });
  });
}

function renderRules() {
  const isRules = state.rulesTab === 'rules';
  const rulesHtml = `
    <div class="t-meta">В ЧАТЕ</div>
    <div class="rule" style="margin:8px 0 6px"></div>
    ${RULES.chat.map((r) => `
      <div class="rule-item">
        <div class="rule-item__title">${r.n}. ${r.title}</div>
        <div class="rule-item__desc">
          ${r.linkToFallacies
            ? `<button class="link-back" id="rule-to-fallacies" style="color:var(--accent);font-size:13px;padding:0">${r.desc} →</button>`
            : r.desc}
        </div>
      </div>
    `).join('')}

    <div class="t-meta" style="margin-top:18px">НА ВСТРЕЧЕ</div>
    <div class="rule" style="margin:8px 0 6px"></div>
    ${RULES.meeting.map((r) => `
      <div class="rule-item">
        <div class="rule-item__title">${r.n}. ${r.title}</div>
        <div class="rule-item__desc">${r.desc}</div>
      </div>
    `).join('')}

    <div class="rule" style="margin:18px 0 12px"></div>
    <p class="t-body t-body--muted" style="font-size:12px;text-align:center">${RULES.footer}</p>
  `;

  const fallaciesHtml = `
    <p class="t-body t-body--muted" style="font-size:13px;line-height:19px">
      Ошибка в рассуждении не делает человека плохим. Она просто не делает его довод верным.
    </p>
    <div class="rule" style="margin:14px 0 0"></div>
    <div id="fallacies-list">${fallacyListMarkup(state.openFallacyIdx)}</div>
  `;

  hostEl.innerHTML = `
    <div class="screen" style="padding-bottom:112px">
      <button class="link-back" id="rules-back" style="min-height:44px">← Назад</button>
      <h1 class="t-h1" style="margin-top:2px">Как мы спорим</h1>

      <div class="segmented">
        <button class="segmented__btn ${isRules ? 'is-active' : ''}" data-rseg="rules">Правила</button>
        <button class="segmented__btn ${!isRules ? 'is-active' : ''}" data-rseg="fallacies">Ошибки</button>
      </div>

      ${isRules ? rulesHtml : fallaciesHtml}
    </div>
  `;

  document.getElementById('rules-back').addEventListener('click', () => go(state.rulesBackTo || 'almanac'));
  hostEl.querySelectorAll('[data-rseg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.rulesTab = btn.dataset.rseg;
      render();
    });
  });
  const toF = document.getElementById('rule-to-fallacies');
  if (toF) toF.addEventListener('click', () => { state.rulesTab = 'fallacies'; render(); });

  const fList = document.getElementById('fallacies-list');
  if (fList) {
    bindFallacyAccordion(fList, (idx) => {
      state.openFallacyIdx = state.openFallacyIdx === idx ? -1 : idx;
      fList.innerHTML = fallacyListMarkup(state.openFallacyIdx);
      bindFallacyAccordion(fList, (nextIdx) => {
        state.openFallacyIdx = state.openFallacyIdx === nextIdx ? -1 : nextIdx;
        render();
      });
    });
  }
}

// Лист «Ошибки» поверх живой встречи (до 80% высоты, таймер виден сверху!)
function openFallaciesSheet() {
  let sheetOpenIdx = 0;
  const draw = () => {
    openSheet(`
      <div class="row-between">
        <h2 class="t-h2">Как мы спорим</h2>
        <button class="link-back" id="close-fsheet" style="min-height:44px">Закрыть</button>
      </div>
      <div class="segmented" style="margin:10px 0 12px">
        <button class="segmented__btn" id="fsheet-to-rules">Правила</button>
        <button class="segmented__btn is-active">Ошибки</button>
      </div>
      <p class="t-body t-body--muted" style="font-size:12.5px;line-height:18px;margin-bottom:10px">
        Ошибка в рассуждении не делает человека плохим. Она просто не делает его довод верным.
      </p>
      <div class="rule" style="margin:0"></div>
      <div id="fsheet-list">${fallacyListMarkup(sheetOpenIdx)}</div>
    `, true);
    document.getElementById('close-fsheet').addEventListener('click', closeSheet);
    document.getElementById('fsheet-to-rules').addEventListener('click', () => {
      closeSheet();
      openRules('rules', 'meeting');
    });
    const listEl = document.getElementById('fsheet-list');
    bindFallacyAccordion(listEl, (idx) => {
      sheetOpenIdx = sheetOpenIdx === idx ? -1 : idx;
      draw();
    });
  };
  draw();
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
      <div class="queue-row" id="profile-rules-row" style="cursor:pointer;padding:10px 0 14px">
        <span class="t-body" style="font-weight:600;color:var(--ink)">Как мы спорим</span>
        <span class="t-body" style="font-size:12.5px;font-weight:500;color:var(--accent)">Правила и ошибки →</span>
      </div>

      <div class="t-meta" style="margin-top:16px">МОИ БЛИЖАЙШИЕ ЗАПИСИ (${myBookings.length})</div>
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

  document.getElementById('profile-rules-row').addEventListener('click', () => openRules('rules', 'profile'));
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

// Поддержка системной кнопки «Назад» в Telegram Mini App
if (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.BackButton) {
  window.Telegram.WebApp.BackButton.onClick(() => {
    if (state.screen === 'article') go(state.articleBackTo === 'series' ? 'series' : 'almanac');
    else if (state.screen === 'series') go('almanac');
    else if (state.screen === 'rules') go(state.rulesBackTo || 'almanac');
    else if (state.screen === 'topic' || state.screen === 'booking') go('afisha');
  });
}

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
