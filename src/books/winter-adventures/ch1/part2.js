// TITLE: Chapter 1. The First Snow · Часть 2
// EYEBROW: Winter Adventures · Глава 1 из … · Часть 2
// SUB: Слова из второй половины главы 1: catch, melt, leave, tiny, paw print, fresh snow, winter, arrive, adventure, begin.
// BOARD: Твои слова
// HOME: ../index.html
// TABS: ch1
const META = { ls: "s4-winter-ch1-2" };
const P = [
  { id: "catch", phrase: "catch", ru: "ловить" },
  { id: "melt", phrase: "melt", ru: "таять" },
  { id: "leave", phrase: "leave", ru: "оставлять" },
  { id: "tiny", phrase: "tiny", ru: "крошечный" },
  { id: "paw-print", phrase: "paw print", ru: "след лапки" },
  { id: "fresh-snow", phrase: "fresh snow", ru: "свежий снег" },
  { id: "winter", phrase: "winter", ru: "зима" },
  { id: "arrive", phrase: "arrive", ru: "прибывать, наступать" },
  { id: "adventure", phrase: "adventure", ru: "приключение" },
  { id: "begin", phrase: "begin", ru: "начинаться" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово или фразу, потом на перевод." },
  { type: "ru2en", title: "Переведи на английский", short: "Перевод →", instr: "Прочитай по-русски и выбери перевод." },
  { type: "en2ru", title: "Переведи на русский", short: "Перевод ←", instr: "Прочитай по-английски и выбери перевод." },
  { type: "gaps", title: "Вспомни главу 1", short: "История", keepOrder: true, layout: "text", story: "Chapter 1. The First Snow", instr: "Прочитай кусочки из главы и выбери слово.",
    items: [
      { id: "catch", t: "One little cat tries to {{*catch|wash|push}} a snowflake, but it melts at once." },
      { id: "melt", t: "One little cat tries to catch a snowflake, but it {{*melts|jumps|sleeps}} at once." },
      { id: "leave", t: "The cats {{*leave|hide|wash}} tiny paw prints in the fresh snow." },
      { id: "tiny", t: "The cats leave {{*tiny|huge|loud}} paw prints in the fresh snow." },
      { id: "paw-print", t: "The cats leave tiny {{*paw prints|wing prints|flower prints}} in the fresh snow." },
      { id: "fresh-snow", t: "The cats leave tiny paw prints in the {{*fresh snow|old bread|warm water}}." },
      { id: "winter", t: "{{*Winter|Summer|Autumn}} has arrived, and their adventures are just beginning!" },
      { id: "arrive", t: "Winter has {{*arrived|cooked|painted}}, and their adventures are just beginning!" },
      { id: "adventure", t: "Winter has arrived, and their {{*adventures|dinners|lessons}} are just beginning!" },
      { id: "begin", t: "Winter has arrived, and their adventures are just {{*beginning|closing|sleeping}}!" }
    ] },
  { type: "tf", title: "Верно или неверно?", short: "Верно?", instr: "Вспомни главу 1. Это верно или неверно?",
    items: [
      { "id": "melt", "t": "The little cat catches a snowflake, and it melts at once.", "ok": true },
      { "id": "leave", "t": "The cats leave big footprints in the snow.", "ok": false, "fix": "The cats leave tiny paw prints in the snow." },
      { "id": "fresh-snow", "t": "It is fresh snow.", "ok": true },
      { "id": "winter", "t": "Winter has arrived.", "ok": true },
      { "id": "begin", "t": "Their adventures are ending.", "ok": false, "fix": "Their adventures are just beginning." }
    ] },
  { type: "gaps", title: "Новые предложения", short: "Предложения", instr: "Это уже не из книжки! Прочитай и выбери подходящее слово.",
    items: [
      { id: "catch", t: "Can you {{*catch|throw|cut}} the ball, please?" },
      { id: "melt", t: "The ice cream will {{*melt|grow|sing}} in the sun." },
      { id: "leave", t: "Don't {{*leave|eat|wash}} your bag on the bus!" },
      { id: "tiny", t: "The kitten is very {{*tiny|heavy|loud}} — it can sit in my hand." },
      { id: "paw-print", t: "I can see a {{*paw print|footstep|flower}} in the snow — the cat was here!" },
      { id: "fresh-snow", t: "The children love to play in {{*fresh snow|old bread|warm water}} every winter morning." },
      { id: "winter", t: "{{*Winter|Summer|Autumn}} is the coldest season of the year." },
      { id: "arrive", t: "The train will {{*arrive|sleep|cook}} at the station at five o'clock." },
      { id: "adventure", t: "Our trip to the forest was a real {{*adventure|headache|chair}}!" },
      { id: "begin", t: "The lesson will {{*begin|finish|hide}} at nine o'clock." }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилось предложение.",
    items: [
      { id: "melt", q: "Котёнок пытается поймать снежинку, но она сразу тает.", s: "The little cat tries to catch a snowflake, but it melts at once." },
      { id: "fresh-snow", q: "Кошки оставляют крошечные следы лапок на свежем снегу.", s: "The cats leave tiny paw prints in the fresh snow." },
      { id: "adventure", q: "Зима пришла, и их приключения только начинаются.", s: "Winter has arrived, and their adventures are just beginning." }
    ] },
  { type: "gaps", title: "Впиши слово", short: "Впиши", instr: "Выбери слово из рамки и впиши его в предложение.",
    bank: ["catch", "melts", "leave", "tiny", "paw prints", "fresh snow", "Winter", "arrived", "adventures", "beginning"],
    items: [
      { id: "catch", t: "One little cat tries to [[catch]] a snowflake, but it melts at once." },
      { id: "melt", t: "One little cat tries to catch a snowflake, but it [[melts]] at once." },
      { id: "leave", t: "The cats [[leave]] tiny paw prints in the fresh snow." },
      { id: "tiny", t: "The cats leave [[tiny]] paw prints in the fresh snow." },
      { id: "paw-print", t: "The cats leave tiny [[paw prints]] in the fresh snow." },
      { id: "fresh-snow", t: "The cats leave tiny paw prints in the [[fresh snow]]." },
      { id: "winter", t: "[[Winter]] has arrived, and their adventures are just beginning!" },
      { id: "arrive", t: "Winter has [[arrived]], and their adventures are just beginning!" },
      { id: "adventure", t: "Winter has arrived, and their [[adventures]] are just beginning!" },
      { id: "begin", t: "Winter has arrived, and their adventures are just [[beginning]]!" }
    ] },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось слово.", ids: ["catch", "melt", "leave", "tiny", "winter", "arrive", "adventure", "begin"] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Прочитай перевод и напиши слово по-английски. Забыл — вернись к карточкам.", ids: ["catch", "melt", "leave", "tiny", "winter", "arrive", "adventure", "begin"] }
];
