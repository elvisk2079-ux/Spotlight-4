// TITLE: Chapter 1. The First Snow · Часть 1
// EYEBROW: Winter Adventures · Глава 1 из … · Часть 1
// SUB: Слова из первой половины главы 1: window, outside, cat, snowflake, fall, sky, puddle, freeze, frozen, icicle, hang, roof. Сначала карточки, потом задания одно за другим.
// BOARD: Твои слова
// HOME: ../index.html
// TABS: ch1
const META = { ls: "s4-winter-ch1-1" };
const P = [
  { id: "window", phrase: "window", ru: "окно", img: "wa-window" },
  { id: "outside", phrase: "outside", ru: "на улице, наружу", img: "wa-outside" },
  { id: "cat", phrase: "cat", ru: "кот, кошка", img: "wa-cat" },
  { id: "snowflake", phrase: "snowflake", ru: "снежинка", img: "wa-snowflake" },
  { id: "fall", phrase: "fall", ru: "падать", img: "wa-fall" },
  { id: "sky", phrase: "sky", ru: "небо", img: "wa-sky" },
  { id: "puddle", phrase: "puddle", ru: "лужа", img: "wa-puddle" },
  { id: "freeze", phrase: "freeze", ru: "замерзать", img: "wa-freeze" },
  { id: "frozen", phrase: "frozen", ru: "замёрзший", img: "wa-frozen" },
  { id: "icicle", phrase: "icicle", ru: "сосулька", img: "wa-icicle" },
  { id: "hang", phrase: "hang", ru: "висеть", img: "wa-hang" },
  { id: "roof", phrase: "roof", ru: "крыша", img: "wa-roof" }
];
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на перевод." },
  { type: "ru2en", title: "Переведи на английский", short: "Перевод →", instr: "Прочитай по-русски и выбери перевод." },
  { type: "en2ru", title: "Переведи на русский", short: "Перевод ←", instr: "Прочитай по-английски и выбери перевод." },
  { type: "gaps", title: "Вспомни главу 1", short: "История", keepOrder: true, layout: "text", story: "Chapter 1. The First Snow", instr: "Прочитай кусочки из главы и выбери слово.",
    items: [
      { id: "window", img: "wa-window", t: "One December morning, Nika looks out of the {{*window|door|fridge}}." },
      { id: "outside", img: "wa-outside", t: "Polina and Anya run {{*outside|upstairs|away}} with their cats." },
      { id: "cat", img: "wa-cat", t: "Polina and Anya run outside with their {{*cats|dogs|rabbits}}." },
      { id: "snowflake", img: "wa-snowflake", t: "Big white {{*snowflakes|leaves|stars}} are falling from the sky." },
      { id: "fall", img: "wa-fall", t: "Big white snowflakes are {{*falling|flying|jumping}} from the sky." },
      { id: "sky", img: "wa-sky", t: "Big white snowflakes are falling from the {{*sky|tree|roof}}." },
      { id: "puddle", img: "wa-puddle", t: "The {{*puddles|flowers|lights}} are frozen, and long icicles hang from the roof." },
      { id: "frozen", img: "wa-frozen", t: "The puddles are {{*frozen|warm|clean}}, and long icicles hang from the roof." },
      { id: "icicle", img: "wa-icicle", t: "The puddles are frozen, and long {{*icicles|ribbons|branches}} hang from the roof." },
      { id: "hang", img: "wa-hang", t: "The puddles are frozen, and long icicles {{*hang|run|sing}} from the roof." },
      { id: "roof", img: "wa-roof", t: "The puddles are frozen, and long icicles hang from the {{*roof|floor|table}}." }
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
      { id: "window", img: "wa-window", t: "Open the {{*window|door|box}}, please! It's too hot in here." },
      { id: "outside", img: "wa-outside", t: "Let's go {{*outside|upstairs|home}} and play in the snow!" },
      { id: "cat", img: "wa-cat", t: "My {{*cat|dog|bird}} likes to sleep on the sofa." },
      { id: "snowflake", img: "wa-snowflake", t: "Look at that beautiful {{*snowflake|raindrop|leaf}} on your coat!" },
      { id: "fall", img: "wa-fall", t: "Leaves {{*fall|fly|swim}} from the trees in autumn." },
      { id: "sky", img: "wa-sky", t: "The stars are in the {{*sky|ground|house}} at night." },
      { id: "puddle", img: "wa-puddle", t: "Don't jump in that {{*puddle|cupboard|chair}}, your shoes will get wet!" },
      { id: "freeze", img: "wa-freeze", t: "In winter, the lake starts to {{*freeze|melt|shine}}." },
      { id: "frozen", img: "wa-frozen", t: "The lake is {{*frozen|hot|soft}}, so we can't swim on it." },
      { id: "icicle", img: "wa-icicle", t: "A long {{*icicle|flower|feather}} is hanging from the window." },
      { id: "hang", img: "wa-hang", t: "Please {{*hang|throw|hide}} your coat on the hook." },
      { id: "roof", img: "wa-roof", t: "There is a lot of snow on the {{*roof|floor|table}} of the house." }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилось предложение.",
    items: [
      { id: "window", img: "wa-window", q: "Ника смотрит в окно.", s: "Nika looks out of the window." },
      { id: "snowflake", img: "wa-snowflake", q: "Большие белые снежинки падают с неба.", s: "Big white snowflakes are falling from the sky." },
      { id: "frozen", img: "wa-frozen", q: "Лужи замёрзли, и с крыши свисают длинные сосульки.", s: "The puddles are frozen, and long icicles hang from the roof." }
    ] },
  { type: "gaps", title: "Впиши слово", short: "Впиши", instr: "Выбери слово из рамки и впиши его в предложение.",
    bank: ["window", "outside", "cats", "snowflakes", "falling", "sky", "puddles", "frozen", "icicles", "hang", "roof"],
    items: [
      { id: "window", img: "wa-window", t: "Nika looks out of the [[window]]." },
      { id: "outside", img: "wa-outside", t: "Polina and Anya run [[outside]] with their cats." },
      { id: "cat", img: "wa-cat", t: "Polina and Anya run outside with their [[cats]]." },
      { id: "snowflake", img: "wa-snowflake", t: "Big white [[snowflakes]] are falling from the sky." },
      { id: "fall", img: "wa-fall", t: "Big white snowflakes are [[falling]] from the sky." },
      { id: "sky", img: "wa-sky", t: "Big white snowflakes are falling from the [[sky]]." },
      { id: "puddle", img: "wa-puddle", t: "The [[puddles]] are frozen, and long icicles hang from the roof." },
      { id: "frozen", img: "wa-frozen", t: "The puddles are [[frozen]], and long icicles hang from the roof." },
      { id: "icicle", img: "wa-icicle", t: "The puddles are frozen, and long [[icicles]] hang from the roof." },
      { id: "hang", img: "wa-hang", t: "The puddles are frozen, and long icicles [[hang]] from the roof." },
      { id: "roof", img: "wa-roof", t: "The puddles are frozen, and long icicles hang from the [[roof]]." }
    ] },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось слово.", ids: ["window", "outside", "cat", "snowflake", "fall", "sky", "puddle", "freeze", "frozen", "icicle", "hang", "roof"] },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Прочитай перевод и напиши слово по-английски. Забыл — вернись к карточкам.", ids: ["window", "outside", "cat", "snowflake", "fall", "sky", "puddle", "freeze", "frozen", "icicle", "hang", "roof"] }
];
