/* ===== ДАННЫЕ ===== */

const TRILOGY = [
  {
    title: "Часть I · «Манас»",
    text: "Центральная часть эпоса. Рассказывает о рождении Манаса, его детстве, объединении кыргызских родов и Великом походе. Манас предстаёт как защитник народа и символ единства.",
    points: [
      "Герой: Манас, предводитель кыргызов",
      "Ближайшие соратники: Бакай, Алмамбет, Чубак и сорок витязей",
      "Главная тема: единство народа и защита земли"
    ]
  },
  {
    title: "Часть II · «Семетей»",
    text: "Повествует о сыне Манаса. После гибели отца Семетей растёт, возвращается к своему народу и продолжает его дело, восстанавливая справедливость.",
    points: [
      "Герой: Семетей, сын Манаса и Каныкей",
      "Главная тема: верность отцовскому наследию",
      "Мать Каныкей оберегает сына"
    ]
  },
  {
    title: "Часть III · «Сейтек»",
    text: "Посвящена внуку Манаса. Сейтек завершает трилогию: он наследует славу рода и продолжает борьбу за свободу и единство народа.",
    points: [
      "Герой: Сейтек, сын Семетея",
      "Главная тема: преемственность поколений",
      "Завершает историю рода Манаса"
    ]
  }
];

const HEROES = [
  {
    id: "manas", letter: "М", name: "Манас", role: "Великий хан · Объединитель",
    stats: { "Сила": 100, "Мудрость": 80, "Верность": 95, "Хитрость": 60 },
    bio: "Главный герой эпоса. Рождается у Джакыпа после долгих лет без детей и с детства выделяется силой и отвагой. Собирает кыргызские роды воедино и становится их предводителем.",
    facts: ["Символ единства кыргызского народа", "Ведёт войско в Великий поход", "Его имя носят аэропорт, университет и проспекты"]
  },
  {
    id: "kanykei", letter: "К", name: "Каныкей", role: "Мудрая жена · Хранительница",
    stats: { "Сила": 55, "Мудрость": 98, "Верность": 100, "Хитрость": 85 },
    bio: "Жена Манаса. Умная и проницательная, она не раз даёт мужу верный совет. Образ Каныкей считается идеалом мудрой и верной женщины.",
    facts: ["Мать Семетея", "Оберегает сына после гибели Манаса", "Мавзолей в Таласской долине связывают с её именем"]
  },
  {
    id: "bakai", letter: "Б", name: "Бакай", role: "Мудрый советник",
    stats: { "Сила": 60, "Мудрость": 100, "Верность": 98, "Хитрость": 80 },
    bio: "Ближайший советник и опора Манаса. К его слову прислушиваются в самые трудные моменты. Воплощение мудрости и спокойствия.",
    facts: ["Правая рука Манаса в делах народа", "Образ разумного старейшины", "Его слово весомо для всех витязей"]
  },
  {
    id: "almambet", letter: "А", name: "Алмамбет", role: "Воин · Стратег",
    stats: { "Сила": 92, "Мудрость": 78, "Верность": 90, "Хитрость": 88 },
    bio: "Прославленный воин и стратег, ставший одним из ближайших соратников Манаса. Известен храбростью, находчивостью и преданностью новому предводителю.",
    facts: ["Один из самых сильных соратников", "Умеет побеждать не только силой, но и умом", "Верно служит Манасу в походах"]
  },
  {
    id: "chubak", letter: "Ч", name: "Чубак", role: "Витязь · Страж",
    stats: { "Сила": 88, "Мудрость": 70, "Верность": 92, "Хитрость": 72 },
    bio: "Один из сорока витязей (кырк чоро), верный товарищ Манаса. Всегда рядом в бою и в трудный час.",
    facts: ["Входит в дружину Манаса", "Образец боевого братства", "Участвует в походах героя"]
  },
  {
    id: "akkula", letter: "🐎", name: "Аккула", role: "Боевой конь",
    stats: { "Сила": 90, "Мудрость": 65, "Верность": 100, "Хитрость": 70 },
    bio: "Верный боевой конь Манаса. В эпосе конь — не просто транспорт, а друг и соратник героя, разделяющий с ним все испытания.",
    facts: ["Постоянный спутник Манаса", "Символ верности и скорости", "Конь занимает особое место в кыргызской культуре"]
  },
  {
    id: "semetei", letter: "С", name: "Семетей", role: "Сын Манаса",
    stats: { "Сила": 90, "Мудрость": 82, "Верность": 88, "Хитрость": 78 },
    bio: "Герой второй части трилогии. Растёт без отца, но возвращается к своему народу и продолжает дело Манаса.",
    facts: ["Сын Манаса и Каныкей", "Продолжает дело отца", "Главный герой части «Семетей»"]
  },
  {
    id: "seitek", letter: "Т", name: "Сейтек", role: "Внук Манаса",
    stats: { "Сила": 85, "Мудрость": 85, "Верность": 90, "Хитрость": 80 },
    bio: "Герой третьей части трилогии, сын Семетея. Наследует славу деда и отца и завершает историю рода.",
    facts: ["Третье поколение героев", "Завершает трилогию", "Хранит наследие предков"]
  }
];

