/* =====================================================================
   CHRISTMAS JEOPARDY — «Своя игра» для урока английского
   ---------------------------------------------------------------------
   ЗАМЕНИТЕ ФОТО — все заглушки собраны здесь и в style.css:
   1) icon  — маленькая картинка в шапке категории (необязательно)
   2) image — картинка к конкретному вопросу (необязательно)

   Впишите путь к файлу, например:
       icon:  "images/art.png"
       image: "images/dickens.jpg"

   Сами файлы положите в папку images рядом с index.html.
   Пока строка пустая ("") — на странице видна заглушка с подписью.
   --------------------------------------------------------------------- */

// -------------------------- ДАННЫЕ ИГРЫ -----------------------------

const CATEGORIES = [
  {
    name: "Art",
    icon: "images/1.png",   // ЗАМЕНИТЕ ФОТО: например "images/art.png"
    questions: [
      { value: 100, q: "Who wrote «A Christmas Carol»?", a: "Charles Dickens", image: "images/11.png" },
      // ВНИМАНИЕ: ответ не читался в презентации — поставлен стандартный, проверьте по слайду
      { value: 200, q: "What popular Christmas song was written for Thanksgiving?", a: "«Jingle Bells»", image: "images/11.png" },
      { value: 300, q: "What songs are sung at Christmas?", a: "Carols", image: "images/11.png" },
      // ВНИМАНИЕ: ответ не читался в презентации — поставлен стандартный, проверьте по слайду
      { value: 400, q: "What is the biggest selling Christmas single of all time?", a: "«White Christmas»", image: "images/11.png" },
      { value: 500, q: "What carol contains the words «Fa-la-la-la-la-la-la-la-la»?", a: "«Deck the Halls»", image: "images/11.png" }
    ]
  },
  {
    name: "Names",
    icon: "images/2.png",   // ЗАМЕНИТЕ ФОТО: например "images/names.png"
    questions: [
      // ВНИМАНИЕ: ответ не читался в презентации — проверьте по слайду
      { value: 100, q: "What is Santa called in England?", a: "Father Christmas", image: "images/12.png" },
      { value: 200, q: "What was Scrooge's first name?", a: "Ebenezer", image: "images/12.png" },
      { value: 300, q: "Name three reindeer whose names begin with a «D».", a: "Dasher, Dancer, Donner", image: "images/12.png" },
      { value: 400, q: "What is the name of Santa's wife?", a: "Mary", image: "images/12.png" },
      { value: 500, q: "Give the names of Santa's reindeer.", a: "Donner, Blitzen, Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Rudolph", image: "images/12.png" }
    ]
  },
  {
    name: "Santa",
    icon: "images/3.png",   // ЗАМЕНИТЕ ФОТО: например "images/santa.png"
    questions: [
      // ВНИМАНИЕ: ответ не читался в презентации — проверьте по слайду
      { value: 100, q: "What is the colour of Santa's boots?", a: "Black", image: "images/13.png" },
      { value: 200, q: "What does Santa carry the toys in?", a: "A sack", image: "images/13.png" },
      { value: 300, q: "How many reindeer has Santa got in front of the sleigh?", a: "Nine", image: "images/13.png" },
      { value: 400, q: "What is Santa's lead reindeer called?", a: "Rudolph", image: "images/13.png" },
      { value: 500, q: "What snack is often left out for Santa?", a: "Cookies", image: "images/13.png" }
    ]
  },
  {
    name: "Decorations",
    icon: "images/4.png",   // ЗАМЕНИТЕ ФОТО: например "images/decorations.png"
    questions: [
      { value: 100, q: "After red and green, what are the two most popular Christmas colours?", a: "Silver and gold", image: "images/14.png" },
      { value: 200, q: "What do most elves wear on the tips of their shoes?", a: "Bells", image: "images/14.png" },
      { value: 300, q: "What glittery bits of metal are hung on a Christmas tree?", a: "Tinsel", image: "images/14.png" },
      { value: 400, q: "What plant with red berries is used for decorations?", a: "Holly", image: "images/14.png" },
      { value: 500, q: "What red-blooming Christmas plant originates from Mexico?", a: "Poinsettia", image: "images/14.png" }
    ]
  },
  {
    name: "Customs and Traditions",
    icon: "images/5.png",   // ЗАМЕНИТЕ ФОТО: например "images/customs.png"
    questions: [
      { value: 100, q: "How many doors has an English Christmas calendar got?", a: "25", image: "images/15.png" },
      { value: 200, q: "What two words are normally pre-printed on gift tags?", a: "To / From", image: "images/15.png" },
      { value: 300, q: "Traditionally, does the oldest or the youngest family member open the first present?", a: "The youngest", image: "images/15.png" },
      { value: 400, q: "What is on the dinner table in Buckingham Palace every Christmas?", a: "Swan", image: "images/15.png" },
      { value: 500, q: "What is the most popular top on the Christmas tree?", a: "Angel", image: "images/15.png" }
    ]
  }
];

