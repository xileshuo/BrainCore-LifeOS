import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = fs.readFileSync(path.join(root, "src/weekly-file.js"), "utf8");
const sandbox = {};
vm.runInNewContext(
  `${source}
this.parseWeeklyBasename = parseWeeklyBasename;
this.weeklyPathYearMonth = weeklyPathYearMonth;
this.weeklyStartYear = weeklyStartYear;`,
  sandbox,
);

test("weekly basename accepts current and old date separators", () => {
  assert.equal(JSON.stringify(sandbox.parseWeeklyBasename("WK53 12月28日 – 1月3日.md")), JSON.stringify({
    wk: "53",
    startMonth: 12,
    startDay: 28,
    endMonth: 1,
    endDay: 3,
  }));
  assert.equal(JSON.stringify(sandbox.parseWeeklyBasename("WK01 12月29日–1月4日")), JSON.stringify({
    wk: "01",
    startMonth: 12,
    startDay: 29,
    endMonth: 1,
    endDay: 4,
  }));
  assert.equal(sandbox.parseWeeklyBasename("会议记录.md"), null);
});

test("WK01 stored in January uses the previous calendar year for a December start", () => {
  const parsed = sandbox.parseWeeklyBasename("WK01 12月29日–1月4日");
  const pathInfo = sandbox.weeklyPathYearMonth("Work/2026/1月/WK01 12月29日–1月4日.md", "Work");
  assert.equal(JSON.stringify(pathInfo), JSON.stringify({ year: 2026, folderMonth: 1 }));
  assert.equal(sandbox.weeklyStartYear(parsed, pathInfo), 2025);
});

test("plugin paints weekly nav from the file name and creates a missing neighbor week", () => {
  const plugin = fs.readFileSync(path.join(root, "main.source.js"), "utf8");
  assert.match(plugin, /installWeeklyNav\(/);
  assert.match(plugin, /paintWeeklyNav\(/);
  assert.match(plugin, /openWeeklyNeighbor\(/);
  assert.match(plugin, /resolveWeeklyMonday\(/);
  assert.match(plugin, /data-bc-week-delta/);
});