const QUEST = [
  { t: "Долгожданное рождение", d: "Отец Манаса, Джакып, долго не имел детей. Рождение сына становится великим событием." },
  { t: "Рост богатыря", d: "С детства Манас поражает силой, смелостью и решительностью. Вокруг него собираются верные друзья." },
  { t: "Объединение родов", d: "Манас собирает кыргызские роды и становится их общим предводителем. Рядом с ним сорок витязей." },
  { t: "Великий поход", d: "Манас ведёт войско в Великий поход (Чоң казат) против врагов своего народа." },
  { t: "Гибель героя", d: "В походе Манас получает тяжёлое ранение и погибает. Его дело продолжают сын и внук." }
];

const QUIZ = [
  { q: "Сколько частей входит в трилогию «Манас»?", a: ["Две", "Три", "Пять", "Семь"], c: 1, e: "Трилогия: «Манас», «Семетей» и «Сейтек»." },
  { q: "Как называют сказителей, исполняющих эпос «Манас»?", a: ["Акыны", "Ашугы", "Манасчы", "Бакши"], c: 2, e: "Манасчы — исполнители эпоса «Манас»." },
  { q: "В каком году «Манас» внесён в список нематериального наследия ЮНЕСКО?", a: ["1995", "2003", "2013", "2021"], c: 2, e: "В 2013 году эпос попал в Репрезентативный список ЮНЕСКО." },
  { q: "Как зовут жену Манаса?", a: ["Каныкей", "Айчурек", "Бермет", "Курманбек"], c: 0, e: "Каныкей — мудрая жена Манаса и мать Семетея." },
  { q: "Как называется поход, в который Манас ведёт войско?", a: ["Малый набег", "Великий поход (Чоң казат)", "Поход на юг", "Путь предков"], c: 1, e: "Чоң казат переводят как «Великий поход»." },
  { q: "Кто из этих людей — знаменитый манасчы?", a: ["Саякбай Каралаев", "Чингиз Айтматов", "Токтогул Сатылганов", "Курманжан Датка"], c: 0, e: "Саякбай Каралаев исполнил самый полный вариант эпоса." },
  { q: "Кто был мудрым советником Манаса?", a: ["Чубак", "Алмамбет", "Бакай", "Семетей"], c: 2, e: "Бакай — советник и опора Манаса." },
  { q: "Чьё имя носит главный международный аэропорт Кыргызстана?", a: ["Манас", "Семетей", "Алмамбет", "Бакай"], c: 0, e: "Международный аэропорт «Манас» находится рядом с Бишкеком." },
  { q: "Сколько витязей составляли дружину Манаса?", a: ["Семь", "Двенадцать", "Сорок", "Сто"], c: 2, e: "Кырк чоро — «сорок витязей»." }
];

/* ===== ЭЛЕМЕНТЫ ===== */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* ===== XP / УРОВЕНЬ ===== */
function updateXP() {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  const p = max > 0 ? Math.min(1, h.scrollTop / max) : 0;
  $("#xpFill").style.width = (p * 100).toFixed(1) + "%";
  $("#lvl").textContent = 1 + Math.min(6, Math.floor(p * 7));
}
window.addEventListener("scroll", updateXP, { passive: true });
updateXP();

/* ===== REVEAL ===== */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      e.target.querySelectorAll(".meter i").forEach((m) => (m.style.width = m.dataset.w + "%"));
    }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => io.observe(el));

/* ===== СЧЁТЧИКИ ===== */
function countUp(el) {
  const target = +el.dataset.count;
  const dur = 1400;
  const start = performance.now();
  function step(now) {
    const t = Math.min(1, (now - start) / dur);
    const v = Math.round(target * (1 - Math.pow(1 - t, 3)));
    el.textContent = v.toLocaleString("ru-RU");
    if (t < 1) requestAnimationFrame(step);
    else if (target === 500000) el.textContent = "500 000+";
    else if (target === 2013) el.textContent = "2013";
  }
  requestAnimationFrame(step);
}
const io2 = new IntersectionObserver((entries, obs) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { countUp(e.target); obs.unobserve(e.target); }
  });
}, { threshold: 0.6 });
$$("[data-count]").forEach((el) => io2.observe(el));

/* ===== ТРИЛОГИЯ ===== */
function showTab(i) {
  const t = TRILOGY[i];
  $("#tabBody").innerHTML =
    `<h3>${t.title}</h3><p>${t.text}</p><ul>${t.points.map((p) => `<li>${p}</li>`).join("")}</ul>`;
  $$(".tab").forEach((b) => b.classList.toggle("active", +b.dataset.tab === i));
}
$$(".tab").forEach((b) => b.addEventListener("click", () => showTab(+b.dataset.tab)));
showTab(0);