// Названия команд: переименуйте или добавьте свои строки через запятую.
const TEAMS = ["Команда 1", "Команда 2"];

// ------------------------- СОСТОЯНИЕ ИГРЫ ---------------------------

let scores = TEAMS.map(() => 0);
const used = new Set();   // ключи открытых вопросов: "категория-строка"
let current = null;       // { c, r } — текущий вопрос

// ----------------------------- СЧЁТ ---------------------------------

function renderScoreboard() {
  const sb = document.getElementById("scoreboard");
  sb.innerHTML = "";
  TEAMS.forEach((name, i) => {
    const card = document.createElement("div");
    card.className = "team";
    const label = document.createElement("div");
    label.className = "team-name";
    label.textContent = name;
    const score = document.createElement("div");
    score.className = "team-score";
    score.id = "score-" + i;
    score.textContent = scores[i];
    card.append(label, score);
    sb.appendChild(card);
  });
}

function updateScores() {
  TEAMS.forEach((_, i) => {
    document.getElementById("score-" + i).textContent = scores[i];
  });
}

// ----------------------------- ТАБЛО --------------------------------

function renderBoard() {
  const board = document.getElementById("board");
  board.innerHTML = "";

  // шапка из категорий
  CATEGORIES.forEach((cat) => {
    const head = document.createElement("div");
    head.className = "cell category";

    const photo = document.createElement("div");
    photo.className = "cat-photo";
    if (cat.icon) {
      const img = document.createElement("img");
      img.src = cat.icon;
      img.alt = cat.name;
      img.addEventListener("error", () => {
        img.remove();
        photo.classList.add("no-photo");
        photo.textContent = "фото";
      });
      photo.appendChild(img);
    } else {
      photo.classList.add("no-photo");
      photo.textContent = "фото";
    }

    const label = document.createElement("span");
    label.className = "cat-name";
    label.textContent = cat.name;
    head.append(photo, label);
    board.appendChild(head);
  });

  // строки с очками
  for (let r = 0; r < 5; r++) {
    CATEGORIES.forEach((cat, c) => {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cell value";
      cell.textContent = cat.questions[r].value;
      cell.dataset.cell = c + "-" + r;
      if (used.has(cell.dataset.cell)) cell.disabled = true;
      cell.addEventListener("click", () => openQuestion(c, r));
      board.appendChild(cell);
    });
  }
}

// --------------------------- ВОПРОС ---------------------------------

const questionModal = document.getElementById("question-modal");

function showImagePlaceholder(box, noteText) {
  box.classList.add("placeholder");
  box.innerHTML = "";
  const mark = document.createElement("b");
  mark.textContent = "ФОТО";
  const note = document.createElement("span");
  note.textContent = noteText;
  box.append(mark, note);
}

