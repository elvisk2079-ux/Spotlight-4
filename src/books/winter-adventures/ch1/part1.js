// TITLE: Chapter 1. The First Snow · Часть 1
// EYEBROW: Winter Adventures · Глава 1 из … · Часть 1
// SUB: Слова из первой половины главы 1: window, outside, cat, snowflake, fall, sky, puddle, freeze, frozen, icicle, hang, roof. Сначала карточки, потом задания одно за другим.
// BOARD: Твои слова
// HOME: ../index.html
// TABS: ch1
const META = { ls: "s4-winter-ch1-1" };
const P = [
  { id: "window", phrase: "window", ru: "окно" },
  { id: "outside", phrase: "outside", ru: "на улице, наружу" },
  { id: "cat", phrase: "cat", ru: "кот, кошка" },
  { id: "snowflake", phrase: "snowflake", ru: "снежинка" },
  { id: "fall", phrase: "fall", ru: "падать" },
  { id: "sky", phrase: "sky", ru: "небо" },
  { id: "puddle", phrase: "puddle", ru: "лужа" },
  { id: "freeze", phrase: "freeze", ru: "замерзать" },
  { id: "frozen", phrase: "frozen", ru: "замёрзший" },
  { id: "icicle", phrase: "icicle", ru: "сосулька" },
  { id: "hang", phrase: "hang", ru: "висеть" },
  { id: "roof", phrase: "roof", ru: "крыша" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на перевод." },
  { type: "ru2en", title: "Переведи на английский", short: "Перевод →", instr: "Прочитай по-русски и выбери перевод." },
  { type: "en2ru", title: "Переведи на русский", short: "Перевод ←", instr: "Прочитай по-английски и выбери перевод." },
  { type: "gaps", title: "Вспомни главу 1", short: "История", keepOrder: true, layout: "text", story: "Chapter 1. The First Snow", instr: "Прочитай кусочки из главы и выбери слово.",
    items: [
      { id: "window", t: "One December morning, Nika looks out of the {{*window|door|fridge}}." },
      { id: "outside", t: "Polina and Anya run {{*outside|upstairs|away}} with their cats." },
      { id: "cat", t: "Polina and Anya run outside with their {{*cats|dogs|rabbits}}." },
      { id: "snowflake", t: "Big white {{*snowflakes|leaves|stars}} are falling from the sky." },
      { id: "fall", t: "Big white snowflakes are {{*falling|flying|jumping}} from the sky." },
      { id: "sky", t: "Big white snowflakes are falling from the {{*sky|tree|roof}}." },
      { id: "puddle", t: "The {{*puddles|flowers|lights}} are frozen, and long icicles hang from the roof." },
      { id: "frozen", t: "The puddles are {{*frozen|warm|clean}}, and long icicles hang from the roof." },
      { id: "icicle", t: "The puddles are frozen, and long {{*icicles|ribbons|branches}} hang from the roof." },
      { id: "hang", t: "The puddles are frozen, and long icicles {{*hang|run|sing}} from the roof." },
      { id: "roof", t: "The puddles are frozen, and long icicles hang from the {{*roof|floor|table}}." }
    ] },
  { type: "tf", title: "Верно или неверно?", short: "Верно?", instr: "Вспомни главу 1. Это верно или неверно?",
    items: [
      { "id": "window", "t": "Nika looks out of the window.", "ok": true },
      { "id": "outside", "t": "It's raining outside.", "ok": false, "fix": "It's snowing outside." },
      { "id": "cat", "t": "Polina and Anya run outside with their cats.", "ok": true },
      { "id": "snowflake", "t": "The snowflakes are black.", "ok": false, "fix": "The snowflakes are white." },
      { "id": "frozen", "t": "The puddles are frozen.", "ok": true },
      { "id": "roof", "t": "The icicles hang from the floor.", "ok": false, "fix": "The icicles hang from the roof." }
    ] },
  { type: "gaps", title: "Новые предложения", short: "Предложения", instr: "Это уже не из книжки! Прочитай и выбери подходящее слово.",
    items: [
      { id: "window", t: "Open the {{*window|door|box}}, please! It's too hot in here." },
      { id: "outside", t: "Let's go {{*outside|upstairs|home}} and play in the snow!" },
      { id: "cat", t: "My {{*cat|dog|bird}} likes to sleep on the sofa." },
      { id: "snowflake", t: "Look at that beautiful {{*snowflake|raindrop|leaf}} on your coat!" },
      { id: "fall", t: "Leaves {{*fall|fly|swim}} from the trees in autumn." },
      { id: "sky", t: "The stars are in the {{*sky|ground|house}} at night." },
      { id: "puddle", t: "Don't jump in that {{*puddle|cupboard|chair}}, your shoes will get wet!" },
      { id: "freeze", t: "In winter, the lake starts to {{*freeze|melt|shine}}." },
      { id: "frozen", t: "The lake is {{*frozen|hot|soft}}, so we can't swim on it." },
      { id: "icicle", t: "A long {{*icicle|flower|feather}} is hanging from the window." },
      { id: "hang", t: "Please {{*hang|throw|hide}} your coat on the hook." },
      { id: "roof", t: "There is a lot of snow on the {{*roof|floor|table}} of the house." }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилось предложение.",
    items: [
      { id: "window", q: "Ника смотрит в окно.", s: "Nika looks out of the window." },
      { id: "snowflake", q: "Большие белые снежинки падают с неба.", s: "Big white snowflakes are falling from the sky." },
      { id: "frozen", q: "Лужи замёрзли, и с крыши свисают длинные сосульки.", s: "The puddles are frozen, and long icicles hang from the roof." }
    ] },
  { type: "gaps", title: "Впиши слово", short: "Впиши", instr: "Выбери слово из рамки и впиши его в предложение.",
    bank: ["window", "outside", "cats", "snowflakes", "falling", "sky", "puddles", "frozen", "icicles", "hang", "roof"],
    items: [
      { id: "window", t: "Nika looks out of the [[window]]." },
      { id: "outside", t: "Polina and Anya run [[outside]] with their cats." },
      { id: "cat", t: "Polina and Anya run outside with their [[cats]]." },
      { id: "snowflake", t: "Big white [[snowflakes]] are falling from the sky." },
      { id: "fall", t: "Big white snowflakes are [[falling]] from the sky." },
      { id: "sky", t: "Big white snowflakes are falling from the [[sky]]." },
      { id: "puddle", t: "The [[puddles]] are frozen, and long icicles hang from the roof." },
      { id: "frozen", t: "The puddles are [[frozen]], and long icicles hang from the roof." },
      { id: "icicle", t: "The puddles are frozen, and long [[icicles]] hang from the roof." },
      { id: "hang", t: "The puddles are frozen, and long icicles [[hang]] from the roof." },
      { id: "roof", t: "The puddles are frozen, and long icicles hang from the [[roof]]." }
    ] },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось слово.", ids: ["window", "outside", "cat", "snowflake", "fall", "sky", "puddle", "freeze", "frozen", "icicle", "hang", "roof"] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Прочитай перевод и напиши слово по-английски. Забыл — вернись к карточкам.", ids: ["window", "outside", "cat", "snowflake", "fall", "sky", "puddle", "freeze", "frozen", "icicle", "hang", "roof"] }
];
