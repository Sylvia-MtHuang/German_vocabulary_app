let WORDS = [];
const VOCABULARY_URL = "vocabulary.txt";
const WORDBOOK_MANIFEST_URL = "wordbooks/manifest.json";
const IMAGE_MANIFEST_URL = "assets/vocab-images/manifest.json";
const CUSTOM_WORDBOOKS_KEY = "deutsch-memo-custom-wordbooks-v1";
const CUSTOM_ALL_WORDBOOK_ID = "custom-all";
const IMAGE_CACHE_KEY = Date.now();
let IMAGE_PATHS = new Map();
const failedQuizImages = new Set();
let WORDBOOKS = [];
let MANIFEST_WORDBOOKS = [];
let CHINESE_VOCABULARY = {};

const UI_LANGUAGE_KEY = "deutsch-memo-ui-language";
const CHINESE_UI = {
  "German Vocabulary Flashcards": "德语单词记忆卡",
  "App overview": "应用概览",
  "Interface language": "界面语言",
  "Learning stats": "学习统计",
  "Mastered": "已掌握",
  "Due now": "待复习",
  "Streak": "连续答对",
  "Words with a dynamic review interval of at least 7 days. A first-pass 'Know it' rating does not count as mastered.": "复习间隔达到至少 7 天的单词。初次学习时选择“认识”不会计为已掌握。",
  "Previously seen words whose dynamic next review time has arrived.": "已经学过、且到了下次复习时间的单词。",
  "Current run of correct review answers. Self-ratings on new cards are not counted.": "复习时连续答对的次数。新词的自我评分不计入。",
  "Wordbook": "词库",
  "Choose wordbook": "选择词库",
  "Loading wordbooks...": "正在加载词库…",
  "New session": "开始新一组",
  "Choose how many words to study": "选择本次学习的单词数量",
  "Choose word count": "选择单词数量",
  "Custom": "自定义",
  "All": "全部",
  "All ({count})": "全部（{count}）",
  "Number of words": "单词数量",
  "Number of words (1–{count})": "单词数量（1–{count}）",
  "Start studying": "开始学习",
  "Browse cards": "纯学习：浏览卡片",
  "Next card": "下一张",
  "Previous card": "上一张",
  "Cards complete": "卡片浏览完成",
  "You have viewed all cards in this session.": "本次卡片已全部浏览。",
  "Back to setup": "返回设置",
  "Session progress": "本次学习进度",
  "Reset learning history": "重置学习记录",
  "Learn": "学习",
  "Review": "复习",
  "Done": "完成",
  "Loading wordbook...": "正在加载词库…",
  "Wordbook missing": "无法加载词库",
  "Could not load the selected wordbook. Check the wordbook file and refresh.": "无法加载所选词库，请检查词库文件后刷新页面。",
  "No words found": "词库中没有单词",
  "{title} is empty or could not be parsed.": "{title}为空或无法读取。",
  "Could not load {title}.": "无法加载{title}。",
  "No vocabulary has been loaded yet.": "尚未加载单词，请等待词库加载完成。",
  "New to me": "不认识",
  "Almost": "有点印象",
  "Know it": "认识",
  "Play German pronunciation": "播放德语发音",
  "Visual cue for {word}": "{word}的记忆图片",
  "Word building memory aid": "构词记忆提示",
  "Word building": "构词记忆",
  "(pl.)": "（复数）",
  "plural": "复数",
  "Choose the correct meaning": "选择正确的释义",
  "Choose the correct article": "选择正确的冠词",
  "Choose the matching picture": "选择对应的图片",
  "Choose the matching German word": "选择对应的德语单词",
  "Picture to identify": "待识别的图片",
  "Picture option {number}": "图片选项 {number}",
  "Loading pictures...": "正在加载图片…",
  "Use a text question": "切换文字题",
  "Correct: {answer}": "回答正确：{answer}",
  "Your choice": "你的选择",
  "Correct choice": "正确选项",
  "Fill in the German word": "填写德语单词",
  "Type the German word": "输入德语单词",
  "Check": "检查答案",
  "Recall the word from the learning card.": "回想学习卡片中的单词。",
  "Write the German word or phrase from the learning card.": "填写学习卡片中的德语单词或短语。",
  "Correct": "回答正确",
  "Correct answer: {answer}": "正确答案：{answer}",
  "Review card": "查看学习卡片",
  "Continue": "继续",
  "Back to question": "返回题目",
  "Speech synthesis is not available in this browser.": "此浏览器不支持语音播放。",
  "No German voice was found. Install a German language voice in your OS/browser, then reopen the app.": "未找到德语语音。请在系统或浏览器中安装德语语音后，重新打开应用。",
  "This session is complete. Words answered incorrectly were returned to the queue and practiced again.": "本次学习已完成。答错的单词已重新加入队列，并再次练习。",
  "Study again": "再学一组",
  "Choose count": "重新选择数量",
  "Custom wordbook": "自定义词库",
  "Custom vocabulary": "自定义词汇",
  "Choose one TXT unit or study them all.": "选择一个 TXT 单元，或复习全部单元。",
  "All custom vocabulary": "全部自定义词汇",
  "All imported TXT units": "所有已导入的 TXT 单元",
  "{count} cards · {units} units": "{count} 张卡片 · {units} 个单元",
  "{count} cards · {source}": "{count} 张卡片 · {source}",
  "Back to wordbooks": "返回词库",
  "Study all": "复习全部",
  "Study this unit": "复习这个单元",
  "Import a TXT unit": "导入 TXT 单元",
  "Unit name": "单元名称",
  "Choose TXT file": "选择 TXT 文件",
  "Import or replace unit": "导入或替换单元",
  "Each TXT file becomes one review unit.": "每个 TXT 文件会成为一个复习单元。",
  "Required columns: German | English meaning | German example | English example. Optional: memory aid | image or plural | plural | Chinese meaning | Chinese example.": "必填列：德语 | 英文释义 | 德语例句 | 英文例句。可选列：记忆提示 | 图片或复数 | 复数 | 中文释义 | 中文例句。",
  "Choose a TXT file and enter a unit name.": "请选择 TXT 文件并输入单元名称。",
  "The TXT file contains no readable vocabulary.": "TXT 文件中没有可读取的词汇。",
  "{title} imported as a unit with {count} cards.": "已将 {title} 作为单元导入，共 {count} 张卡片。",
  "Imported TXT": "导入的 TXT",
  "Your editable vocabulary.txt file.": "你可以编辑的自定义单词列表。",
  "Goethe-Institut A1 level": "歌德 A1 词库",
  "Expanded A1 set based on the Goethe A1 wordlist.": "根据歌德 A1 官方词表整理。",
  "Goethe-Institut A2 level": "歌德 A2 词库",
  "Complete A2 vocabulary with short everyday examples.": "完整 A2 词表，配有简短日常例句。",
  "Local custom list": "本地自定义词库",
  "Goethe-Zertifikat A1 wordlist reference": "歌德 A1 官方词表",
  "Goethe-Zertifikat A2 official wordlist": "歌德 A2 官方词表",
  "Goethe-Institut B1 level": "歌德 B1 词库",
  "B1 vocabulary with short everyday examples.": "B1 词表，配有简短日常例句。",
  "Goethe-Zertifikat B1 official wordlist": "歌德 B1 官方词表",
  "{count} cards loaded.": "已加载 {count} 张卡片。",
  "{count} cards loaded. Source: {source}": "已加载 {count} 张卡片。来源：{source}",
  "{title}: {count} cards loaded.": "{title}：已加载 {count} 张卡片。",
  "{title}: {count} cards loaded. Source: {source}": "{title}：已加载 {count} 张卡片。来源：{source}",
  "No cards loaded yet.": "尚未加载卡片。",
  "No cards loaded yet. Source: {source}": "尚未加载卡片。来源：{source}",
  "{title}: no cards loaded yet.": "{title}：尚未加载卡片。",
  "{title}: no cards loaded yet. Source: {source}": "{title}：尚未加载卡片。来源：{source}"
};
let uiLanguage = loadLanguage();

function loadLanguage() {
  try {
    return localStorage.getItem(UI_LANGUAGE_KEY) === "zh" ? "zh" : "en";
  } catch {
    return "en";
  }
}

function chineseText(text, term = "") {
  if (Object.hasOwn(CHINESE_UI, text)) return CHINESE_UI[text];
  if (Object.hasOwn(CHINESE_VOCABULARY, `${term} | ${text}`)) return CHINESE_VOCABULARY[`${term} | ${text}`];
  return Object.hasOwn(CHINESE_VOCABULARY, text) ? CHINESE_VOCABULARY[text] : text;
}

function t(key, values = {}) {
  const translate = value => uiLanguage === "zh" ? chineseText(value, values.term) : value;
  const text = translate(key);
  return text.replace(/\{(\w+)\}/g, (_, name) => {
    const value = String(values[name] ?? "");
    return translate(value);
  });
}

function uiText(key) {
  return `<span data-i18n="${escapeAttribute(key)}">${escapeAttribute(t(key))}</span>`;
}

function vocabularyText(text, term = "") {
  return `<span data-i18n="${escapeAttribute(text)}" data-i18n-context="${escapeAttribute(term)}" data-content-language lang="${uiLanguage === "zh" ? "zh-CN" : "en"}">${escapeAttribute(t(text, {term}))}</span>`;
}

function setText(element, key, values = {}) {
  element.dataset.i18n = key;
  element.i18nValues = values;
  element.textContent = t(key, values);
}

function setLanguage(language) {
  uiLanguage = language === "zh" ? "zh" : "en";
  try {
    localStorage.setItem(UI_LANGUAGE_KEY, uiLanguage);
  } catch {
    // Language switching still works when browser storage is unavailable.
  }
  document.documentElement.lang = uiLanguage === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n, element.i18nValues || {term: element.dataset.i18nContext});
  });
  document.querySelectorAll("[data-content-language]").forEach(element => {
    element.lang = uiLanguage === "zh" ? "zh-CN" : "en";
  });
  for (const attribute of ["title", "aria-label", "alt"]) {
    document.querySelectorAll(`[data-i18n-${attribute}]`).forEach(element => {
      const values = element.dataset.i18nValues ? JSON.parse(element.dataset.i18nValues) : {};
      element.setAttribute(attribute, t(element.getAttribute(`data-i18n-${attribute}`), values));
    });
  }
  document.querySelectorAll("[data-language]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.language === uiLanguage));
  });
  if (WORDBOOKS.length) renderCustomWordbooks();
}


const DEFAULT_WORDBOOKS = [
  {
    id: "custom-unit-8",
    title: "Schritte PLUS B1.2 · Unit 8",
    description: "Unter Kollegen · 42 cards",
    url: VOCABULARY_URL,
    source: "Schritte PLUS B1.2 · Unit 8",
    group: "custom",
    rangeStart: 0,
    rangeCount: 42,
    cardCount: 42,
    legacyId: "custom"
  },
  {
    id: "custom-unit-9",
    title: "Schritte PLUS B1.2 · Unit 9",
    description: "Virtuelle Welt · 49 cards",
    url: VOCABULARY_URL,
    source: "Schritte PLUS B1.2 · Unit 9",
    group: "custom",
    rangeStart: 42,
    rangeCount: 49,
    cardCount: 49,
    legacyId: "custom"
  }
];

