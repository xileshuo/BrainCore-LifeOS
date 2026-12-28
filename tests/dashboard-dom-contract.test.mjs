import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = await fs.readFile(path.join(root, "main.source.js"), "utf8");
const bridge = await fs.readFile(path.join(root, "src/braincore-global-bridge.js"), "utf8");
const start = source.indexOf("    async renderDashboard(");
const end = source.indexOf("class BrainCoreIOSQuickModal", start);
const dashboard = source.slice(start, end);

test("Dashboard renders data through DOM APIs without inline event handlers", () => {
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(dashboard, /\.innerHTML\s*=/);
  assert.doesNotMatch(dashboard, /insertAdjacentHTML/);
  assert.doesNotMatch(dashboard, /\.onclick\s*=/);
  assert.doesNotMatch(dashboard, /on(?:click|change|keydown)\s*=/i);
  assert.match(dashboard, /addEventListener\("click"/);
});

test("Dashboard caches structured quote and weather data", () => {
  assert.match(dashboard, /quote:\s*\{\s*t:/);
  assert.match(dashboard, /weatherTextOf/);
  assert.doesNotMatch(dashboard, /weatherEl\.innerHTML/);
});

test("Calendar weather follows the selected day under the date title", () => {
  assert.match(source, /async function bcFetchWeatherForDate/);
  assert.match(source, /archive-api\.open-meteo\.com\/v1\/archive/);
  assert.match(source, /暂无该日天气/);
  const paintStart = source.indexOf("function bcPaintCalendar(");
  const paintEnd = source.indexOf("class DashboardView", paintStart);
  const paint = source.slice(paintStart, paintEnd);
  assert.ok(paintStart >= 0 && paintEnd > paintStart);
  assert.match(paint, /sb-cal-title/);
  assert.match(paint, /sb-cal-weather/);
  assert.match(paint, /sb-cal-chips/);
  assert.ok(paint.indexOf("sb-cal-title") < paint.indexOf("sb-cal-weather"));
  assert.ok(paint.indexOf("sb-cal-weather") < paint.indexOf("sb-cal-chips"));
  assert.match(paint, /bcRefreshCalendarWeather/);
  assert.match(source, /再点一次打开每日追踪/);
  assert.match(source, /function bcSyncCalendarSelection/);
  assert.match(source, /function bcRepaintCalendar/);
  assert.match(source, /text: "习惯"/);
  assert.doesNotMatch(source, /欢迎使用 BrainCore LifeOS 4\.0/);
  assert.doesNotMatch(source, /\$\{prefix\} · \$\{text\}/);
  assert.doesNotMatch(source, /当天 · /);
  assert.doesNotMatch(paint, /bcPaintCalendar\(host, view\);\s*void bcOpenCalendarScope\(view, bcParseKey\(key\), "day"\)/);
});

test("Dashboard quick actions reset native button geometry in narrow sidebars", () => {
  assert.ok(source.includes(".sb-btn{-webkit-appearance:none!important;appearance:none!important"));
  assert.ok(source.includes("min-height:0!important;padding:0!important;border:0!important"));
  assert.ok(source.includes("background:transparent!important;box-shadow:none!important"));
  assert.ok(source.includes(".sb-btn-wrapper{grid-template-columns:repeat(4,minmax(0,1fr))!important"));
  assert.ok(source.includes(".sb-btn-name{display:block!important;position:static!important"));
  assert.ok(source.includes("white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important"));
});

test("Dashboard quick actions keep their original visible icon shapes", () => {
  assert.match(dashboard, /quickActionIconIds\s*=\s*\{\s*zap:\s*"zap",\s*doc:\s*"file-text",\s*moments:\s*"sparkles",\s*archive:\s*"archive"\s*\}/);
  assert.match(dashboard, /setIcon\(iconHost,\s*quickActionIconIds\[item\.i\]\)/);
  assert.doesNotMatch(dashboard, /parseFromString\(ICONS\[item\.i\],\s*"image\/svg\+xml"\)/);
});

test("Dashboard task pipeline suppresses empty and placeholder-only rows", () => {
  assert.match(source, /function getPendingTaskDisplayText\(/);
  assert.match(source, /if \(!cleanText\) return null;/);
  assert.match(source, /filter\(hasRenderablePendingTaskContent\)/);
  assert.ok(source.includes(".custom-list-item:has(>a.internal-link:empty)"));
});

test("only the versioned BrainCore API is published globally", () => {
  assert.match(bridge, /"BrainCoreAPI"/);
  assert.doesNotMatch(bridge, /statAction|toggleWkTask|BrainCoreTodayDeltaFiles/);
});
