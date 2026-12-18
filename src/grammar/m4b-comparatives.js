// TITLE: Bigger, Smaller, More Interesting!
// EYEBROW: Spotlight 4 Grammar · Module 4 · Unit 8a
// SUB: Сравниваем: короткие слова (bigger, funnier, better) и длинные слова (more interesting). Правило, картинки и много заданий с проверкой.
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
// HOME: index.html
// TABS: degrees
// HUB: small → smaller than, big → bigger, funny → funnier, good → better, interesting → more interesting
const META = { ls: "s4g-m4-comparatives", cards: false, boardLabel: "Правила" };
const P = [
  { id: "er", phrase: "small → smaller", ru: "обычно + -er" },
  { id: "e", phrase: "nice → nicer", ru: "на -e: только -r" },
  { id: "dbl", phrase: "big → bigger, fat → fatter", ru: "удваиваем букву" },
  { id: "ier", phrase: "funny → funnier", ru: "-y → -ier" },
  { id: "more", phrase: "interesting → more interesting", ru: "длинные слова: more + слово" },
  { id: "irr", phrase: "good → better, bad → worse", ru: "особые слова" },
  { id: "than", phrase: "bigger than", ru: "than = чем" }
];
const DRILLS = [
  { type: "rule", title: "Запомни!", short: "Правило", instr: "Прочитай правило. Жёлтым выделено самое важное.",
    blocks: [
      { h: "Как сравнить двух животных", lines: [
        ["Parrots are *smaller than* pandas.", "Попугаи меньше, чем панды."],
        ["Whales are *bigger than* dolphins.", "Киты больше, чем дельфины."],
        ["than = чем", "после сравнения всегда than"] ] },
      { h: "Короткие слова — как образовать", lines: [
        ["small → small*er*, tall → tall*er*, clever → clever*er*", "обычно прибавляем -er"],
        ["nice → nice*r*", "слово на -e: только -r"],
        ["big → big*ger*, fat → fat*ter*", "короткое слово: удваиваем последнюю букву"],
        ["funny → funn*ier*, lazy → laz*ier*", "-y меняем на -ier"] ] },
      { h: "Длинные слова — more + слово", lines: [
        ["interesting → *more interesting*", "длинное слово само не меняется"],
        ["difficult → *more difficult*, beautiful → *more beautiful*", "ещё примеры"],
        ["popular → *more popular*, careful → *more careful*", "и ещё"],
        ["✗ interestinger, ✗ difficulter", "к длинным словам -er не прибавляем!"] ] },
      { h: "Особые слова — запомни!", warn: true, lines: [
        ["good → *better*", "хороший → лучше"],
        ["bad → *worse*", "плохой → хуже"],
        ["✗ gooder, ✗ bader, ✗ more big, ✗ more tall", "так нельзя!"] ] }
    ] },
  { type: "mcq", title: "Какое слово — сравнительная степень?", short: "Выбор", instr: "Прочитай слово. Нажми на кнопку со сравнительной степенью.",
    items: [
      { id: "er", q: "small", o: ["smaller", "the smallest", "small"] },
      { id: "er", q: "tall", o: ["taller", "the tallest", "tall"] },
      { id: "dbl", q: "big", o: ["bigger", "the biggest", "big"] },
      { id: "dbl", q: "fat", o: ["fatter", "the fattest", "fat"] },
      { id: "e", q: "nice", o: ["nicer", "the nicest", "nice"] },
      { id: "ier", q: "funny", o: ["funnier", "the funniest", "funny"] },
      { id: "more", q: "interesting", o: ["more interesting", "the most interesting", "interesting"] },
      { id: "more", q: "difficult", o: ["more difficult", "the most difficult", "difficult"] },
      { id: "irr", q: "good", o: ["better", "the best", "good"] },
      { id: "irr", q: "bad", o: ["worse", "the worst", "bad"] }
    ] },
  { type: "gaps", title: "Кто больше?", short: "Картинки", instr: "Посмотри на картинку и выбери слово.",
    items: [
      { id: "dbl", img: "spouting-whale dolphin", t: "Whales are {{*bigger|smaller}} than dolphins." },
      { id: "er", img: "parrot panda", t: "Parrots are {{*smaller|bigger}} than pandas." },
      { id: "er", img: "giraffe elephant", t: "A giraffe is {{*taller|shorter}} than an elephant." },
      { id: "er", img: "crocodile lizard", t: "A crocodile is {{*longer|shorter}} than a lizard." },
      { id: "dbl", img: "hippopotamus seal", t: "A hippo is {{*fatter|thinner}} than a seal." },
      { id: "er", img: "mouse elephant", t: "A mouse is {{*smaller|bigger}} than an elephant." },
      { id: "ier", img: "monkey parrot", t: "Monkeys are {{*funnier|funnyer|more funny}} than parrots." },
      { id: "er", img: "dolphin fish", t: "A dolphin is {{*cleverer|cleverier|more clever}} than a fish." }
    ] },
  { type: "gaps", title: "Короткое или длинное слово?", short: "Текст", layout: "text", instr: "Выбери правильную форму сравнения.",
    items: [
      { id: "more", t: "Maths is {{*more difficult|difficulter|most difficult}} than Art for me." },
      { id: "more", t: "Football is {{*more popular|popularer|most popular}} than chess in our school." },
      { id: "more", t: "This story is {{*more interesting|interestinger|most interesting}} than that one." },
      { id: "more", t: "The red dress is {{*more beautiful|beautifuler|most beautiful}} than the blue one." }
    ] },
  { type: "gaps", title: "Поставь слово в нужную форму", short: "Пишем", instr: "Напиши слово в скобках в форме сравнения. Пример: clever → cleverer, interesting → more interesting.",
    items: [
      { id: "er", img: "elephant giraffe", t: "An elephant is [[shorter]] (short) than a giraffe." },
      { id: "dbl", img: "kangaroo lizard", t: "A kangaroo is [[bigger]] (big) than a lizard." },
      { id: "er", img: "tiger dog-face", t: "A tiger is [[taller]] (tall) than a dog." },
      { id: "dbl", img: "hippopotamus seal", t: "A hippo is [[fatter]] (fat) than a seal." },
      { id: "ier", img: "monkey parrot", t: "A monkey is [[funnier]] (funny) than a parrot." },
      { id: "e", img: "cat-face", t: "My cat is [[nicer]] (nice) than your cat!" },
      { id: "ier", img: "sloth", t: "A sloth is [[lazier]] (lazy) than a monkey." },
      { id: "more", t: "This book is [[more interesting]] (interesting) than that one." },
      { id: "more", t: "The green dress is [[more beautiful]] (beautiful) than the red one." },
      { id: "more", t: "Football is [[more popular]] (popular) than chess." },
      { id: "irr", img: "thumbs-up", t: "Ice cream is [[better]] (good) than soup!" },
      { id: "irr", img: "thumbs-down", t: "Rain is [[worse]] (bad) than snow." }
    ] },
  { type: "mcq", title: "Выбери степень сравнения", short: "Степень", instr: "Выбери предложение, в котором верно сравниваются два предмета.",
    items: [
      { id: "er", q: "Жираф выше, чем слон.", o: ["A giraffe is taller than an elephant.", "A giraffe is tall.", "A giraffe is the tallest."] },
      { id: "more", q: "Этот фильм интереснее, чем тот.", o: ["This film is more interesting than that one.", "This film is interesting.", "This film is the most interesting."] },
      { id: "irr", q: "Сегодня погода хуже, чем вчера.", o: ["Today the weather is worse than yesterday.", "Today the weather is bad.", "Today the weather is the worst."] },
      { id: "more", q: "Эта задача сложнее, чем та.", o: ["This task is more difficult than that one.", "This task is difficult.", "This task is the most difficult."] },
      { id: "ier", q: "Обезьяны смешнее, чем жирафы.", o: ["Monkeys are funnier than giraffes.", "Monkeys are funny.", "Monkeys are the funniest."] }
    ] },
  { type: "tf", title: "Правда или нет?", short: "Правда?", instr: "Посмотри на картинку. Это правда?",
    items: [
      { id: "than", img: "spouting-whale dolphin", t: "Whales are bigger than dolphins.", ok: true },
      { id: "er", img: "mouse elephant", t: "A mouse is taller than an elephant.", ok: false, fix: "A mouse is smaller than an elephant." },
      { id: "er", img: "giraffe hippopotamus", t: "A giraffe is taller than a hippo.", ok: true },
      { id: "er", img: "lizard crocodile", t: "A lizard is longer than a crocodile.", ok: false, fix: "A lizard is shorter than a crocodile." },
      { id: "dbl", img: "seal hippopotamus", t: "A seal is fatter than a hippo.", ok: false, fix: "A hippo is fatter than a seal." }
    ] },
  { type: "tf", title: "Найди ошибку", short: "Ошибки", instr: "Предложение верное или с ошибкой?",
    items: [
      { id: "dbl", t: "Whales are biger than dolphins.", ok: false, fix: "Whales are bigger than dolphins." },
      { id: "ier", t: "Monkeys are funnyer than seals.", ok: false, fix: "Monkeys are funnier than seals." },
      { id: "irr", t: "My picture is gooder than yours.", ok: false, fix: "My picture is better than yours." },
      { id: "than", t: "A giraffe is taller then a horse.", ok: false, fix: "A giraffe is taller than a horse." },
      { id: "more", t: "This exercise is more difficult than that one.", ok: true },
      { id: "more", t: "This book is interestinger than that one.", ok: false, fix: "This book is more interesting than that one." },
      { id: "irr", t: "Today the weather is worse than yesterday.", ok: true },
      { id: "e", t: "This dog is nicer than that dog.", ok: true }
    ] },
  { type: "order", title: "Собери предложение", short: "Порядок", instr: "Нажимай на слова по порядку.",
    items: [
      { id: "than", img: "spouting-whale dolphin", q: "Киты больше, чем дельфины.", s: "Whales are bigger than dolphins." },
      { id: "er", img: "parrot panda", q: "Попугаи меньше, чем панды.", s: "Parrots are smaller than pandas." },
      { id: "ier", img: "monkey", q: "Обезьяны смешнее, чем жирафы.", s: "Monkeys are funnier than giraffes." },
      { id: "more", q: "Этот фильм интереснее, чем тот.", s: "This film is more interesting than that film." },
      { id: "irr", img: "thumbs-up", q: "Мой рисунок лучше.", s: "My picture is better." },
      { id: "e", img: "cat-face", q: "Твоя кошка милее, чем моя.", s: "Your cat is nicer than my cat." }
    ] },
  { type: "translate", title: "Скажи по-английски", short: "Перевод", instr: "Скажи вслух, потом напиши. Проверяется слово сравнения.",
    items: [
      { id: "er", ru: "Жираф выше, чем слон.", en: "A giraffe is taller than an elephant.", key: "taller than" },
      { id: "dbl", ru: "Слон больше, чем кенгуру.", en: "An elephant is bigger than a kangaroo.", key: "bigger than" },
      { id: "ier", ru: "Обезьяна смешнее, чем тюлень.", en: "A monkey is funnier than a seal.", key: "funnier than" },
      { id: "more", ru: "Эта игра популярнее, чем та.", en: "This game is more popular than that one.", key: "more popular" },
      { id: "irr", ru: "Летом лучше, чем зимой.", en: "Summer is better than winter.", key: "better than" },
      { id: "than", ru: "Дельфины умнее, чем рыбы.", en: "Dolphins are cleverer than fish.", key: "cleverer than|smarter than" }
    ] }
];