const BUILT_IN_PLURALS = {
  abfahrt: "die Abfahrten",
  adresse: "die Adressen",
  anfang: "die Anfaenge",
  ankunft: "die Ankuenfte",
  anmeldung: "die Anmeldungen",
  anruf: "die Anrufe",
  antwort: "die Antworten",
  anzeige: "die Anzeigen",
  apartment: "die Apartments",
  apfel: "die Aepfel",
  arbeitsplatz: "die Arbeitsplaetze",
  arm: "die Arme",
  arzt: "die Aerzte",
  aufgabe: "die Aufgaben",
  aufzug: "die Aufzuege",
  auge: "die Augen",
  ausflug: "die Ausfluege",
  ausgang: "die Ausgaenge",
  auskunft: "die Auskuenfte",
  ausweis: "die Ausweise",
  auto: "die Autos",
  autobahn: "die Autobahnen",
  automat: "die Automaten",
  baby: "die Babys",
  baeckerei: "die Baeckereien",
  bad: "die Baeder",
  bahn: "die Bahnen",
  bahnhof: "die Bahnhoefe",
  bahnsteig: "die Bahnsteige",
  balkon: "die Balkone",
  banane: "die Bananen",
  bank: "die Banken",
  bauch: "die Baeuche",
  baum: "die Baeume",
  beamte: "die Beamten",
  bein: "die Beine",
  beispiel: "die Beispiele",
  beruf: "die Berufe",
  bett: "die Betten",
  bier: "die Biere",
  bild: "die Bilder",
  birne: "die Birnen",
  bitte: "die Bitten",
  bleistift: "die Bleistifte",
  blick: "die Blicke",
  blume: "die Blumen",
  bogen: "die Boegen",
  brief: "die Briefe",
  briefmarke: "die Briefmarken",
  brot: "die Brote",
  broetchen: "die Broetchen",
  bruder: "die Brueder",
  buch: "die Buecher",
  buchstabe: "die Buchstaben",
  bus: "die Busse",
  cafe: "die Cafes",
  computer: "die Computer",
  dame: "die Damen",
  datum: "die Daten",
  dienstag: "die Dienstage",
  doktor: "die Doktoren",
  doppelzimmer: "die Doppelzimmer",
  dorf: "die Doerfer",
  drucker: "die Drucker",
  durchsage: "die Durchsagen",
  dusche: "die Duschen",
  ecke: "die Ecken",
  ehefrau: "die Ehefrauen",
  ehemann: "die Ehemaenner",
  ei: "die Eier",
  einkauf: "die Einkaeufe",
  einladung: "die Einladungen",
  eingang: "die Eingaenge",
  eintritt: "die Eintritte",
  einwohner: "die Einwohner",
  einzelzimmer: "die Einzelzimmer",
  email: "die E-Mails",
  ende: "die Enden",
  entschuldigung: "die Entschuldigungen",
  erwachsene: "die Erwachsenen",
  fahrrad: "die Fahrraeder",
  fahrkarte: "die Fahrkarten",
  fahrplan: "die Fahrplaene",
  familie: "die Familien",
  farbe: "die Farben",
  fenster: "die Fenster",
  flughafen: "die Flughaefen",
  formular: "die Formulare",
  foto: "die Fotos",
  frage: "die Fragen",
  frau: "die Frauen",
  freund: "die Freunde",
  freundin: "die Freundinnen",
  fruehstueck: "die Fruehstuecke",
  fuss: "die Fuesse",
  garten: "die Gaerten",
  gast: "die Gaeste",
  geburtstag: "die Geburtstage",
  geschaeft: "die Geschaefte",
  geschenk: "die Geschenke",
  geschichte: "die Geschichten",
  gesicht: "die Gesichter",
  gespraech: "die Gespraeche",
  getraenk: "die Getraenke",
  glas: "die Glaeser",
  gleis: "die Gleise",
  gruppe: "die Gruppen",
  gruss: "die Gruesse",
  haltestelle: "die Haltestellen",
  hand: "die Haende",
  handy: "die Handys",
  haus: "die Haeuser",
  hemd: "die Hemden",
  hilfe: "die Hilfen",
  hose: "die Hosen",
  hotel: "die Hotels",
  hund: "die Hunde",
  information: "die Informationen",
  jacke: "die Jacken",
  jahr: "die Jahre",
  junge: "die Jungen",
  kaffee: "die Kaffees",
  karte: "die Karten",
  kartoffel: "die Kartoffeln",
  kasse: "die Kassen",
  kind: "die Kinder",
  kindergarten: "die Kindergaerten",
  kino: "die Kinos",
  kiosk: "die Kioske",
  klasse: "die Klassen",
  kleid: "die Kleider",
  koffer: "die Koffer",
  kollege: "die Kollegen",
  kollegin: "die Kolleginnen",
  kopf: "die Koepfe",
  krankenhaus: "die Krankenhaeuser",
  kreditkarte: "die Kreditkarten",
  kuchen: "die Kuchen",
  kueche: "die Kuechen",
  kuehlschrank: "die Kuehlschraenke",
  laden: "die Laeden",
  land: "die Laender",
  leben: "die Leben",
  lehrer: "die Lehrer",
  lehrerin: "die Lehrerinnen",
  licht: "die Lichter",
  lokal: "die Lokale",
  loesung: "die Loesungen",
  markt: "die Maerkte",
  maschine: "die Maschinen",
  medikament: "die Medikamente",
  meer: "die Meere",
  mensch: "die Menschen",
  miete: "die Mieten",
  milch: "die Milch",
  minute: "die Minuten",
  mittag: "die Mittage",
  mittagessen: "die Mittagessen",
  mitte: "die Mitten",
  moment: "die Momente",
  montag: "die Montage",
  monat: "die Monate",
  morgen: "die Morgen",
  mutter: "die Muetter",
  muetze: "die Muetzen",
  nachmittag: "die Nachmittage",
  nacht: "die Naechte",
  name: "die Namen",
  nummer: "die Nummern",
  ort: "die Orte",
  papier: "die Papiere",
  park: "die Parks",
  partner: "die Partner",
  party: "die Partys",
  pause: "die Pausen",
  plan: "die Plaene",
  platz: "die Plaetze",
  postkarte: "die Postkarten",
  preis: "die Preise",
  problem: "die Probleme",
  programm: "die Programme",
  prospekt: "die Prospekte",
  raum: "die Raeume",
  raucher: "die Raucher",
  rechnung: "die Rechnungen",
  restaurant: "die Restaurants",
  saft: "die Saefte",
  sache: "die Sachen",
  schluessel: "die Schluessel",
  schrank: "die Schraenke",
  schuh: "die Schuhe",
  schule: "die Schulen",
  schueler: "die Schueler",
  schwester: "die Schwestern",
  see: "die Seen",
  seite: "die Seiten",
  sendung: "die Sendungen",
  sohn: "die Soehne",
  sommer: "die Sommer",
  sonne: "die Sonnen",
  sprache: "die Sprachen",
  stadt: "die Staedte",
  stelle: "die Stellen",
  stift: "die Stifte",
  strasse: "die Strassen",
  strassenbahn: "die Strassenbahnen",
  stuhl: "die Stuehle",
  stunde: "die Stunden",
  supermarkt: "die Supermaerkte",
  suppe: "die Suppen",
  tasche: "die Taschen",
  tasse: "die Tassen",
  taxi: "die Taxis",
  tee: "die Tees",
  telefon: "die Telefone",
  termin: "die Termine",
  text: "die Texte",
  theater: "die Theater",
  thema: "die Themen",
  tisch: "die Tische",
  tochter: "die Toechter",
  toilette: "die Toiletten",
  treppe: "die Treppen",
  tuer: "die Tueren",
  uhr: "die Uhren",
  unterschrift: "die Unterschriften",
  urlaub: "die Urlaube",
  vater: "die Vaeter",
  vorwahl: "die Vorwahlen",
  wasser: "die Wasser",
  wecker: "die Wecker",
  wetter: "die Wetter",
  woche: "die Wochen",
  wochenende: "die Wochenenden",
  wohnung: "die Wohnungen",
  wort: "die Woerter",
  zahl: "die Zahlen",
  zahn: "die Zaehne",
  zeit: "die Zeiten",
  zeitung: "die Zeitungen",
  zentrum: "die Zentren",
  zimmer: "die Zimmer",
  zug: "die Zuege",
  abmeldung: "die Abmeldungen",
  bestaetigung: "die Bestaetigungen",
  aenderung: "die Aenderungen",
  nachricht: "die Nachrichten",
  hinweis: "die Hinweise",
  fehler: "die Fehler",
  moeglichkeit: "die Moeglichkeiten",
  grund: "die Gruende",
  entscheidung: "die Entscheidungen",
  meinung: "die Meinungen",
  erfahrung: "die Erfahrungen",
  uebung: "die Uebungen",
  pruefung: "die Pruefungen",
  bedeutung: "die Bedeutungen",
  verbindung: "die Verbindungen",
  umgebung: "die Umgebungen",
  kreuzung: "die Kreuzungen",
  ampel: "die Ampeln",
  verspaetung: "die Verspaetungen",
  kontrolle: "die Kontrollen",
  praxis: "die Praxen",
  schmerz: "die Schmerzen",
  erkaeltung: "die Erkaeltungen",
  quittung: "die Quittungen",
  ueberweisung: "die Ueberweisungen",
  konto: "die Konten",
  versicherung: "die Versicherungen",
  vertrag: "die Vertraege",
  kuendigung: "die Kuendigungen",
  frist: "die Fristen",
  antrag: "die Antraege",
  kopie: "die Kopien",
  dokument: "die Dokumente",
  bewilligung: "die Bewilligungen",
  heizung: "die Heizungen",
  geschirrspueler: "die Geschirrspueler",
  einkaufswagen: "die Einkaufswagen",
  rabatt: "die Rabatte",
  groesse: "die Groessen",
  mieterin: "die Mieterinnen",
  terrasse: "die Terrassen"
};

const STORAGE_KEY = "nini-gigi-german-memory-v1";
function createDefaultState() {
  return {
    selectedWordbookId: "custom",
    selectedCount: 10,
    customCount: "",
    streak: 0,
    records: {}
  };
}
const DEFAULT_EASE_FACTOR = 2.5;
const MIN_EASE_FACTOR = 1.3;
const MAX_EASE_FACTOR = 3.2;
const DAY_MS = 24 * 60 * 60 * 1000;
const LEARNING_STEPS_MS = [0, 5 * 60_000, 20 * 60_000];
const MAX_INTERVAL_DAYS = 180;
const SWIPE_THRESHOLD = 84;
const SWIPE_EXIT_MS = 260;
const SWIPE_RATING_DIRECTIONS = {
  0: "left",
  1: "down",
  2: "right"
};
const BUILT_IN_MEMORY_AIDS = {
  schalten: [
    ["schalten", "to switch"],
    ["einschalten / ausschalten", "to switch on / off"],
    ["umschalten", "to switch over; change channels"]
  ],
  gerecht: [
    ["gerecht", "fair"],
    ["un-", "not; opposite"],
    ["ungerecht", "unfair"]
  ],
  entwicklung: [
    ["entwickeln", "to develop"],
    ["-ung", "turns a verb into a noun"]
  ],
  forschung: [
    ["forschen", "to research"],
    ["-ung", "turns a verb into a noun"]
  ],
  abmeldung: [
    ["ab-", "off; away"],
    ["die Meldung", "notice; report"],
    ["merken", "Think of signing yourself 'off the register'."]
  ],
  bestaetigung: [
    ["bestätigen", "to confirm"],
    ["-ung", "turns a verb into a noun"],
    ["merken", "A Bestätigung is the result of confirming something."]
  ],
  aenderung: [
    ["ändern", "to change"],
    ["-ung", "turns a verb into a noun"],
    ["merken", "An Änderung is the result of changing something."]
  ],
  moeglichkeit: [
    ["möglich", "possible"],
    ["-keit", "forms an abstract noun"],
    ["merken", "Möglichkeit is the state or option of something being possible."]
  ],
  entscheidung: [
    ["entscheiden", "to decide"],
    ["-ung", "turns a verb into a noun"],
    ["merken", "An Entscheidung is the result of deciding."]
  ],
  meinung: [
    ["meinen", "to think; mean"],
    ["-ung", "turns a verb into a noun"],
    ["merken", "A Meinung is what someone thinks or means."]
  ],
  erfahrung: [
    ["erfahren", "to experience; find out"],
    ["-ung", "turns a verb into a noun"],
    ["merken", "An Erfahrung is something you have experienced."]
  ],
  uebung: [
    ["üben", "to practice"],
    ["-ung", "turns a verb into a noun"],
    ["merken", "Eine Übung is the act/result of practicing."]
  ],
  pruefung: [
    ["prüfen", "to check; examine"],
    ["-ung", "turns a verb into a noun"],
    ["merken", "Eine Prüfung is a checking or examination."]
  ],
  bedeutung: [
    ["bedeuten", "to mean"],
    ["-ung", "turns a verb into a noun"],
    ["merken", "Bedeutung is what something means."]
  ],
  verbindung: [
    ["verbinden", "to connect"],
    ["-ung", "turns a verb into a noun"],
    ["merken", "Eine Verbindung is the result of connecting."]
  ],
  kreuzung: [
    ["das Kreuz", "cross"],
    ["-ung", "noun ending"],
    ["merken", "Eine Kreuzung is where roads cross."]
  ],
  fahrplan: [
    ["fahren", "to travel; drive"],
    ["der Plan", "plan"],
    ["merken", "Der Fahrplan is the travel plan: the timetable."]
  ],
  verspaetung: [
    ["spät", "late"],
    ["-ung", "turns a verb/adjective idea into a noun"],
    ["merken", "Verspätung is the state/result of being late."]
  ],
  kontrolle: [
    ["kontrollieren", "to check; control"],
    ["merken", "Kontrolle is the act of checking or controlling."]
  ],
  erkaeltung: [
    ["kalt", "cold"],
    ["sich erkälten", "to catch a cold"],
    ["-ung", "noun ending"],
    ["merken", "Eine Erkältung is the cold you caught."]
  ],
  rechnung: [
    ["rechnen", "to calculate"],
    ["-ung", "turns a verb into a noun"],
    ["merken", "Eine Rechnung is a calculation on paper: bill or invoice."]
  ],
  ueberweisung: [
    ["über", "over; across"],
    ["weisen", "to direct; transfer"],
    ["-ung", "noun ending"],
    ["merken", "Eine Überweisung directs money across to another account."]
  ],
  bargeld: [
    ["bar", "cash; bare"],
    ["das Geld", "money"],
    ["merken", "Bargeld is money you have directly in cash."]
  ],
  versicherung: [
    ["sicher", "safe; certain"],
    ["versichern", "to insure; assure"],
    ["-ung", "noun ending"],
    ["merken", "Versicherung makes something financially safe."]
  ],
  kuendigung: [
    ["kündigen", "to cancel; give notice"],
    ["-ung", "noun ending"],
    ["merken", "Eine Kündigung is the notice that cancels something."]
  ],
  unterschrift: [
    ["unter", "under"],
    ["die Schrift", "writing"],
    ["merken", "Die Unterschrift is the writing under a document: signature."]
  ],
  bewilligung: [
    ["bewilligen", "to approve; grant"],
    ["-ung", "noun ending"],
    ["merken", "Eine Bewilligung is official consent or authorization."]
  ],
  nebenkosten: [
    ["neben", "beside; additional"],
    ["die Kosten", "costs"],
    ["merken", "Nebenkosten are costs beside the main rent."]
  ],
  heizung: [
    ["heizen", "to heat"],
    ["-ung", "noun ending"],
    ["merken", "Die Heizung is the heating system or act of heating."]
  ],
  geschirrspueler: [
    ["das Geschirr", "dishes"],
    ["spülen", "to rinse; wash"],
    ["-er", "machine/person that does something"],
    ["merken", "Der Geschirrspüler is the machine that washes dishes."]
  ],
  einkaufswagen: [
    ["einkaufen", "to shop"],
    ["der Wagen", "cart; vehicle"],
    ["merken", "Der Einkaufswagen is the cart for shopping."]
  ],
  angebot: [
    ["anbieten", "to offer"],
    ["merken", "Ein Angebot is something offered to you."]
  ]
};

