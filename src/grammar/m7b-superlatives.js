// TITLE: The Best, The Most...!
// EYEBROW: Spotlight 4 Grammar · Module 7 · Unit 14a
// SUB: Превосходная степень прилагательных: короткие слова (the tallest), особые слова (the best, the worst) и длинные слова (the most interesting). Много заданий.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// TABS: degrees
// HUB: the tallest, the funniest, the best, the worst, the most interesting
const META = { ls: "s4g-m7-superlatives", cards: false, boardLabel: "Правила" };
const P = [
  { id: "est", phrase: "tall → the tallest", ru: "короткие слова: the + -est" },
  { id: "iest", phrase: "pretty → the prettiest", ru: "-y → the -iest" },
  { id: "most", phrase: "interesting → the most interesting", ru: "длинные слова: the most + слово" },
  { id: "irr", phrase: "good → the best, bad → the worst", ru: "особые слова" }
];
const DRILLS = [
  { type: "rule", title: "Запомни!", short: "Правило", instr: "Прочитай правило. Жёлтым выделено самое важное.",
    blocks: [
      { h: "Самый... — превосходная степень", lines: [
        ["Everest is *the highest* mountain in the world.", "Эверест — самая высокая гора в мире."],
        ["He is *the best* student in the class.", "Он лучший ученик в классе."],
        ["Не забывай слово *the* перед превосходной степенью!", "the + -est / the most / the best…"] ] },
      { h: "Короткие слова — как образовать", lines: [
        ["tall → the tall*est*, strong → the strong*est*", "обычно + -est"],
        ["big → the big*gest*, fat → the fat*test*", "короткое слово: удваиваем последнюю букву"],
        ["funny → the funn*iest*, happy → the happ*iest*", "-y меняем на -iest"] ] },
      { h: "Длинные слова — the most + слово", lines: [
        ["interesting → *the most interesting*", "длинное слово само не меняется"],
        ["difficult → *the most difficult*, beautiful → *the most beautiful*", "ещё примеры"] ] },
      { h: "Особые слова — запомни!", warn: true, lines: [
        ["good → *the best*", "хороший → лучший"],
        ["bad → *the worst*", "плохой → худший"],
        ["✗ the goodest, ✗ the beautifulest, ✗ the most tall", "так нельзя!"] ] }
    ] },
  { type: "mcq", title: "Какое слово — превосходная степень?", short: "Выбор", instr: "Прочитай слово. Нажми на кнопку с превосходной степенью — «самый...».",
    items: [
      { id: "est", q: "tall", o: ["the tallest", "taller", "tall"] },
      { id: "est", q: "strong", o: ["the strongest", "stronger", "strong"] },
      { id: "est", q: "big", o: ["the biggest", "bigger", "big"] },
      { id: "iest", q: "funny", o: ["the funniest", "funnier", "funny"] },
      { id: "iest", q: "happy", o: ["the happiest", "happier", "happy"] },
      { id: "most", q: "interesting", o: ["the most interesting", "more interesting", "interesting"] },
      { id: "most", q: "difficult", o: ["the most difficult", "more difficult", "difficult"] },
      { id: "irr", q: "good", o: ["the best", "better", "good"] },
      { id: "irr", q: "bad", o: ["the worst", "worse", "bad"] }
    ] },
  { type: "gaps", title: "Самый...!", short: "Текст", layout: "text", instr: "Выбери правильную превосходную степень.",
    items: [
      { id: "est", t: "Ann is {{*the tallest|tall|taller}} girl in the class." },
      { id: "est", t: "This is {{*the biggest|big|bigger}} elephant in the zoo." },
      { id: "iest", t: "She is {{*the prettiest|pretty|prettier}} girl in the photo." },
      { id: "iest", t: "He is {{*the happiest|happy|happier}} boy in the school." },
      { id: "most", t: "It's {{*the most interesting|interesting|more interesting}} book I've read." },
      { id: "most", t: "This is {{*the most difficult|difficult|more difficult}} question." },
      { id: "irr", t: "He is {{*the best|good|better}} student in the class." },
      { id: "irr", t: "It was {{*the worst|bad|worse}} day of my year." }
    ] },
  { type: "gaps", title: "Напиши превосходную степень", short: "Пишем", instr: "Напиши слово в скобках в превосходной степени. Пример: tall → the tallest, interesting → the most interesting.",
    items: [
      { id: "est", t: "Everest is [[the highest]] (high) mountain in the world." },
      { id: "est", t: "Whales are [[the biggest]] (big) animals in the ocean." },
      { id: "iest", t: "She is [[the happiest]] (happy) person I know." },
      { id: "iest", t: "This is [[the prettiest]] (pretty) card in the shop." },
      { id: "most", t: "This is [[the most beautiful]] (beautiful) place in the world." },
      { id: "most", t: "Maths is [[the most difficult]] (difficult) subject for me." },
      { id: "irr", t: "He is [[the best]] (good) singer in the band." },
      { id: "irr", t: "It was [[the worst]] (bad) film I've ever seen." }
    ] },
  { type: "mcq", title: "Выбери правильный вариант", short: "Степень", instr: "Выбери предложение в превосходной степени — «самый...».",
    items: [
      { id: "est", q: "Это самая высокая гора в мире.", o: ["It's the highest mountain in the world.", "It's a high mountain.", "It's higher than other mountains."] },
      { id: "est", q: "Она самая добрая учительница в школе.", o: ["She is the kindest teacher in the school.", "She is kind.", "She is kinder than other teachers."] },
      { id: "iest", q: "Это самый счастливый день в моей жизни.", o: ["It's the happiest day of my life.", "It's a happy day.", "It's happier than other days."] },
      { id: "most", q: "Это самая интересная книга, которую я читал.", o: ["It's the most interesting book I've read.", "It's an interesting book.", "It's more interesting than that book."] },
      { id: "irr", q: "Он лучший футболист в команде.", o: ["He is the best player in the team.", "He is a good player.", "He is better than other players."] }
    ] },
  { type: "tf", title: "Найди ошибку", short: "Ошибки", instr: "Предложение верное или с ошибкой?",
    items: [
      { id: "iest", t: "She is the most prettiest girl in the class.", ok: false, fix: "She is the prettiest girl in the class." },
      { id: "irr", t: "This is the goodest cake I've tried.", ok: false, fix: "This is the best cake I've tried." },
      { id: "est", t: "Everest is the highest mountain in the world.", ok: true },
      { id: "most", t: "It's the beautifulest park in town.", ok: false, fix: "It's the most beautiful park in town." },
      { id: "est", t: "He is the fastest runner in the school.", ok: true },
      { id: "irr", t: "This was the worst day of my life.", ok: true }
    ] },
  { type: "order", title: "Собери предложение", short: "Порядок", instr: "Нажимай на слова по порядку.",
    items: [
      { id: "est", q: "Эверест — самая высокая гора в мире.", s: "Everest is the highest mountain in the world." },
      { id: "iest", q: "Она самая счастливая девочка в классе.", s: "She is the happiest girl in the class." },
      { id: "most", q: "Это самый интересный урок.", s: "It is the most interesting lesson." },
      { id: "irr", q: "Он лучший ученик в школе.", s: "He is the best student in the school." }
    ] },
  { type: "translate", title: "Скажи по-английски", short: "Перевод", instr: "Скажи вслух, потом напиши. Проверяется превосходная степень.",
    items: [
      { id: "est", ru: "Это самое большое животное на земле.", en: "It's the biggest animal on earth.", key: "biggest" },
      { id: "iest", ru: "Она самая счастливая из всех.", en: "She is the happiest of all.", key: "happiest" },
      { id: "most", ru: "Это самая сложная задача.", en: "It's the most difficult task.", key: "most difficult" },
      { id: "irr", ru: "Это был лучший день в моём году.", en: "It was the best day of my year.", key: "best day" }
    ] }
];
