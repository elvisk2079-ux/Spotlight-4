// TITLE: A Whale of a Time! · Часть 1
// EYEBROW: Spotlight 4 · Module 4 · Unit 8a · Текст «A Whale of a Time!» (стр. 63)
// SUB: Ключевые слова и обороты из текста про серых китов — отрывок про их путешествие. Карточки с озвучкой и много заданий.
// BOARD: Твои слова
// HOME: ../index.html
// TABS: whale
const META = { ls: "s4-m4-whale-1" };
const P = [
  { id: "grey", phrase: "grey", ru: "серый" },
  { id: "whale", phrase: "whale", ru: "кит" },
  { id: "called", phrase: "called", ru: "называют, зовут" },
  { id: "amazing", phrase: "amazing", ru: "удивительный" },
  { id: "journey", phrase: "journey", ru: "путешествие" },
  { id: "stay", phrase: "stay", ru: "оставаться, жить (там)" },
  { id: "waters", phrase: "waters", ru: "воды (акватория)" },
  { id: "look-for", phrase: "look for", ru: "искать" },
  { id: "food", phrase: "food", ru: "еда" },
  { id: "then", phrase: "then", ru: "затем, потом" },
  { id: "from", phrase: "from", ru: "с, от" },
  { id: "to", phrase: "to", ru: "по (с ... по ...)" },
  { id: "warmer", phrase: "warmer", ru: "теплее" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово или фразу, потом на перевод." },
  { type: "ru2en", title: "Переведи на английский", short: "Перевод →", instr: "Прочитай по-русски и выбери перевод." },
  { type: "en2ru", title: "Переведи на русский", short: "Перевод ←", instr: "Прочитай по-английски и выбери перевод." },
  { type: "gaps", title: "Восстанови текст", short: "Текст", keepOrder: true, layout: "text", instr: "Вспомни текст «A Whale of a Time!» (стр. 63) и выбери нужное слово.",
    items: [
      { id: "grey", t: "{{*Grey|Blue|White}} whales, often called 'friendly whales', make the same amazing journey every year!" },
      { id: "whale", t: "Grey {{*whales|dolphins|seals}}, often called 'friendly whales', make the same amazing journey every year!" },
      { id: "called", t: "Grey whales, often {{*called|named|invited}} 'friendly whales', make the same amazing journey every year!" },
      { id: "amazing", t: "Grey whales make the same {{*amazing|boring|short}} journey every year!" },
      { id: "journey", t: "Grey whales make the same amazing {{*journey|dinner|party}} every year!" },
      { id: "stay", t: "From April to November the whales {{*stay|sleep|play}} in the cold waters of the Arctic." },
      { id: "waters", t: "The whales stay in the cold {{*waters|forests|mountains}} of the Arctic." },
      { id: "look-for", t: "The whales stay in the Arctic, {{*looking for|having|building}} food." },
      { id: "food", t: "The whales stay in the Arctic, looking for {{*food|fun|friends}}." },
      { id: "then", t: "{{*Then|Also|But}}, from December to April they go to the warmer waters of Mexico." },
      { id: "from", t: "Then, {{*from|during|at}} December to April they go to the warmer waters of Mexico." },
      { id: "to", t: "From December {{*to|until|before}} April they go to the warmer waters of Mexico." },
      { id: "warmer", t: "They go to the {{*warmer|cold|salty}} waters of Mexico to have their babies!" }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилось предложение.",
    items: [
      { id: "journey", q: "Серые киты каждый год совершают одно и то же удивительное путешествие!", s: "Grey whales make the same amazing journey every year!" },
      { id: "food", q: "Киты живут в холодных водах, в поисках еды.", s: "The whales stay in the cold waters, looking for food." },
      { id: "warmer", q: "Потом они плывут в более тёплые воды Мексики.", s: "Then they go to the warmer waters of Mexico." }
    ] },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось слово.", ids: ["grey", "whale", "called", "amazing", "journey", "stay", "waters", "food", "then", "from", "to", "warmer"] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Прочитай перевод и напиши слово или фразу.", ids: ["grey", "whale", "called", "amazing", "journey", "stay", "waters", "food", "then", "from", "to", "warmer"] }
];