/* ===== КАРТОЧКИ ГЕРОЕВ ===== */
function statsHTML(stats) {
  return Object.entries(stats).map(([k, v]) =>
    `<div class="stat-row"><span>${k}</span><div class="meter"><i data-w="${v}"></i></div></div>`
  ).join("");
}
$("#cards").innerHTML = HEROES.map((h) => `
  <article class="card" data-id="${h.id}" tabindex="0" role="button" aria-label="Открыть досье: ${h.name}">
    <div class="badge">${h.letter}</div>
    <h3>${h.name}</h3>
    <div class="role">${h.role}</div>
    ${statsHTML(h.stats)}
  </article>`).join("");

function openHero(id) {
  const h = HEROES.find((x) => x.id === id);
  $("#modalContent").innerHTML = `
    <div class="badge">${h.letter}</div>
    <h3>${h.name}</h3>
    <div class="role">${h.role}</div>
    <p>${h.bio}</p>
    <ul class="facts">${h.facts.map((f) => `<li>${f}</li>`).join("")}</ul>
    ${statsHTML(h.stats)}`;
  $("#modal").hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => $$("#modalContent .meter i").forEach((m) => (m.style.width = m.dataset.w + "%")));
}
function closeHero() {
  $("#modal").hidden = true;
  document.body.style.overflow = "";
}
$$(".card").forEach((c) => {
  c.addEventListener("click", () => openHero(c.dataset.id));
  c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openHero(c.dataset.id); } });
});
$("#closeModal").addEventListener("click", closeHero);
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeHero(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeHero(); });

/* ===== ТАЙМЛАЙН ===== */
$("#timeline").innerHTML = QUEST.map((s, i) =>
  `<li data-n="${i + 1}"><h3>${s.t}</h3><p>${s.d}</p></li>`).join("");

/* ===== ВИКТОРИНА ===== */
let qi = 0, lives = 3, score = 0, locked = false;

function renderHearts() {
  $("#hearts").textContent = "❤".repeat(lives) + "🖤".repeat(3 - lives);
}
function renderQuestion() {
  const item = QUIZ[qi];
  locked = false;
  $("#qcount").textContent = `Вопрос ${qi + 1} из ${QUIZ.length}`;
  $("#qtext").textContent = item.q;
  $("#feedback").textContent = "";
  $("#nextBtn").hidden = true;
  renderHearts();
  $("#answers").innerHTML = item.a.map((t, i) => `<button class="ans" data-i="${i}">${t}</button>`).join("");
  $$(".ans").forEach((b) => b.addEventListener("click", () => answer(+b.dataset.i)));
}
function answer(i) {
  if (locked) return;
  locked = true;
  const item = QUIZ[qi];
  const btns = $$(".ans");
  btns.forEach((b) => (b.disabled = true));
  btns[item.c].classList.add("correct");
  if (i === item.c) {
    score++;
    $("#feedback").textContent = "✔ Верно! " + item.e;
  } else {
    btns[i].classList.add("wrong");
    lives--;
    renderHearts();
    $("#feedback").textContent = "✘ Не совсем. " + item.e;
  }
  const btn = $("#nextBtn");
  btn.hidden = false;
  btn.textContent = lives === 0 || qi === QUIZ.length - 1 ? "Результат ▶" : "Дальше ▶";
}
function rank() {
  const p = score / QUIZ.length;
  if (p === 1) return "Манасчы (знаток эпоса)";
  if (p >= 0.75) return "Витязь";
  if (p >= 0.5) return "Воин";
  return "Новобранец";
}
function finish() {
  const dead = lives === 0;
  $("#quiz-box").innerHTML = `
    <div class="result">
      <h3>${dead ? "Герой пал в бою" : "Испытание пройдено!"}</h3>
      <p>Правильных ответов: <b>${score} из ${QUIZ.length}</b></p>
      <p>Твой ранг: <b>${rank()}</b></p>
      <button class="btn small" id="again">Попробовать снова</button>
    </div>`;
  $("#again").addEventListener("click", resetQuiz);
}
function resetQuiz() {
  qi = 0; lives = 3; score = 0;
  $("#quiz-box").innerHTML = `
    <div class="quiz-top"><div class="hearts" id="hearts"></div><div class="qcount" id="qcount"></div></div>
    <h3 id="qtext"></h3>
    <div class="answers" id="answers"></div>
    <p class="feedback" id="feedback"></p>
    <button class="btn small" id="nextBtn" hidden>Дальше ▶</button>`;
  bindNext();
  renderQuestion();
}
function bindNext() {
  $("#nextBtn").addEventListener("click", () => {
    if (lives === 0 || qi === QUIZ.length - 1) return finish();
    qi++;
    renderQuestion();
  });
}
bindNext();
renderQuestion();
