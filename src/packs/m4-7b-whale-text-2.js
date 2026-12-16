// TITLE: A Whale of a Time! · Часть 2
// EYEBROW: Spotlight 4 · Module 4 · Unit 8a · Текст «A Whale of a Time!» (стр. 63)
// SUB: Ключевые слова и обороты из текста про серых китов — отрывок про их размер и конец истории. Карточки с озвучкой и много заданий.
// BOARD: Твои слова
// HOME: ../index.html
// TABS: whale
const META = { ls: "s4-m4-whale-2" };
const P = [
  { id: "travel", phrase: "travel", ru: "путешествовать, проплывать" },
  { id: "more", phrase: "more", ru: "больше" },
  { id: "than", phrase: "than", ru: "чем" },
  { id: "other", phrase: "other", ru: "другой" },
  { id: "mammal", phrase: "mammal", ru: "млекопитающее" },
  { id: "earth", phrase: "earth", ru: "земля" },
  { id: "need", phrase: "need", ru: "нуждаться (в чём-то)" },
  { id: "suitcases", phrase: "suitcases", ru: "чемоданы" },
  { id: "im-sure", phrase: "I'm sure", ru: "я уверен(а)" },
  { id: "whale-of-a-time", phrase: "a whale of a time", ru: "отлично провести время" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово или фразу, потом на перевод." },
  { type: "ru2en", title: "Переведи на английский", short: "Перевод →", instr: "Прочитай по-русски и выбери перевод." },
  { type: "en2ru", title: "Переведи на русский", short: "Перевод ←", instr: "Прочитай по-английски и выбери перевод." },
  { type: "gaps", title: "Восстанови текст", short: "Текст", keepOrder: true, layout: "text", instr: "Вспомни текст «A Whale of a Time!» (стр. 63) и выбери нужное слово.",
    items: [
      { id: "travel", t: "The Grey whale {{*travels|swims|flies}} more miles than any other mammal on earth." },
      { id: "more", t: "The Grey whale travels {{*more|fewer|less}} miles than any other mammal on earth." },
      { id: "than", t: "The Grey whale travels more miles {{*than|and|or}} any other mammal on earth." },
      { id: "other", t: "The Grey whale travels more miles than any {{*other|bigger|smaller}} mammal on earth." },
      { id: "mammal", t: "The Grey whale travels more miles than any other {{*mammal|fish|bird}} on earth." },
      { id: "earth", t: "The Grey whale travels more miles than any other mammal on {{*earth|land|water}}." },
      { id: "need", t: "They don't {{*need|want|forget}} tickets, passports or suitcases." },
      { id: "suitcases", t: "They don't need tickets, passports or {{*suitcases|snacks|maps}}." },
      { id: "im-sure", t: "{{*I'm sure|I think|I hope}} they all have a whale of a time!" },
      { id: "whale-of-a-time", t: "I'm sure they all have {{*a whale of a time|a great big day|a nice afternoon}}!" }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилось предложение.",
    items: [
      { id: "mammal", q: "Серый кит проплывает больше миль, чем любое другое млекопитающее на земле.", s: "The Grey whale travels more miles than any other mammal on earth." },
      { id: "suitcases", q: "Им не нужны билеты, паспорта или чемоданы.", s: "They don't need tickets, passports or suitcases." },
      { id: "whale-of-a-time", q: "Я уверена, что они отлично проводят время!", s: "I'm sure they have a whale of a time!" }
    ] },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось слово.", ids: ["than", "earth", "need", "suitcases", "other", "mammal", "travel", "more"] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Прочитай перевод и напиши слово или фразу.", ids: ["than", "earth", "need", "suitcases", "other", "mammal", "travel", "more"] }
];