let state = loadState();
let session = [];
let cardOnly = false;
let sessionTotal = 0;
let wordbookLoadId = 0;
let browseHistory = [];
let currentItem = null;
let locked = false;
let autoAdvanceTimer = null;
let cachedVoices = [];
let voicesReady = false;
let speechRequestId = 0;
let swipeState = null;
let promotePreviewOnNextRender = false;
let missedReviewContext = null;

const setupView = document.querySelector("#setupView");
const customWordbookView = document.querySelector("#customWordbookView");
const customWordbookList = document.querySelector("#customWordbookList");
const customWordbookBack = document.querySelector("#customWordbookBack");
const customWordbookForm = document.querySelector("#customWordbookForm");
const customWordbookTitle = document.querySelector("#customWordbookTitle");
const customWordbookFile = document.querySelector("#customWordbookFile");
const customWordbookStatus = document.querySelector("#customWordbookStatus");
const studyView = document.querySelector("#studyView");
const wordbookPicker = document.querySelector("#wordbookPicker");
const wordbookSummary = document.querySelector("#wordbookSummary");
const countPicker = document.querySelector("#countPicker");
const allCountOption = document.querySelector("#allCountOption");
const customCountField = document.querySelector("#customCountField");
const customCountLabel = document.querySelector("#customCountLabel");
const customCountInput = document.querySelector("#customCount");
const startButton = document.querySelector("#startButton");
const browseButton = document.querySelector("#browseButton");
const backButton = document.querySelector("#backButton");
const resetButton = document.querySelector("#resetButton");
const cardStack = document.querySelector(".card-stack");
const nextCardPreview = document.querySelector("#nextCardPreview");
const card = document.querySelector("#card");
const cardContent = document.querySelector("#cardContent");
const actions = document.querySelector("#actions");
const feedback = document.querySelector("#feedback");
const modePill = document.querySelector("#modePill");
const progressBar = document.querySelector("#progressBar");
const progressText = document.querySelector("#progressText");
const knownCount = document.querySelector("#knownCount");
const dueCount = document.querySelector("#dueCount");
const streakCount = document.querySelector("#streakCount");

