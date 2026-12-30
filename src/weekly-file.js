/** 周记文件名 / 路径解析。构建时拼进 main.js，测试可直接读取。 */

function parseWeeklyBasename(name) {
    const base = String(name || "").replace(/\.md$/i, "").trim();
    const matched = base.match(/^WK(\d{1,2})(?:\s+(\d{1,2})月(\d{1,2})日(?:\s*[–—-]\s*(?:(\d{1,2})月)?(\d{1,2})日)?)?/i);
    if (!matched) return null;
    return {
        wk: String(matched[1]).padStart(2, "0"),
        startMonth: matched[2] ? Number(matched[2]) : null,
        startDay: matched[3] ? Number(matched[3]) : null,
        endMonth: matched[4] ? Number(matched[4]) : null,
        endDay: matched[5] ? Number(matched[5]) : null,
    };
}

function weeklyPathYearMonth(filePath, pathWork) {
    const base = String(pathWork || "Work").replace(/\/$/, "");
    const path = String(filePath || "").replace(/\\/g, "/");
    if (path !== base && !path.startsWith(base + "/")) return null;
    const rest = path.slice(base.length).replace(/^\//, "").split("/");
    const year = parseInt(rest[0], 10);
    const monthMatched = String(rest[1] || "").match(/^(\d{1,2})月$/);
    return {
        year: Number.isFinite(year) ? year : null,
        folderMonth: monthMatched ? Number(monthMatched[1]) : null,
    };
}

function weeklyStartYear(parsed, pathInfo) {
    const folderYear = pathInfo?.year;
    if (!parsed?.startMonth || !folderYear) return folderYear || null;
    if (parsed.startMonth === 12 && (pathInfo.folderMonth === 1 || parsed.wk === "01")) {
        return folderYear - 1;
    }
    return folderYear;
}