function openQuestion(c, r) {
  current = { c, r };
  const item = CATEGORIES[c].questions[r];

  document.getElementById("modal-value").textContent = "Вопрос за " + item.value;

  // ЗАМЕНИТЕ ФОТО: картинка задаётся в данных выше, в поле image
  const imgBox = document.getElementById("modal-image");
  imgBox.innerHTML = "";
  imgBox.classList.remove("placeholder");
  if (item.image) {
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = "";
    img.addEventListener("error", () => showImagePlaceholder(imgBox,
      "Фото не загрузилось — проверьте путь в script.js"));
    imgBox.appendChild(img);
  } else {
    showImagePlaceholder(imgBox, "Задайте картинку в script.js, поле image этого вопроса");
  }

  document.getElementById("modal-question").textContent = item.q;

  const answer = document.getElementById("modal-answer");
  answer.textContent = item.a;
  answer.classList.add("hidden");

  const actions = document.getElementById("modal-actions");
  actions.innerHTML = "";
  const show = document.createElement("button");
  show.type = "button";
  show.id = "show-answer";
  show.className = "btn";
  show.textContent = "Показать ответ";
  show.addEventListener("click", showAnswer);
  actions.appendChild(show);

  questionModal.classList.remove("hidden");
}

function showAnswer() {
  const item = CATEGORIES[current.c].questions[current.r];
  document.getElementById("modal-answer").classList.remove("hidden");

  const actions = document.getElementById("modal-actions");
  actions.innerHTML = "";

  // кнопки начисления очков: кто ответил верно
  TEAMS.forEach((name, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-team";
    btn.textContent = name + ": +" + item.value;
    btn.addEventListener("click", () => award(i));
    actions.appendChild(btn);
  });

  const miss = document.createElement("button");
  miss.type = "button";
  miss.className = "btn btn-ghost";
  miss.textContent = "Мимо — никто";
  miss.addEventListener("click", () => award(null));
  actions.appendChild(miss);
}

function award(teamIdx) {
  if (teamIdx !== null) scores[teamIdx] += CATEGORIES[current.c].questions[current.r].value;
  updateScores();
  finishQuestion();
}

function finishQuestion() {
  used.add(current.c + "-" + current.r);
  const cell = document.querySelector('[data-cell="' + current.c + '-' + current.r + '"]');
  if (cell) cell.disabled = true;
  current = null;
  questionModal.classList.add("hidden");
  checkFinish();
}

// закрытие окна по Esc — вопрос считается разыгранным, очки не начисляются
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && current && !questionModal.classList.contains("hidden")) {
    finishQuestion();
  }
});

// --------------------------- ФИНАЛ ----------------------------------

function checkFinish() {
  if (used.size < CATEGORIES.length * 5) return;
  const max = Math.max(...scores);
  const leaders = TEAMS.filter((_, i) => scores[i] === max);
  let text;
  if (leaders.length > 1) {
    text = "Ничья! Победители: " + leaders.join(" и ") + " — по " + max + " очков.";
  } else {
    text = "Победитель — " + leaders[0] + "! " + max + " очков.";
  }
  document.getElementById("final-text").textContent = text;
  document.getElementById("final-modal").classList.remove("hidden");
}

document.getElementById("final-restart").addEventListener("click", resetGame);

function resetGame() {
  scores = TEAMS.map(() => 0);
  used.clear();
  current = null;
  document.getElementById("final-modal").classList.add("hidden");
  updateScores();
  renderBoard();
}

// --------------------------- СТАРТ ----------------------------------

renderScoreboard();
renderBoard();

// --------------------------- СНЕЖИНКИ -------------------------------
// Падающие снежинки. COUNT — сколько снежинок на экране,
// символ «❄» можно заменить на «❅» или «❆» для разнообразия.
function startSnow() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.createElement("div");
  layer.className = "snow-layer";
  layer.setAttribute("aria-hidden", "true");
  const COUNT = 40;
  for (let i = 0; i < COUNT; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.fontSize = (8 + Math.random() * 14).toFixed(1) + "px";
    flake.style.left = (Math.random() * 100).toFixed(2) + "%";
    flake.style.opacity = (0.45 + Math.random() * 0.5).toFixed(2);
    flake.style.animationDuration = (7 + Math.random() * 10).toFixed(2) + "s";
    flake.style.animationDelay = (-Math.random() * 17).toFixed(2) + "s";
    layer.appendChild(flake);
  }
  document.body.appendChild(layer);
}
startSnow();