async function loadVocabulary() {
  setLanguage(uiLanguage);
  startButton.disabled = true;
  browseButton.disabled = true;
  setText(startButton, "Loading wordbook...");

  try {
    const response = await fetch("wordbooks/zh-CN.json?v=20261003-content", { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load Chinese vocabulary");
    CHINESE_VOCABULARY = await response.json();
    await loadImageManifest();
    await loadWordbooks();
    syncWordbookPicker();
    await loadSelectedWordbook();
  } catch (error) {
    WORDS = [];
    setText(startButton, "Wordbook missing");
    setText(feedback, "Could not load the selected wordbook. Check the wordbook file and refresh.");
  }
}

async function loadWordbooks() {
  try {
    const response = await fetch(`${WORDBOOK_MANIFEST_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error("No wordbook manifest");
    const entries = await response.json();
    const parsed = Array.isArray(entries) ? entries.map(normalizeWordbook).filter(Boolean) : [];
    MANIFEST_WORDBOOKS = parsed.length ? parsed : DEFAULT_WORDBOOKS;
  } catch {
    MANIFEST_WORDBOOKS = DEFAULT_WORDBOOKS;
  }

  WORDBOOKS = withCustomAggregate(mergeCustomWordbooks(MANIFEST_WORDBOOKS, loadSavedCustomWordbooks()));

  if (state.selectedWordbookId === "custom") {
    state.selectedWordbookId = CUSTOM_ALL_WORDBOOK_ID;
    saveState();
  } else if (!WORDBOOKS.some((wordbook) => wordbook.id === state.selectedWordbookId)) {
    state.selectedWordbookId = WORDBOOKS[0].id;
    saveState();
  }
}

function normalizeWordbook(entry) {
  if (!entry || typeof entry !== "object") return null;
  const id = String(entry.id || "").trim();
  const title = String(entry.title || "").trim();
  const url = String(entry.url || "").trim();
  if (!id || !title || !url) return null;
  return {
    id,
    title,
    url,
    description: String(entry.description || "").trim(),
    source: String(entry.source || "").trim(),
    group: String(entry.group || "").trim(),
    text: String(entry.text || ""),
    rangeStart: Math.max(0, Number(entry.rangeStart) || 0),
    rangeCount: Math.max(0, Number(entry.rangeCount) || 0),
    cardCount: Math.max(0, Number(entry.cardCount) || 0),
    legacyId: String(entry.legacyId || "").trim(),
    aggregate: Boolean(entry.aggregate)
  };
}

function loadSavedCustomWordbooks() {
  try {
    const saved = JSON.parse(localStorage.getItem(CUSTOM_WORDBOOKS_KEY) || "[]");
    return Array.isArray(saved) ? saved.map(normalizeSavedCustomWordbook).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function normalizeSavedCustomWordbook(entry) {
  if (!entry || typeof entry !== "object") return null;
  const title = String(entry.title || "").trim();
  const text = String(entry.text || "").trim();
  if (!title || !text) return null;
  return {
    id: String(entry.id || `custom-${slugify(title)}`).trim(),
    title,
    text,
    description: String(entry.description || "").trim(),
    source: "Imported TXT",
    group: "custom",
    rangeStart: 0,
    rangeCount: 0,
    cardCount: parseVocabulary(text).length,
    legacyId: String(entry.legacyId || "").trim(),
    aggregate: false
  };
}

function mergeCustomWordbooks(manifestBooks, savedBooks) {
  const books = manifestBooks.map((book) => ({...book}));
  savedBooks.map(normalizeSavedCustomWordbook).filter(Boolean).forEach((saved) => {
    const index = books.findIndex((book) => book.id === saved.id || (book.group === "custom" && book.title.toLowerCase() === saved.title.toLowerCase()));
    if (index >= 0) books[index] = {...books[index], ...saved, id: books[index].id, rangeStart: 0, rangeCount: 0};
    else books.push(saved);
  });
  return books;
}

function getCustomUnits(books = WORDBOOKS) {
  return books.filter((wordbook) => wordbook.group === "custom" && !wordbook.aggregate && wordbook.id !== CUSTOM_ALL_WORDBOOK_ID);
}

function withCustomAggregate(books) {
  const actualBooks = books.filter((wordbook) => !wordbook.aggregate && wordbook.id !== CUSTOM_ALL_WORDBOOK_ID);
  const units = getCustomUnits(actualBooks);
  const aggregate = {
    id: CUSTOM_ALL_WORDBOOK_ID,
    title: "All custom vocabulary",
    description: `${units.length} TXT units`,
    source: "All imported TXT units",
    group: "custom",
    aggregate: true,
    cardCount: units.reduce((sum, unit) => sum + unit.cardCount, 0)
  };
  return [aggregate, ...actualBooks];
}

async function loadUnitWords(wordbook) {
  let text = wordbook.text;
  if (!text) {
    if (!wordbook.url) return [];
    const response = await fetch(`${wordbook.url}?t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load ${wordbook.url}`);
    text = await response.text();
  }
  const parsed = parseVocabulary(text);
  const words = wordbook.rangeCount
    ? parsed.slice(wordbook.rangeStart, wordbook.rangeStart + wordbook.rangeCount)
    : parsed;
  return words.map((word) => ({...word, unitId: wordbook.id, legacyId: wordbook.legacyId || ""}));
}

async function loadSelectedWordbook() {
  const loadId = ++wordbookLoadId;
  const wordbook = getSelectedWordbook();
  WORDS = [];
  updateCountLimit();
  startButton.disabled = true;
  browseButton.disabled = true;
  setText(startButton, "Loading wordbook...");
  setText(feedback, "");

  try {
    const units = wordbook.aggregate ? getCustomUnits() : [wordbook];
    const results = await Promise.allSettled(units.map(loadUnitWords));
    if (loadId !== wordbookLoadId) return;
    WORDS = results.flatMap((result) => result.status === "fulfilled" ? result.value : []);
    applyCustomTranslations(WORDS);
    pruneOldRecords();

    if (!WORDS.length) {
      setText(startButton, "No words found");
      setText(wordbookSummary, "{title} is empty or could not be parsed.", {title: wordbook.title});
      return;
    }

    startButton.disabled = false;
    browseButton.disabled = false;
    setText(startButton, "Start studying");
    renderWordbookSummary();
    renderStats();
  } catch {
    if (loadId !== wordbookLoadId) return;
    WORDS = [];
    setText(startButton, "Wordbook missing");
    setText(wordbookSummary, "Could not load {title}.", {title: wordbook.title});
    renderStats();
  } finally {
    if (loadId === wordbookLoadId) updateCountLimit();
  }
}

function applyCustomTranslations(words) {
  words.forEach((word) => {
    if (word.meaningZh) CHINESE_VOCABULARY[`${word.word} | ${word.meaning}`] = word.meaningZh;
    if (word.translationZh) CHINESE_VOCABULARY[word.translation] = word.translationZh;
  });
}

function getSelectedWordbook() {
  return WORDBOOKS.find((wordbook) => wordbook.id === state.selectedWordbookId) || WORDBOOKS[0] || DEFAULT_WORDBOOKS[0];
}

async function loadImageManifest() {
  try {
    const response = await fetch(`${IMAGE_MANIFEST_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error("No image manifest");
    const entries = await response.json();
    IMAGE_PATHS = parseImageManifest(Array.isArray(entries) ? entries : []);
  } catch {
    IMAGE_PATHS = new Map();
  }
}

function parseImageManifest(entries) {
  const paths = new Map();
  entries.forEach((entry) => {
    const parsed = parseImageManifestEntry(entry);
    if (!parsed) return;

    const { id, path, extension } = parsed;

    if (extension === "png" || extension === "jpg" || extension === "jpeg" || extension === "webp") {
      paths.set(id, path);
      return;
    }

    if (!paths.has(id)) paths.set(id, path);
  });
  return paths;
}

function parseImageManifestEntry(entry) {
  let id = "";
  let filename = "";

  if (typeof entry === "string") {
    filename = entry.trim();
  } else if (entry && typeof entry === "object") {
    id = String(entry.id || "").trim();
    filename = String(entry.file || entry.path || entry.filename || "").trim();
  }

  if (!filename) return null;

  const basename = filename.split(/[\\/]/).pop();
  const match = basename.match(/^(.+)\.(png|jpe?g|webp|svg)$/i);
  const inferredId = match ? match[1] : basename;
  const extension = match ? match[2].toLowerCase() : "svg";
  const path = /^https?:\/\//i.test(filename) || filename.startsWith("assets/") ? filename : `assets/vocab-images/${filename}`;

  return {
    id: id || inferredId,
    path,
    extension
  };
}

function parseVocabulary(text) {
  const cleaned = text.replace(/^\uFEFF/, "").trim();
  if (!cleaned) return [];

  const richLines = cleaned
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => line.includes("|") || line.includes("\t"));

  const rawEntries = richLines.length
    ? richLines.map(parseRichVocabularyLine)
    : cleaned.split(/[,;\r\n]+/).map((term) => ({ term: term.trim() }));

  const usedIds = new Map();
  return rawEntries
    .map((entry) => normalizeVocabularyEntry(entry))
    .filter(Boolean)
    .map((word, index) => {
      const baseId = slugify(word.article ? `${word.article}-${word.word}` : word.word) || `word-${index + 1}`;
      const count = usedIds.get(baseId) || 0;
      usedIds.set(baseId, count + 1);
      word.id = count ? `${baseId}-${count + 1}` : baseId;
      return word;
    });
}

function parseRichVocabularyLine(line) {
  const separator = line.includes("|") ? "|" : "\t";
  const [term, meaning = "", example = "", translation = "", memoryAid = "", imageOrPlural = "", plural = "", meaningZh = "", translationZh = ""] = line
    .split(separator)
    .map((part) => part.trim());
  const sixthFieldIsImage = looksLikeImagePath(imageOrPlural);
  return {
    term,
    meaning,
    example,
    translation,
    memoryAid,
    imagePath: sixthFieldIsImage ? imageOrPlural : "",
    plural: plural || (sixthFieldIsImage ? "" : imageOrPlural),
    meaningZh,
    translationZh
  };
}

function normalizeVocabularyEntry(entry) {
  const parsed = parseTerm(entry.term);
  if (!parsed.word) return null;

  const generated = generateExample(parsed);
  const idBase = parsed.article ? `${parsed.article}-${parsed.word}` : parsed.word;
  const imageId = slugify(idBase);
  const customMemoryAid = normalizeMemoryAid(entry.memoryAid);
  return {
    ...parsed,
    pos: parsed.article ? "noun" : "word",
    meaning: entry.meaning || "",
    meaningZh: entry.meaningZh || "",
    example: entry.example || generated.example,
    translation: entry.translation || generated.translation,
    translationZh: entry.translationZh || "",
    plural: parsed.article && !parsed.pluralOnly && !parsed.singularOnly
      ? normalizePlural(entry.plural || parsed.plural || BUILT_IN_PLURALS[memoryAidKey(parsed.word)] || "")
      : "",
    memoryAid: customMemoryAid.length ? customMemoryAid : BUILT_IN_MEMORY_AIDS[memoryAidKey(parsed.word)] || [],
    imagePath: entry.imagePath || IMAGE_PATHS.get(imageId) || ""
  };
}

function looksLikeImagePath(value) {
  return Boolean(value && (/^https?:\/\//i.test(value) || /^assets\//i.test(value) || /\.(png|jpe?g|webp|svg)(\?.*)?$/i.test(value)));
}

function normalizePlural(value) {
  if (!value || !value.trim()) return "";
  const cleaned = value
    .replace(/\s*[（(]\s*pl\.?\s*[）)]\s*/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return "";
  if (/^(der|die|das)\s+/i.test(cleaned)) return cleaned.replace(/^(der|die|das)\s+/i, "die ");
  return `die ${cleaned}`;
}

function normalizeMemoryAid(value) {
  if (!value || !value.trim()) return [];
  // Older imported chapters used this template for forms and example translations, not memory aids.
  if (/^memory\s*=.*\bForms:/i.test(value.trim())) return [];
  return value
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [label, meaning = ""] = part.split(/\s*=\s*/);
      return [label.trim(), meaning.trim()];
    });
}

function parseTerm(term) {
  const normalized = term.replace(/\s+/g, " ").trim();
  const match = normalized.match(/^(der|die|das)\s+([^,;(]+)(?:\s*[,;(]\s*(.+?)\s*[)]?)?$/i);
  if (!match || !/^(?:[A-ZÄÖÜ]|(?:e-card|ec-Karte)\b)/.test(match[2].trim())) return { word: normalized };
  const word = match[2].trim();
  const pluralOnly = /\bpl\.?/i.test(match[3] || "");
  const singularOnly = /\b(?:sg|sing)\.?/i.test(match[3] || "");
  const plural = pluralOnly || singularOnly ? "" : expandPluralHint(word, match[3] || "");
  return { article: match[1].toLowerCase(), word, plural, pluralOnly, singularOnly };
}

function expandPluralHint(word, hint) {
  const cleaned = hint
    .replace(/\s*[（(]\s*pl\.?\s*[）)]\s*/gi, "")
    .replace(/^pl\.?\s*/i, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return "";
  if (/^(der|die|das)\s+/i.test(cleaned)) return cleaned;
  if (!cleaned.startsWith("-")) return cleaned;
  const suffix = cleaned.replace(/^-+/, "").replace(/[,;]/g, "").trim();
  if (!suffix) return word;
  if (word.endsWith("e") && suffix.startsWith("e")) return `${word}${suffix.slice(1)}`;
  return `${word}${suffix}`;
}

function generateExample(word) {
  const visibleWord = displayWord(word);
  const templates = [
    {
      example: `Beim Kaffee sagt Nini „${visibleWord}“, und Gigi schreibt das Wort in ihr Reiseheft.`,
      translation: `Over coffee, Nini says "${visibleWord}", and Gigi writes the word in her travel notebook.`
    },
    {
      example: `Auf der Wanderung üben Nini und Gigi das Wort „${visibleWord}“ und machen danach ein Foto.`,
      translation: `On the hike, Nini and Gigi practice the word "${visibleWord}" and then take a photo.`
    },
    {
      example: `Vor dem Skifahren liest Gigi „${visibleWord}“ laut vor, während Nini ruhig atmet.`,
      translation: `Before skiing, Gigi reads "${visibleWord}" aloud while Nini breathes calmly.`
    },
    {
      example: `Im Alltag wiederholen Nini und Gigi „${visibleWord}“ nach einer kurzen Meditation.`,
      translation: `In daily life, Nini and Gigi repeat "${visibleWord}" after a short meditation.`
    }
  ];
  return templates[Math.abs(slugify(visibleWord).length + visibleWord.length) % templates.length];
}

function slugify(value) {
  return normalizeAnswer(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function hasMeaning(word) {
  return Boolean(word.meaning && word.meaning.trim());
}

function hasPlural(word) {
  return isNoun(word) && Boolean(word.plural && word.plural.trim() && word.plural !== displayWord(word));
}

function pluralMarkup(word) {
  if (!hasPlural(word)) return "";
  return `<div class="plural-form">${word.plural} <span>${uiText("(pl.)")}</span></div>`;
}

function hasMemoryAid(word) {
  return Array.isArray(word.memoryAid) && word.memoryAid.length > 0;
}

function pruneOldRecords() {
  const selected = getSelectedWordbook();
  const validIds = new Set(WORDS.map(recordKey));
  if (!selected.aggregate) {
    const prefix = `${selected.id}::`;
    Object.keys(state.records).forEach((id) => {
      if (id.startsWith(prefix) && !validIds.has(id)) delete state.records[id];
    });
  }
  WORDS.forEach(getRecord);
  saveState();
}

function loadState() {
  try {
    const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    const defaultState = createDefaultState();
    return {
      ...defaultState,
      ...savedState,
      records: savedState.records && typeof savedState.records === "object" && !Array.isArray(savedState.records)
        ? savedState.records
        : defaultState.records
    };
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderStats();
}

function recordKey(word) {
  const wordId = typeof word === "string" ? word : word.id;
  const unitId = typeof word === "string" ? getSelectedWordbook().id : (word.unitId || getSelectedWordbook().id);
  return `${unitId}::${wordId}`;
}

function getRecord(word) {
  const wordId = typeof word === "string" ? word : word.id;
  const key = recordKey(word);
  if (!state.records[key]) {
    const legacyId = typeof word === "string" ? "" : word.legacyId;
    const legacyRecord = (legacyId && state.records[`${legacyId}::${wordId}`]) || state.records[wordId];
    state.records[key] = legacyRecord || {
      seen: false,
      strength: 0,
      dueAt: 0,
      correct: 0,
      wrong: 0,
      easeFactor: DEFAULT_EASE_FACTOR,
      intervalDays: 0,
      reviewCount: 0,
      lapses: 0,
      learningStep: 0,
      lastReviewedAt: 0
    };
    if (legacyRecord) delete state.records[wordId];
  }
  return normalizeRecord(state.records[key]);
}

function normalizeRecord(record) {
  record.seen = Boolean(record.seen);
  record.strength = clampInteger(record.strength, 0, 9, 0);
  record.dueAt = clampNumber(record.dueAt, 0, Number.MAX_SAFE_INTEGER, 0);
  record.correct = clampInteger(record.correct, 0, Number.MAX_SAFE_INTEGER, 0);
  record.wrong = clampInteger(record.wrong, 0, Number.MAX_SAFE_INTEGER, 0);
  record.easeFactor = clampNumber(record.easeFactor, MIN_EASE_FACTOR, MAX_EASE_FACTOR, DEFAULT_EASE_FACTOR);
  record.intervalDays = clampNumber(record.intervalDays, 0, MAX_INTERVAL_DAYS, estimateIntervalDays(record));
  record.reviewCount = clampInteger(record.reviewCount, 0, Number.MAX_SAFE_INTEGER, record.correct + record.wrong);
  record.lapses = clampInteger(record.lapses, 0, Number.MAX_SAFE_INTEGER, record.wrong);
  record.learningStep = clampInteger(record.learningStep, 0, LEARNING_STEPS_MS.length, record.intervalDays >= 1 ? LEARNING_STEPS_MS.length : 0);
  record.lastReviewedAt = clampNumber(record.lastReviewedAt, 0, Number.MAX_SAFE_INTEGER, 0);
  return record;
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function clampInteger(value, min, max, fallback) {
  return Math.round(clampNumber(value, min, max, fallback));
}

function estimateIntervalDays(record) {
  if (!record.seen || !record.dueAt) return 0;
  const remainingDays = Math.max(0, Math.round((record.dueAt - Date.now()) / DAY_MS));
  if (remainingDays > 0) return Math.min(MAX_INTERVAL_DAYS, remainingDays);
  return record.strength >= 5 ? 1 : 0;
}

function getGenderClass(word, revealGender = true) {
  if (!revealGender || !word.article) return "neutral";
  if (word.pluralOnly) return "plural";
  if (word.article === "die") return "feminine";
  if (word.article === "der") return "masculine";
  if (word.article === "das") return "neuter";
  return "neutral";
}

function displayWord(word, includeArticle = true) {
  if (word.article && includeArticle) return `${word.article} ${word.word}`;
  return word.word;
}

function isNoun(word) {
  return word.pos === "noun";
}

function normalizeAnswer(value) {
  return value
    .trim()
    .toLowerCase()
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss");
}

function memoryAidKey(value) {
  return value
    .trim()
    .toLowerCase()
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .replaceAll("盲", "ae")
    .replaceAll("枚", "oe")
    .replaceAll("眉", "ue")
    .replaceAll("脽", "ss")
    .replace(/[^a-z0-9]+/g, "");
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function pickSessionWords(count) {
  const now = Date.now();
  return shuffle(WORDS)
    .map((word) => ({ word, record: getRecord(word) }))
    .sort((a, b) => {
      const aDue = isDue(a.record, now) ? 0 : 1;
      const bDue = isDue(b.record, now) ? 0 : 1;
      const aImage = imagePriority(a.word);
      const bImage = imagePriority(b.word);
      return (
        aDue - bDue ||
        memoryPriority(a.record, now) - memoryPriority(b.record, now) ||
        a.record.strength - b.record.strength ||
        aImage - bImage ||
        a.record.dueAt - b.record.dueAt
      );
    })
    .slice(0, count)
    .map(({ word }) => word);
}

function isDue(record, now = Date.now()) {
  return !record.seen || record.dueAt <= now;
}

function memoryPriority(record, now) {
  if (!record.seen) return -10_000;
  const overdueMinutes = Math.max(0, (now - record.dueAt) / 60_000);
  const weakness = (9 - record.strength) * 200;
  const lapseWeight = record.lapses * 120;
  const learningWeight = record.intervalDays < 1 ? -400 : 0;
  return -overdueMinutes - weakness - lapseWeight + learningWeight;
}

function imagePriority(word) {
  if (!word.imagePath) return 2;
  if (word.imagePath.toLowerCase().endsWith(".png")) return 0;
  return 1;
}

function startSession(browse = false) {
  if (!WORDS.length) {
    setText(feedback, "No vocabulary has been loaded yet.");
    return;
  }

  let count = state.selectedCount;
  if (count === "all") count = WORDS.length;
  if (count === "custom") {
    if (!customCountInput.reportValidity()) return;
    count = customCountInput.valueAsNumber;
  }

  failedQuizImages.clear();
  cardOnly = browse;
  resetButton.classList.toggle("hidden", cardOnly);
  const originalRecords = state.records;
  if (cardOnly) state.records = JSON.parse(JSON.stringify(originalRecords));
  let words;
  try {
    words = pickSessionWords(count);
  } finally {
    if (cardOnly) state.records = originalRecords;
  }
  sessionTotal = words.length;
  browseHistory = [];
  currentItem = null;
  session = words.map((word) => ({
    word,
    phase: cardOnly || !getRecord(word).seen ? "learn" : "quiz",
    quizType: null
  }));
  document.body.classList.add("is-studying");
  setupView.classList.add("hidden");
  studyView.classList.remove("hidden");
  nextCard();
}

function nextCard() {
  clearAutoAdvance();
  stopSpeech();
  locked = false;
  missedReviewContext = null;
  setText(feedback, "");
  feedback.className = "feedback";

  if (!session.length) {
    renderDone();
    return;
  }

  if (cardOnly && currentItem) browseHistory.push(currentItem);
  currentItem = session.shift();
  if (currentItem.phase === "quiz" && !currentItem.quizType) {
    currentItem.quizType = chooseQuizType(currentItem.word);
  }
  renderCurrent();
}

function previousBrowseCard() {
  if (!cardOnly || !browseHistory.length) return;
  stopSpeech();
  session.unshift(currentItem);
  currentItem = browseHistory.pop();
  renderCurrent();
}

function chooseQuizType(word, allowImages = true) {
  const types = [];
  if (hasMeaning(word)) types.push("meaning");
  if (isNoun(word)) types.push("article");
  types.push("fill");
  if (allowImages && getImageChoices({word}).length === 4) types.push("word-image", "image-word");
  return types[Math.floor(Math.random() * types.length)];
}

function isImageQuiz(item) {
  return item.quizType === "word-image" || item.quizType === "image-word";
}

function getImageChoices(item) {
  if (item.imageChoices) return item.imageChoices;
  const {word} = item;
  if (!word.imagePath || failedQuizImages.has(word.imagePath)) return [];
  const key = value => (value || "").normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
  const paths = new Set([word.imagePath]);
  const labels = new Set([key(displayWord(word, false))]);
  const meanings = new Set([key(word.meaning)].filter(Boolean));
  const choices = [word];
  for (const candidate of shuffle(WORDS)) {
    const label = key(displayWord(candidate, false));
    const meaning = key(candidate.meaning);
    if (!candidate.imagePath || failedQuizImages.has(candidate.imagePath) || paths.has(candidate.imagePath) || labels.has(label) || (meaning && meanings.has(meaning))) continue;
    choices.push(candidate);
    paths.add(candidate.imagePath);
    labels.add(label);
    if (meaning) meanings.add(meaning);
    if (choices.length === 4) break;
  }
  if (choices.length !== 4) return [];
  item.imageChoices = shuffle(choices);
  return item.imageChoices;
}

function renderCurrent() {
  const { word, phase, quizType } = currentItem;
  const revealGender = phase === "learn" || (quizType !== "article" && !isImageQuiz(currentItem));
  const genderClass = getGenderClass(word, revealGender);
  const shouldPromotePreview = promotePreviewOnNextRender;
  promotePreviewOnNextRender = false;
  resetCardMotion({ immediate: shouldPromotePreview });
  cardStack.className = `card-stack ${genderClass}`;
  card.className = `word-card ${genderClass}${phase === "learn" && !cardOnly ? " is-swipeable" : ""}`;
  renderNextCardPreview();
  updateProgress();

  if (phase === "learn") {
    setText(modePill, "Learn");
    renderLearn(word, cardOnly ? {actionsHtml: `${browseHistory.length ? `<button class="answer-button" type="button" id="previousBrowseCard">${uiText("Previous card")}</button>` : ""}<button class="answer-button primary" type="button" id="nextBrowseCard">${uiText("Next card")}</button>`} : {});
    if (cardOnly) {
      document.querySelector("#previousBrowseCard")?.addEventListener("click", previousBrowseCard);
      document.querySelector("#nextBrowseCard").addEventListener("click", nextCard);
    }
  } else {
    setText(modePill, "Review");
    if (quizType === "meaning") renderMeaningQuiz(word);
    if (quizType === "article") renderArticleQuiz(word);
    if (quizType === "fill") renderFillQuiz(word);
    if (isImageQuiz(currentItem)) renderImageQuiz(currentItem);
  }

  if (shouldPromotePreview) {
    stabilizePromotedCard();
  } else {
    animateCardIn();
  }
}

function speakerIcon() {
  return `
    <svg aria-hidden="true" viewBox="0 0 24 24" class="speaker-icon">
      <path d="M4 9v6h4l5 4V5L8 9H4Z"></path>
      <path d="M16 8.5a5 5 0 0 1 0 7"></path>
      <path d="M18.5 6a8.5 8.5 0 0 1 0 12"></path>
    </svg>
  `;
}

function renderLearn(word, options = {}) {
  const autoSpeak = options.autoSpeak !== false;
  const actionsHtml = options.actionsHtml || `
    <button class="answer-button low" type="button" data-rating="0">${uiText("New to me")}</button>
    <button class="answer-button mid" type="button" data-rating="1">${uiText("Almost")}</button>
    <button class="answer-button high" type="button" data-rating="2">${uiText("Know it")}</button>
  `;
  cardContent.innerHTML = `
    <div class="learn-content">
    ${imageMarkup(word)}
    <div class="learn-details">
    <div class="word-line">
      <div class="word" lang="de">${displayWord(word)}</div>
      <button class="speak-button" type="button" data-i18n-aria-label="Play German pronunciation" aria-label="${escapeAttribute(t("Play German pronunciation"))}" data-i18n-title="Play German pronunciation" title="${escapeAttribute(t("Play German pronunciation"))}">${speakerIcon()}</button>
    </div>
    ${hasMeaning(word) ? `<div class="meaning">${vocabularyText(word.meaning, word.word)}</div>` : ""}
    ${pluralMarkup(word)}
    ${memoryAidMarkup(word)}
    <div class="example">
      <strong lang="de">${word.example}</strong>
      ${vocabularyText(word.translation)}
    </div>
    </div>
    </div>
  `;
  cardContent.scrollTop = 0;
  cardContent.querySelector(".speak-button").addEventListener("click", () => speak(word.word));
  if (autoSpeak) speak(word.word, { repeat: 3, announceErrors: false });
  actions.innerHTML = actionsHtml;
  actions.querySelectorAll("[data-rating]").forEach((button) => {
    button.addEventListener("click", () => rateLearn(Number(button.dataset.rating)));
  });
}

function imageMarkup(word) {
  if (!word.imagePath) return "";
  return `
    <figure class="vocab-figure">
      <img class="vocab-image" src="${imageUrl(word.imagePath)}" data-i18n-alt="Visual cue for {word}" data-i18n-values="${escapeAttribute(JSON.stringify({word: displayWord(word)}))}" alt="${escapeAttribute(t("Visual cue for {word}", {word: displayWord(word)}))}" onerror="this.closest('.vocab-figure').remove()">
    </figure>
  `;
}

function imageUrl(path) {
  const separator = path.includes("?") ? "&" : "?";
  return `${escapeAttribute(path)}${separator}v=${IMAGE_CACHE_KEY}`;
}

function memoryAidMarkup(word) {
  if (!hasMemoryAid(word)) return "";
  return `
    <section class="memory-aid" data-i18n-aria-label="Word building memory aid" aria-label="${escapeAttribute(t("Word building memory aid"))}">
      <div class="memory-title">${uiText("Word building")}</div>
      <div class="memory-parts">
        ${word.memoryAid.map(memoryAidPartMarkup).join("")}
      </div>
    </section>
  `;
}

function memoryAidPartMarkup(part) {
  const [label, meaning = ""] = part;
  if (/^(merken|memory)$/i.test(label) && meaning) return `<div class="memory-note">${vocabularyText(meaning)}</div>`;
  if (!meaning) return `<div class="memory-note">${vocabularyText(label)}</div>`;
  return `
    <div class="memory-part">
      <strong>${label}</strong>
      ${vocabularyText(meaning)}
    </div>
  `;
}

function renderNextCardPreview() {
  const nextItem = session[0];
  if (!nextItem) {
    nextCardPreview.className = "word-card next-card-preview neutral is-empty";
    nextCardPreview.innerHTML = "";
    return;
  }

  if (nextItem.phase === "quiz" && !nextItem.quizType) {
    nextItem.quizType = chooseQuizType(nextItem.word);
  }

  const revealGender = nextItem.phase === "learn" || (nextItem.quizType !== "article" && !isImageQuiz(nextItem));
  const genderClass = getGenderClass(nextItem.word, revealGender);
  nextCardPreview.className = `word-card next-card-preview ${genderClass}`;
  nextCardPreview.innerHTML = previewMarkup(nextItem);
}

function previewMarkup(item) {
  const { word, phase, quizType } = item;
  if (phase === "learn") {
    return `
      <div class="card-top">
        <span class="mode-pill">${uiText("Learn")}</span>
      </div>
      <div class="card-content preview-content">
        <div class="learn-content">
        ${imageMarkup(word)}
        <div class="learn-details">
        <div class="word-line">
          <div class="word" lang="de">${displayWord(word)}</div>
          <button class="speak-button" type="button" tabindex="-1" aria-hidden="true">${speakerIcon()}</button>
        </div>
        ${hasMeaning(word) ? `<div class="meaning">${vocabularyText(word.meaning, word.word)}</div>` : ""}
        ${pluralMarkup(word)}
        ${memoryAidMarkup(word)}
        <div class="example">
          <strong lang="de">${word.example}</strong>
          ${vocabularyText(word.translation)}
        </div>
        </div>
        </div>
      </div>
      <div class="feedback"></div>
      <div class="actions preview-actions">
        <button class="answer-button low" type="button" tabindex="-1">${uiText("New to me")}</button>
        <button class="answer-button mid" type="button" tabindex="-1">${uiText("Almost")}</button>
        <button class="answer-button high" type="button" tabindex="-1">${uiText("Know it")}</button>
      </div>
    `;
  }

  if (isImageQuiz(item)) {
    return `<div class="card-top"><span class="mode-pill">${uiText("Review")}</span></div>
      <div class="card-content preview-content">${imageQuizMarkup(item, true)}</div>
      <div class="feedback"></div><div class="actions preview-actions"></div>`;
  }

  if (quizType === "meaning") {
    const choices = getMeaningChoices(item);
    return `
      <div class="card-top">
        <span class="mode-pill">${uiText("Review")}</span>
      </div>
      <div class="card-content preview-content">
        <p class="prompt">${uiText("Choose the correct meaning")}</p>
        <div class="word-line">
          <div class="quiz-word" lang="de">${displayWord(word)}</div>
          <button class="speak-button" type="button" tabindex="-1" aria-hidden="true">${speakerIcon()}</button>
        </div>
        <div class="choices">
          ${choices.map((choice) => `<button class="choice-button" type="button" tabindex="-1">${vocabularyText(choice, choice === word.meaning ? word.word : WORDS.find(item => item.meaning === choice)?.word)}</button>`).join("")}
        </div>
      </div>
      <div class="feedback"></div>
      <div class="actions preview-actions"></div>
    `;
  }

  if (quizType === "article") {
    return `
      <div class="card-top">
        <span class="mode-pill">${uiText("Review")}</span>
      </div>
      <div class="card-content preview-content">
        <p class="prompt">${uiText("Choose the correct article")}</p>
        <div class="quiz-word" lang="de">${word.word}</div>
        <div class="choices">
          <button class="choice-button article-choice" type="button" tabindex="-1">der</button>
          <button class="choice-button article-choice" type="button" tabindex="-1">die</button>
          <button class="choice-button article-choice" type="button" tabindex="-1">das</button>
          <button class="choice-button article-choice" type="button" tabindex="-1">${uiText("plural")}</button>
        </div>
      </div>
      <div class="feedback"></div>
      <div class="actions preview-actions"></div>
    `;
  }

  return `
    <div class="card-top">
      <span class="mode-pill">${uiText("Review")}</span>
    </div>
    <div class="card-content preview-content">
      <p class="prompt">${uiText("Fill in the German word")}</p>
      ${fillExampleMarkup(word)}
      <form class="fill-form">
        <input class="fill-input" type="text" tabindex="-1" aria-hidden="true">
        <button class="answer-button primary" type="button" tabindex="-1">${uiText("Check")}</button>
      </form>
    </div>
    <div class="feedback"></div>
    <div class="actions preview-actions"></div>
  `;
}

function imageQuizMarkup(item, preview = false) {
  const choices = getImageChoices(item);
  const pictureChoices = item.quizType === "word-image";
  const inactive = preview ? ' tabindex="-1"' : "";
  const image = (word, label) => `<img src="${imageUrl(word.imagePath)}" alt="${escapeAttribute(t(label))}" data-i18n-alt="${label}">`;
  return `<div class="image-quiz">
    <p class="prompt">${uiText(pictureChoices ? "Choose the matching picture" : "Choose the matching German word")}</p>
    ${pictureChoices ? `<div class="word-line"><div class="quiz-word" lang="de">${escapeAttribute(displayWord(item.word))}</div>
      <button class="speak-button" type="button" aria-label="${escapeAttribute(t("Play German pronunciation"))}" data-i18n-aria-label="Play German pronunciation"${inactive}>${speakerIcon()}</button></div>`
      : `<figure class="quiz-picture">${image(item.word, "Picture to identify")}</figure>`}
    <div class="choices ${pictureChoices ? "image-choices" : "image-word-choices"}">
      ${choices.map((choice, index) => `<button class="choice-button ${pictureChoices ? "image-choice" : "image-word-choice"}" type="button" data-image-choice="${index}" disabled${inactive}>
        ${pictureChoices ? `<img src="${imageUrl(choice.imagePath)}" alt="${escapeAttribute(t("Picture option {number}", {number: index + 1}))}" data-i18n-alt="Picture option {number}" data-i18n-values="${escapeAttribute(JSON.stringify({number: index + 1}))}">` : `<span lang="de">${escapeAttribute(displayWord(choice, false))}</span>`}
        <span class="choice-result"></span></button>`).join("")}
    </div>
  </div>`;
}

function renderImageQuiz(item) {
  const choices = getImageChoices(item);
  if (choices.length !== 4 || choices.some(choice => failedQuizImages.has(choice.imagePath))) {
    useTextQuestion(item);
    return;
  }
  item.imageReady = false;
  cardContent.innerHTML = imageQuizMarkup(item);
  const root = cardContent.querySelector(".image-quiz");
  const buttons = [...root.querySelectorAll("[data-image-choice]")];
  const images = [...root.querySelectorAll("img")];
  const active = () => currentItem === item && cardContent.contains(root) && !studyView.classList.contains("hidden");
  let pending = images.length;
  const refresh = () => {
    buttons.forEach((button, index) => {
      button.disabled = !item.imageReady || locked;
      const answered = Number.isInteger(item.selectedImageChoice);
      const correct = answered && choices[index] === item.word;
      const wrong = answered && index === item.selectedImageChoice && !correct;
      button.classList.toggle("is-correct", correct);
      button.classList.toggle("is-wrong", wrong);
      button.querySelector(".choice-result").innerHTML = correct ? uiText("Correct choice") : wrong ? uiText("Your choice") : "";
    });
  };
  if (!locked) {
    setText(feedback, "Loading pictures...");
    actions.innerHTML = `<button class="text-question-button" id="useTextQuestion" type="button">${uiText("Use a text question")}</button>`;
    actions.querySelector("#useTextQuestion").addEventListener("click", () => useTextQuestion(item));
  }
  root.querySelector(".speak-button")?.addEventListener("click", () => speak(item.word.word));
  buttons.forEach((button, index) => button.addEventListener("click", () => {
    if (!active() || locked || !item.imageReady) return;
    item.selectedImageChoice = index;
    checkQuiz(choices[index] === item.word);
    refresh();
  }));
  images.forEach((img, index) => {
    let settled = false;
    const finish = success => {
      if (settled || !active()) return;
      settled = true;
      if (!success) {
        failedQuizImages.add(item.quizType === "word-image" ? choices[index].imagePath : item.word.imagePath);
        useTextQuestion(item);
        return;
      }
      pending -= 1;
      if (!pending) {
        item.imageReady = true;
        if (!locked) setText(feedback, "");
        refresh();
      }
    };
    img.addEventListener("load", () => finish(true), {once: true});
    img.addEventListener("error", () => finish(false), {once: true});
    if (img.complete) finish(img.naturalWidth > 0);
  });
  refresh();
}

function useTextQuestion(item) {
  if (currentItem !== item || locked || !isImageQuiz(item)) return;
  stopSpeech();
  item.quizType = chooseQuizType(item.word, false);
  delete item.imageChoices;
  delete item.selectedImageChoice;
  delete item.imageReady;
  setText(feedback, "");
  renderCurrent();
}

function renderMeaningQuiz(word) {
  const choices = getMeaningChoices(currentItem);
  cardContent.innerHTML = `
    <p class="prompt">${uiText("Choose the correct meaning")}</p>
    <div class="word-line">
      <div class="quiz-word" lang="de">${displayWord(word)}</div>
      <button class="speak-button" type="button" data-i18n-aria-label="Play German pronunciation" aria-label="${escapeAttribute(t("Play German pronunciation"))}" data-i18n-title="Play German pronunciation" title="${escapeAttribute(t("Play German pronunciation"))}">${speakerIcon()}</button>
    </div>
    <div class="choices">
      ${choices.map((choice) => `<button class="choice-button" type="button" data-answer="${escapeAttribute(choice)}">${vocabularyText(choice, choice === word.meaning ? word.word : WORDS.find(item => item.meaning === choice)?.word)}</button>`).join("")}
    </div>
  `;
  cardContent.querySelector(".speak-button").addEventListener("click", () => speak(word.word));
  actions.innerHTML = "";
  cardContent.querySelectorAll(".choice-button").forEach((button) => {
    button.addEventListener("click", () => checkQuiz(button.dataset.answer === word.meaning));
  });
}

function getMeaningChoices(item) {
  if (item.choices) return item.choices;
  const { word } = item;
  const meaningTerms = new Map([...WORDS].reverse().map(item => [item.meaning, item.word]));
  const chineseMeanings = new Set([chineseText(word.meaning, word.word)]);
  const distractors = [...new Set(WORDS
    .filter((item) => displayWord(item) !== displayWord(word) && hasMeaning(item) && item.meaning !== word.meaning)
    .map((item) => item.meaning))].filter(meaning => {
      // Choices must stay distinct in both languages, even after switching mid-question.
      const chinese = chineseText(meaning, meaningTerms.get(meaning));
      if (chineseMeanings.has(chinese)) return false;
      chineseMeanings.add(chinese);
      return true;
    });
  item.choices = shuffle([
    word.meaning,
    ...shuffle(distractors).slice(0, 3)
  ]);
  return item.choices;
}

function renderArticleQuiz(word) {
  cardContent.innerHTML = `
    <p class="prompt">${uiText("Choose the correct article")}</p>
    <div class="quiz-word" lang="de">${word.word}</div>
    <div class="choices">
      <button class="choice-button article-choice" type="button" data-article="der">der</button>
      <button class="choice-button article-choice" type="button" data-article="die">die</button>
      <button class="choice-button article-choice" type="button" data-article="das">das</button>
      <button class="choice-button article-choice" type="button" data-article="plural">${uiText("plural")}</button>
    </div>
  `;
  actions.innerHTML = "";
  const answer = word.pluralOnly ? "plural" : word.article;
  cardContent.querySelectorAll(".choice-button").forEach((button) => {
    button.addEventListener("click", () => checkQuiz(button.dataset.article === answer));
  });
}

function renderFillQuiz(word) {
  cardContent.innerHTML = `
    <p class="prompt">${uiText("Fill in the German word")}</p>
    ${fillExampleMarkup(word)}
    <form class="fill-form">
      <input class="fill-input" type="text" autocomplete="off" spellcheck="false" data-i18n-aria-label="Type the German word" aria-label="${escapeAttribute(t("Type the German word"))}">
      <button class="answer-button primary" type="submit">${uiText("Check")}</button>
    </form>
  `;
  actions.innerHTML = "";
  const form = cardContent.querySelector(".fill-form");
  const input = cardContent.querySelector(".fill-input");
  input.focus();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answer = normalizeAnswer(input.value);
    const correct = normalizeAnswer(word.word);
    checkQuiz(answer === correct || answer === normalizeAnswer(displayWord(word)));
  });
}

function fillExampleMarkup(word) {
  const blanked = blankWordInExample(word);
  // Inflected and separated verb forms cannot always be blanked using the lemma.
  // Use a meaning clue so these cards still ask a question instead of revealing the answer.
  const hasBlank = blanked !== word.example;
  const clue = hasBlank ? blanked : word.meaning || word.translation || "Recall the word from the learning card.";
  const hint = hasBlank ? word.translation : "Write the German word or phrase from the learning card.";
  return `<div class="example"><strong>${hasBlank ? escapeAttribute(clue) : vocabularyText(clue, word.word)}</strong><span>${hasBlank ? vocabularyText(hint) : uiText(hint)}</span></div>`;
}

function blankWordInExample(word) {
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(word.word)}(?![\\p{L}\\p{N}])`, "iu");
  return word.example.replace(pattern, "_____");
}

function rateLearn(rating, direction = SWIPE_RATING_DIRECTIONS[rating]) {
  if (locked) return;
  locked = true;
  clearAutoAdvance();
  stopSpeech();
  promotePreviewOnNextRender = Boolean(session[0]);
  animateCardExit(direction, () => commitLearnRating(rating));
}

function commitLearnRating(rating) {
  const { word } = currentItem;
  const record = getRecord(word);
  applyInitialRating(record, rating);
  saveState();

  if (rating < 2) {
    session.splice(Math.min(2, session.length), 0, { word, phase: "quiz", quizType: chooseQuizType(word) });
  }
  nextCard();
}

function animateCardIn() {
  window.requestAnimationFrame(() => {
    card.classList.add("is-entering");
    setTimeout(() => card.classList.remove("is-entering"), 280);
  });
}

function animateCardExit(direction, onDone) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !card.classList.contains("is-swipeable")) {
    resetCardMotion();
    onDone();
    return;
  }

  const exit = exitTransform(direction);
  card.classList.remove("is-dragging");
  card.classList.add("is-animating");
  card.style.transition = `transform ${SWIPE_EXIT_MS}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${SWIPE_EXIT_MS}ms ease`;
  card.style.transform = `translate3d(${exit.x}px, ${exit.y}px, 0) rotate(${exit.rotation}deg)`;
  card.style.opacity = "0";

  setTimeout(() => {
    resetCardMotion({ immediate: promotePreviewOnNextRender });
    onDone();
  }, SWIPE_EXIT_MS);
}

function exitTransform(direction) {
  const width = window.innerWidth || 390;
  const height = window.innerHeight || 844;
  if (direction === "left") return { x: -width * 1.1, y: 28, rotation: -14 };
  if (direction === "down") return { x: 0, y: height * 0.95, rotation: 0 };
  return { x: width * 1.1, y: 28, rotation: 14 };
}

function resetCardMotion(options = {}) {
  const immediate = Boolean(options.immediate);
  swipeState = null;
  card.classList.remove("is-dragging", "is-animating", "is-entering");
  card.style.transition = immediate ? "none" : "";
  card.style.transform = "";
  card.style.opacity = immediate ? "1" : "";
  card.style.setProperty("--swipe-intensity", "0");
  cardStack.style.setProperty("--swipe-intensity", "0");
  cardStack.classList.remove("is-peeking");
  delete card.dataset.swipeIntent;
}

function stabilizePromotedCard() {
  window.requestAnimationFrame(() => {
    card.style.opacity = "1";
    card.style.transition = "none";
  });
}

function canSwipeCurrentCard() {
  return currentItem && currentItem.phase === "learn" && card.classList.contains("is-swipeable") && !locked;
}

function isInteractiveTarget(target) {
  return Boolean(target.closest("button, input, textarea, select, a, form"));
}

function beginSwipe(event) {
  if (!canSwipeCurrentCard()) return;
  if (event.button !== undefined && event.button !== 0) return;
  if (isInteractiveTarget(event.target)) return;
  // Allow overflowing content to scroll without capturing its pointer for a swipe.
  if (cardContent.contains(event.target) && cardContent.scrollHeight > cardContent.clientHeight + 1) return;

  swipeState = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    dx: 0,
    dy: 0
  };
  card.setPointerCapture(event.pointerId);
  card.classList.add("is-dragging");
  card.style.transition = "none";
}

function moveSwipe(event) {
  if (!swipeState || swipeState.pointerId !== event.pointerId) return;
  if (!canSwipeCurrentCard()) return;

  swipeState.dx = event.clientX - swipeState.startX;
  swipeState.dy = event.clientY - swipeState.startY;
  if (Math.abs(swipeState.dx) > 4 || Math.abs(swipeState.dy) > 4) event.preventDefault();

  const rotation = clampNumber(swipeState.dx / 14, -10, 10, 0);
  const intensity = Math.min(1, swipeDistance(swipeState.dx, swipeState.dy) / SWIPE_THRESHOLD);
  const intent = swipeIntent(swipeState.dx, swipeState.dy);

  card.style.transform = `translate3d(${swipeState.dx}px, ${swipeState.dy}px, 0) rotate(${rotation}deg)`;
  card.style.opacity = (1 - intensity * 0.45).toFixed(2);
  card.style.setProperty("--swipe-intensity", intensity.toFixed(2));
  cardStack.style.setProperty("--swipe-intensity", intensity.toFixed(2));
  cardStack.classList.toggle("is-peeking", intensity > 0.08);
  if (intent) {
    card.dataset.swipeIntent = intent;
  } else {
    delete card.dataset.swipeIntent;
  }
}

function endSwipe(event) {
  if (!swipeState || swipeState.pointerId !== event.pointerId) return;
  const rating = ratingFromSwipe(swipeState.dx, swipeState.dy);
  releaseSwipePointer(event);

  if (rating === null) {
    snapCardBack();
    return;
  }

  rateLearn(rating, SWIPE_RATING_DIRECTIONS[rating]);
}

function cancelSwipe(event) {
  if (!swipeState || swipeState.pointerId !== event.pointerId) return;
  releaseSwipePointer(event);
  snapCardBack();
}

function releaseSwipePointer(event) {
  if (card.hasPointerCapture && card.hasPointerCapture(event.pointerId)) {
    card.releasePointerCapture(event.pointerId);
  }
}

function snapCardBack() {
  swipeState = null;
  card.classList.remove("is-dragging");
  card.style.transition = "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease";
  card.style.transform = "";
  card.style.opacity = "";
  card.style.setProperty("--swipe-intensity", "0");
  cardStack.style.setProperty("--swipe-intensity", "0");
  cardStack.classList.remove("is-peeking");
  delete card.dataset.swipeIntent;
  setTimeout(() => {
    if (!swipeState && !locked) card.style.transition = "";
  }, 230);
}

function swipeDistance(dx, dy) {
  const intent = swipeIntent(dx, dy);
  if (intent === "down") return dy;
  if (intent === "left" || intent === "right") return Math.abs(dx);
  return Math.max(Math.abs(dx), Math.abs(dy));
}

function swipeIntent(dx, dy) {
  if (dy > Math.abs(dx) * 0.95 && dy > 18) return "down";
  if (Math.abs(dx) > Math.abs(dy) * 0.85 && Math.abs(dx) > 18) return dx < 0 ? "left" : "right";
  return "";
}

function ratingFromSwipe(dx, dy) {
  const intent = swipeIntent(dx, dy);
  if (!intent || swipeDistance(dx, dy) < SWIPE_THRESHOLD) return null;
  if (intent === "left") return 0;
  if (intent === "down") return 1;
  if (intent === "right") return 2;
  return null;
}

function checkQuiz(isCorrect) {
  if (locked) return;
  if (isImageQuiz(currentItem) && !currentItem.imageReady) return;
  locked = true;

  const { word } = currentItem;
  const record = getRecord(word);
  record.seen = true;

  if (isCorrect) {
    applyReviewResult(record, "good");
    state.streak += 1;
    setText(feedback, isImageQuiz(currentItem) ? "Correct: {answer}" : "Correct", {answer: displayWord(word)});
    feedback.className = "feedback correct";
    actions.innerHTML = "";
    saveState();
    autoAdvanceTimer = setTimeout(nextCard, 1000);
    return;
  } else {
    applyReviewResult(record, "again");
    state.streak = 0;
    setText(feedback, "Correct answer: {answer}", {answer: correctAnswerForCurrentQuiz(), term: currentItem.word.word});
    feedback.className = "feedback wrong";
    session.splice(Math.min(2, session.length), 0, { word, phase: "quiz", quizType: currentItem.quizType });
    missedReviewContext = {
      item: currentItem
    };
  }

  saveState();
  actions.innerHTML = `
    <button class="answer-button" type="button" id="reviewCardButton">${uiText("Review card")}</button>
    <button class="answer-button primary" type="button" id="continueButton">${uiText("Continue")}</button>
  `;
  document.querySelector("#reviewCardButton").addEventListener("click", showMissedWordCard);
  document.querySelector("#continueButton").addEventListener("click", nextCard);
}

function showMissedWordCard() {
  if (!missedReviewContext) return;
  clearAutoAdvance();
  stopSpeech();
  const { word } = missedReviewContext.item;
  const genderClass = getGenderClass(word, true);
  resetCardMotion({ immediate: true });
  cardStack.className = `card-stack ${genderClass}`;
  card.className = `word-card ${genderClass} is-reviewing-missed`;
  setText(modePill, "Learn");
  renderNextCardPreview();
  renderLearn(word, {
    autoSpeak: false,
    actionsHtml: `
      <button class="answer-button" type="button" id="backToQuestionButton">${uiText("Back to question")}</button>
      <button class="answer-button primary" type="button" id="continueButton">${uiText("Continue")}</button>
    `
  });
  setText(feedback, "");
  feedback.className = "feedback";
  document.querySelector("#backToQuestionButton").addEventListener("click", restoreMissedQuestion);
  document.querySelector("#continueButton").addEventListener("click", nextCard);
}

function restoreMissedQuestion() {
  if (!missedReviewContext) return;
  currentItem = missedReviewContext.item;
  locked = true;
  renderCurrent();
  locked = true;
  setText(feedback, "Correct answer: {answer}", {answer: correctAnswerForCurrentQuiz(), term: currentItem.word.word});
  feedback.className = "feedback wrong";
  actions.innerHTML = `
    <button class="answer-button" type="button" id="reviewCardButton">${uiText("Review card")}</button>
    <button class="answer-button primary" type="button" id="continueButton">${uiText("Continue")}</button>
  `;
  document.querySelector("#reviewCardButton").addEventListener("click", showMissedWordCard);
  document.querySelector("#continueButton").addEventListener("click", nextCard);
}

function correctAnswerForCurrentQuiz() {
  const { word, quizType } = currentItem;
  if (quizType === "meaning") return word.meaning || displayWord(word);
  if (quizType === "article") return word.pluralOnly ? "plural" : word.article;
  return displayWord(word);
}

function clearAutoAdvance() {
  if (!autoAdvanceTimer) return;
  clearTimeout(autoAdvanceTimer);
  autoAdvanceTimer = null;
}

function applyInitialRating(record, rating) {
  const now = Date.now();
  record.seen = true;
  record.lastReviewedAt = now;

  if (rating === 0) {
    record.learningStep = 0;
    record.intervalDays = 0;
    record.strength = 0;
    record.dueAt = now;
    return;
  }

  if (rating === 1) {
    record.learningStep = 1;
    record.intervalDays = 0;
    record.strength = Math.max(record.strength, 1);
    record.dueAt = now + LEARNING_STEPS_MS[1];
    return;
  }

  record.learningStep = LEARNING_STEPS_MS.length;
  record.intervalDays = Math.max(record.intervalDays, 1);
  record.strength = Math.max(record.strength, strengthFromInterval(record.intervalDays));
  record.dueAt = now + daysToMs(record.intervalDays);
}

function applyReviewResult(record, result) {
  const now = Date.now();
  record.seen = true;
  record.reviewCount += 1;
  record.lastReviewedAt = now;

  if (result === "again") {
    record.wrong += 1;
    record.lapses += 1;
    record.easeFactor = clampNumber(record.easeFactor - 0.2, MIN_EASE_FACTOR, MAX_EASE_FACTOR, DEFAULT_EASE_FACTOR);
    record.learningStep = 0;
    record.intervalDays = 0;
    record.strength = Math.max(0, record.strength - 2);
    record.dueAt = now;
    return;
  }

  record.correct += 1;

  if (record.intervalDays < 1 || record.learningStep < LEARNING_STEPS_MS.length) {
    record.learningStep += 1;
    if (record.learningStep < LEARNING_STEPS_MS.length) {
      record.intervalDays = 0;
      record.strength = Math.max(record.strength, record.learningStep + 1);
      record.dueAt = now + LEARNING_STEPS_MS[record.learningStep];
      return;
    }

    record.intervalDays = Math.max(record.intervalDays, 1);
    record.strength = Math.max(record.strength, strengthFromInterval(record.intervalDays));
    record.dueAt = now + daysToMs(record.intervalDays);
    return;
  }

  record.easeFactor = updatedEase(record.easeFactor, 4);
  record.intervalDays = nextIntervalDays(record);
  record.strength = Math.max(record.strength, strengthFromInterval(record.intervalDays));
  record.dueAt = now + daysToMs(record.intervalDays);
}

function nextIntervalDays(record) {
  if (record.intervalDays < 1) return 1;
  if (record.intervalDays < 3) return 3;
  if (record.intervalDays < 7) return 7;
  return clampNumber(Math.round(record.intervalDays * record.easeFactor), 1, MAX_INTERVAL_DAYS, 1);
}

function updatedEase(easeFactor, quality) {
  const adjustment = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
  return clampNumber(easeFactor + adjustment, MIN_EASE_FACTOR, MAX_EASE_FACTOR, DEFAULT_EASE_FACTOR);
}

function strengthFromInterval(intervalDays) {
  if (intervalDays >= 30) return 9;
  if (intervalDays >= 14) return 8;
  if (intervalDays >= 7) return 7;
  if (intervalDays >= 3) return 5;
  if (intervalDays >= 1) return 4;
  return 2;
}

function daysToMs(days) {
  return Math.round(days * DAY_MS);
}

function loadVoices() {
  if (!("speechSynthesis" in window)) return Promise.resolve([]);
  const voices = window.speechSynthesis.getVoices();
  if (voices.length) {
    cachedVoices = voices;
    voicesReady = true;
    return Promise.resolve(voices);
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      cachedVoices = window.speechSynthesis.getVoices();
      voicesReady = true;
      resolve(cachedVoices);
    };
    window.speechSynthesis.addEventListener("voiceschanged", finish, { once: true });
    setTimeout(finish, 1200);
  });
}

function findGermanVoice(voices) {
  const byLang = (lang) => voices.find((voice) => voice.lang.toLowerCase() === lang);
  return (
    byLang("de-de") ||
    byLang("de_at") ||
    byLang("de-at") ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith("de")) ||
    voices.find((voice) => /german|deutsch/i.test(voice.name))
  );
}

async function speak(text, options = {}) {
  const requestId = ++speechRequestId;
  const repeat = Math.max(1, Math.min(5, Number(options.repeat) || 1));
  const announceErrors = options.announceErrors !== false;

  if (!("speechSynthesis" in window)) {
    if (announceErrors) showVoiceMessage("Speech synthesis is not available in this browser.", "wrong");
    return;
  }

  const voices = voicesReady ? cachedVoices : await loadVoices();
  if (requestId !== speechRequestId) return;
  const germanVoice = findGermanVoice(voices);

  if (!germanVoice && voices.length) {
    if (announceErrors) showVoiceMessage("No German voice was found. Install a German language voice in your OS/browser, then reopen the app.", "wrong");
    return;
  }

  stopSpeech();
  for (let index = 0; index < repeat; index += 1) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.86;
    utterance.pitch = 1;
    if (germanVoice) utterance.voice = germanVoice;
    window.speechSynthesis.speak(utterance);
  }
}

function stopSpeech() {
  speechRequestId += 1;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function showVoiceMessage(message, tone) {
  setText(feedback, message);
  feedback.className = `feedback ${tone}`.trim();
}

function renderDone() {
  promotePreviewOnNextRender = false;
  cardStack.className = "card-stack neutral";
  nextCardPreview.className = "word-card next-card-preview neutral is-empty";
  nextCardPreview.innerHTML = "";
  card.className = "word-card neutral";
  setText(modePill, cardOnly ? "Cards complete" : "Done");
  cardContent.innerHTML = `
    <div class="word-line">
      <div class="word" lang="de">Sehr gut</div>
    </div>
    <div class="meaning">${uiText(cardOnly ? "You have viewed all cards in this session." : "This session is complete. Words answered incorrectly were returned to the queue and practiced again.")}</div>
  `;
  setText(feedback, "");
  actions.innerHTML = `
    <button class="answer-button primary" type="button" id="againButton">${uiText("Study again")}</button>
    <button class="answer-button" type="button" id="homeButton">${uiText("Choose count")}</button>
  `;
  document.querySelector("#againButton").addEventListener("click", () => startSession(cardOnly));
  document.querySelector("#homeButton").addEventListener("click", goHome);
  updateProgress(true);
}

function goHome() {
  promotePreviewOnNextRender = false;
  document.body.classList.remove("is-studying");
  studyView.classList.add("hidden");
  setupView.classList.remove("hidden");
  if (!cardOnly) renderStats();
}

function updateProgress(done = false) {
  const total = sessionTotal;
  const remainingUnique = new Set(session.map((item) => recordKey(item.word))).size + (currentItem && !done ? 1 : 0);
  const completed = done ? total : Math.max(0, total - Math.min(total, remainingUnique));
  const percent = total ? Math.round((completed / total) * 100) : 0;
  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${completed} / ${total}`;
}

function getStats() {
  const now = Date.now();
  const records = WORDS.map(getRecord);
  return {
    mastered: records.filter((record) => record.seen && record.intervalDays >= 7 && record.strength >= 7).length,
    due: records.filter((record) => record.seen && record.dueAt <= now).length,
    streak: state.streak
  };
}

function renderStats() {
  const stats = getStats();
  knownCount.textContent = stats.mastered;
  dueCount.textContent = stats.due;
  streakCount.textContent = stats.streak;
}

function syncCountPicker() {
  countPicker.querySelectorAll(".count-option").forEach((option) => {
    const selected = option.dataset.count === String(state.selectedCount);
    option.classList.toggle("is-selected", selected);
    option.setAttribute("aria-checked", String(selected));
  });
  customCountField.classList.toggle("hidden", state.selectedCount !== "custom");
  customCountInput.value = state.customCount;
}

function updateCountLimit() {
  const count = WORDS.length;
  if (count && typeof state.selectedCount === "number" && state.selectedCount > count) {
    state.selectedCount = "all";
    saveState();
  }
  countPicker.querySelectorAll(".count-option[data-count]").forEach((option) => {
    const value = Number(option.dataset.count);
    if (Number.isFinite(value) && value > 0) option.disabled = !count || value > count;
  });
  syncCountPicker();
  allCountOption.disabled = count === 0;
  setText(allCountOption, count ? "All ({count})" : "All", {count});
  customCountInput.max = String(count);
  setText(customCountLabel, count ? "Number of words (1–{count})" : "Number of words", {count});
}

function syncWordbookPicker() {
  if (!wordbookPicker) return;
  const selectedCustom = getSelectedWordbook().group === "custom";
  const pickerBooks = WORDBOOKS.filter((wordbook) => wordbook.group !== "custom");
  wordbookPicker.innerHTML = `
    <button class="wordbook-option${selectedCustom ? " is-selected" : ""}" type="button" data-custom-wordbooks role="radio" aria-checked="${selectedCustom}">
      <span>${uiText("Custom vocabulary")}</span>
      <small>${uiText("Choose one TXT unit or study them all.")}</small>
    </button>
  ` + pickerBooks.map((wordbook) => {
    const selected = wordbook.id === state.selectedWordbookId;
    return `
      <button class="wordbook-option${selected ? " is-selected" : ""}" type="button" data-wordbook-id="${escapeAttribute(wordbook.id)}" role="radio" aria-checked="${selected}">
        <span>${uiText(wordbook.title)}</span>
        ${wordbook.description ? `<small>${uiText(wordbook.description)}</small>` : ""}
      </button>
    `;
  }).join("");
  renderWordbookSummary();
}

function openCustomWordbooks() {
  renderCustomWordbooks();
  setupView.classList.add("hidden");
  customWordbookView.classList.remove("hidden");
}

function closeCustomWordbooks() {
  customWordbookView.classList.add("hidden");
  setupView.classList.remove("hidden");
}

function renderCustomWordbooks() {
  const units = getCustomUnits();
  const aggregate = WORDBOOKS.find((wordbook) => wordbook.id === CUSTOM_ALL_WORDBOOK_ID);
  const books = aggregate ? [aggregate, ...units] : units;
  customWordbookList.innerHTML = books.map((wordbook) => {
    const isAggregate = wordbook.id === CUSTOM_ALL_WORDBOOK_ID;
    const selected = wordbook.id === state.selectedWordbookId;
    const detail = isAggregate
      ? t("{count} cards · {units} units", {count: wordbook.cardCount || 0, units: units.length})
      : t("{count} cards · {source}", {count: wordbook.cardCount || 0, source: wordbook.source || "Imported TXT"});
    return `
    <div class="custom-wordbook-row${isAggregate ? " is-aggregate" : ""}${selected ? " is-selected" : ""}">
      <div>
        <strong>${escapeAttribute(t(wordbook.title))}</strong>
        <small>${escapeAttribute(detail)}</small>
      </div>
      <button class="answer-button primary" type="button" data-custom-wordbook-id="${escapeAttribute(wordbook.id)}" aria-current="${selected}">${uiText(isAggregate ? "Study all" : "Study this unit")}</button>
    </div>
  `;
  }).join("");
}

async function importCustomWordbook(event) {
  event.preventDefault();
  const title = customWordbookTitle.value.trim();
  const file = customWordbookFile.files[0];
  if (!title || !file) {
    setText(customWordbookStatus, "Choose a TXT file and enter a unit name.");
    return;
  }

  const text = await file.text();
  const words = parseVocabulary(text);
  if (!words.length) {
    setText(customWordbookStatus, "The TXT file contains no readable vocabulary.");
    return;
  }

  const existing = getCustomUnits().find((wordbook) => wordbook.title.toLowerCase() === title.toLowerCase());
  const saved = loadSavedCustomWordbooks();
  const entry = {id: existing?.id || `custom-${slugify(title)}`, title, text};
  const index = saved.findIndex((wordbook) => wordbook.id === entry.id || wordbook.title.toLowerCase() === title.toLowerCase());
  if (index >= 0) saved[index] = entry;
  else saved.push(entry);
  localStorage.setItem(CUSTOM_WORDBOOKS_KEY, JSON.stringify(saved));
  WORDBOOKS = withCustomAggregate(mergeCustomWordbooks(MANIFEST_WORDBOOKS, saved));
  renderCustomWordbooks();
  customWordbookForm.reset();
  setText(customWordbookStatus, "{title} imported as a unit with {count} cards.", {title, count: words.length});
}

function renderWordbookSummary() {
  if (!wordbookSummary) return;
  const wordbook = getSelectedWordbook();
  const count = WORDS.length;
  const key = count
    ? (wordbook.source ? "{title}: {count} cards loaded. Source: {source}" : "{title}: {count} cards loaded.")
    : (wordbook.source ? "{title}: no cards loaded yet. Source: {source}" : "{title}: no cards loaded yet.");
  setText(wordbookSummary, key, {title: wordbook.title, count, source: wordbook.source});
}

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

document.querySelector("#languageSwitcher").addEventListener("click", (event) => {
  const button = event.target.closest("[data-language]");
  if (button) setLanguage(button.dataset.language);
});

countPicker.addEventListener("click", (event) => {
  const button = event.target.closest(".count-option");
  if (!button || button.disabled) return;
  const {count} = button.dataset;
  state.selectedCount = count === "custom" || count === "all" ? count : Number(count);
  syncCountPicker();
  if (count === "custom") customCountInput.focus();
  saveState();
});

customCountInput.addEventListener("change", () => {
  state.customCount = customCountInput.value;
  saveState();
});

customCountInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") startButton.click();
});

wordbookPicker.addEventListener("click", async (event) => {
  if (event.target.closest("[data-custom-wordbooks]")) {
    openCustomWordbooks();
    return;
  }
  const button = event.target.closest(".wordbook-option");
  if (!button || button.dataset.wordbookId === state.selectedWordbookId) return;
  state.selectedWordbookId = button.dataset.wordbookId;
  syncWordbookPicker();
  saveState();
  await loadSelectedWordbook();
});

customWordbookBack.addEventListener("click", closeCustomWordbooks);
customWordbookForm.addEventListener("submit", importCustomWordbook);
customWordbookFile.addEventListener("change", () => {
  if (!customWordbookTitle.value.trim() && customWordbookFile.files[0]) {
    customWordbookTitle.value = customWordbookFile.files[0].name.replace(/\.txt$/i, "");
  }
});
customWordbookList.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-custom-wordbook-id]");
  if (!button) return;
  state.selectedWordbookId = button.dataset.customWordbookId;
  saveState();
  closeCustomWordbooks();
  syncWordbookPicker();
  await loadSelectedWordbook();
});

startButton.addEventListener("click", () => startSession(false));
browseButton.addEventListener("click", () => startSession(true));
backButton.addEventListener("click", goHome);
resetButton.addEventListener("click", () => {
  clearAutoAdvance();
  stopSpeech();
  const selectedWordbookId = state.selectedWordbookId;
  state = createDefaultState();
  state.selectedWordbookId = selectedWordbookId;
  session = [];
  currentItem = null;
  missedReviewContext = null;
  promotePreviewOnNextRender = false;
  locked = false;
  syncCountPicker();
  saveState();
  goHome();
});
card.addEventListener("pointerdown", beginSwipe);
card.addEventListener("pointermove", moveSwipe);
card.addEventListener("pointerup", endSwipe);
card.addEventListener("pointercancel", cancelSwipe);

loadVoices();
syncCountPicker();
loadVocabulary();
