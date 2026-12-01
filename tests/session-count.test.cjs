const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const {test} = require("node:test");

const source = fs.readFileSync("app.js", "utf8")
  .replace(/loadVoices\(\);\s*syncCountPicker\(\);\s*loadVocabulary\(\);\s*$/, "");

test("session counts apply to the selected wordbook and to both study modes", () => {
  const element = {
    addEventListener() {},
    classList: {add() {}, remove() {}, toggle() {}},
    dataset: {},
    style: {},
    valueAsNumber: 3,
    reportValidity: () => true
  };
  const context = vm.createContext({
    document: {querySelector: () => element, body: element},
    localStorage: {getItem: () => JSON.stringify({selectedCount: 50})}
  });
  vm.runInContext(source, context);
  const progress = vm.runInContext(`
    const makeWords = count => Array.from({length: count}, (_, index) => ({id: String(index)}));
    nextCard = () => updateProgress();
    WORDS = makeWords(71);
    startSession();
    const counts = [progressText.textContent];
    state.selectedCount = "all";
    startSession();
    counts.push(progressText.textContent);
    WORDS = makeWords(7);
    startSession(true);
    counts.push(progressText.textContent);
    state.selectedCount = "custom";
    startSession();
    counts.push(progressText.textContent);
    startSession(true);
    counts.push(progressText.textContent);
    JSON.stringify(counts);
  `, context);
  assert.deepEqual(JSON.parse(progress), ["0 / 50", "0 / 71", "0 / 7", "0 / 3", "0 / 3"]);
});
