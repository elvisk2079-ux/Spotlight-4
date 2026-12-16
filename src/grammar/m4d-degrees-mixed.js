// TITLE: Comparative or Superlative?
// EYEBROW: Spotlight 4 Grammar · Module 4 · Unit 8a
// SUB: Тренируемся различать сравнительную (bigger than, more interesting than) и превосходную (the biggest, the most interesting) степени — вместе, в одних заданиях.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// TABS: degrees
// HUB: bigger than / the biggest, more interesting than / the most interesting, better / the best
const META = { ls: "s4g-m4-degrees-mixed", cards: false, boardLabel: "Правила" };
const P = [
  { id: "comp", phrase: "bigger than, more interesting than", ru: "сравнительная степень — сравниваем двоих" },
  { id: "sup", phrase: "the biggest, the most interesting", ru: "превосходная степень — самый из многих" }
];
const DRILLS = [
  { type: "rule", title: "Запомни разницу!", short: "Правило", instr: "Прочитай правило. Жёлтым выделено самое важное.",
    blocks: [
      { h: "Сравнительная — сравниваем ДВОИХ", lines: [
        ["A giraffe is *taller than* an elephant.", "сравниваем 2 предмета → + than"],
        ["This film is *more interesting than* that one.", "длинное слово: more + than"],
        ["My dog is *better than* your dog.", "особое слово: better/worse + than"] ] },
      { h: "Превосходная — самый из МНОГИХ", lines: [
        ["Everest is *the highest* mountain in the world.", "сравниваем со всеми → the + -est"],
        ["It's *the most interesting* book I've read.", "длинное слово: the most"],
        ["He is *the best* student in the class.", "особое слово: the best/the worst"] ] },
      { h: "Как понять, что нужно", lines: [
        ["than = сравнение двух → *сравнительная*", "bigger than, more interesting than"],
        ["in the world / in the class / of all = среди многих → *превосходная*, всегда с the", "the biggest, the most interesting"] ] },
      { h: "Ловушка!", warn: true, lines: [
        ["✗ the more interesting.  ✓ *more interesting than* / *the most interesting*", "не смешивай more и the most"],
        ["✗ the most highest.  ✓ *the highest*", "у короткого слова the most не нужно"] ] }
    ] },
  { type: "sort", title: "Сравнительная или превосходная?", short: "Сортировка", instr: "Куда отнести фразу?",
    buckets: ["Сравнительная (…than)", "Превосходная (the…)"],
    items: [
      { id: "comp", t: "taller than", b: 0 },
      { id: "sup", t: "the tallest", b: 1 },
      { id: "comp", t: "more interesting than", b: 0 },
      { id: "sup", t: "the most interesting", b: 1 },
      { id: "comp", t: "better than", b: 0 },
      { id: "sup", t: "the best", b: 1 },
      { id: "comp", t: "bigger than", b: 0 },
      { id: "sup", t: "the biggest", b: 1 },
      { id: "comp", t: "worse than", b: 0 },
      { id: "sup", t: "the worst", b: 1 }
    ] },
  { type: "gaps", title: "Какая степень нужна?", short: "Текст", layout: "text", instr: "Прочитай предложение: сравниваются двое (than) или это «самый из всех» (the)?",
    items: [
      { id: "comp", t: "A giraffe is {{*taller|the tallest|tall}} than an elephant." },
      { id: "sup", t: "Everest is {{*the highest|higher|high}} mountain in the world." },
      { id: "comp", t: "This book is {{*more interesting|the most interesting|interesting}} than that one." },
      { id: "sup", t: "She is {{*the happiest|happier|happy}} girl in the class." },
      { id: "comp", t: "My dog is {{*better|the best|good}} than your dog." },
      { id: "sup", t: "He is {{*the best|better|good}} student in the school." }
    ] },
  { type: "gaps", title: "Напиши нужную степень", short: "Пишем", instr: "Напиши слово в скобках в нужной степени: если сравниваются двое — сравнительная (+than), если среди всех — превосходная (the).",
    items: [
      { id: "comp", t: "A hippo is [[bigger]] (big) than a seal." },
      { id: "sup", t: "Whales are [[the biggest]] (big) animals in the ocean." },
      { id: "comp", t: "This task is [[more difficult]] (difficult) than that one." },
      { id: "sup", t: "Maths is [[the most difficult]] (difficult) subject for me." },
      { id: "comp", t: "Rain is [[worse]] (bad) than snow." },
      { id: "sup", t: "It was [[the worst]] (bad) day of my year." }
    ] },
  { type: "mcq", title: "Выбери верное предложение", short: "Степень", instr: "Выбери предложение в правильной степени сравнения.",
    items: [
      { id: "comp", q: "Жираф выше, чем слон.", o: ["A giraffe is taller than an elephant.", "A giraffe is the tallest animal.", "A giraffe is tall."] },
      { id: "sup", q: "Эверест — самая высокая гора в мире.", o: ["Everest is the highest mountain in the world.", "Everest is higher than other mountains.", "Everest is a high mountain."] },
      { id: "comp", q: "Эта книга интереснее, чем та.", o: ["This book is more interesting than that one.", "This book is the most interesting.", "This book is interesting."] },
      { id: "sup", q: "Это самая интересная книга, которую я читал.", o: ["It's the most interesting book I've read.", "It's more interesting than that book.", "It's an interesting book."] },
      { id: "comp", q: "Мой рисунок лучше, чем твой.", o: ["My picture is better than yours.", "My picture is the best.", "My picture is good."] },
      { id: "sup", q: "Он лучший ученик в школе.", o: ["He is the best student in the school.", "He is better than other students.", "He is a good student."] }
    ] },
  { type: "tf", title: "Найди ошибку", short: "Ошибки", instr: "Предложение верное или с ошибкой?",
    items: [
      { id: "sup", t: "Everest is the most highest mountain in the world.", ok: false, fix: "Everest is the highest mountain in the world." },
      { id: "comp", t: "A giraffe is more taller than a horse.", ok: false, fix: "A giraffe is taller than a horse." },
      { id: "sup", t: "She is the best student in the class.", ok: true },
      { id: "comp", t: "This film is more interesting than that one.", ok: true },
      { id: "sup", t: "He is the goodest player in the team.", ok: false, fix: "He is the best player in the team." },
      { id: "comp", t: "Today the weather is worse than yesterday.", ok: true }
    ] },
  { type: "order", title: "Собери предложение", short: "Порядок", instr: "Нажимай на слова по порядку.",
    items: [
      { id: "comp", q: "Киты больше, чем дельфины.", s: "Whales are bigger than dolphins." },
      { id: "sup", q: "Эверест — самая высокая гора.", s: "Everest is the highest mountain." },
      { id: "comp", q: "Эта игра популярнее, чем та.", s: "This game is more popular than that one." },
      { id: "sup", q: "Он лучший ученик в школе.", s: "He is the best student in the school." }
    ] },
  { type: "translate", title: "Скажи по-английски", short: "Перевод", instr: "Скажи вслух, потом напиши. Сначала реши: сравнительная или превосходная степень.",
    items: [
      { id: "comp", ru: "Жираф выше, чем слон.", en: "A giraffe is taller than an elephant.", key: "taller than" },
      { id: "sup", ru: "Это самое большое животное на земле.", en: "It's the biggest animal on earth.", key: "biggest" },
      { id: "comp", ru: "Эта задача сложнее, чем та.", en: "This task is more difficult than that one.", key: "more difficult" },
      { id: "sup", ru: "Это была лучшая игра года.", en: "It was the best game of the year.", key: "best game" }
    ] }
];
