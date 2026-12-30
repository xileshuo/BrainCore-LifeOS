# BrainCore LifeOS

> **付费 · 48 小时试用 · ¥49.9 永久激活**

知识库侧边栏控制台（LifeOS）——捕捉、待办、周工作、习惯、统计与知识内化。

当前公开版本：**4.1.36 · 48 小时试用**

## 界面预览

**控制台** — 捕捉、待办、周工作与习惯一屏看清

![控制台](https://raw.githubusercontent.com/xileshuo/BrainCore-LifeOS/main/media/dashboard.jpg)

**Moments** — 速记、筛选与分享图

![Moments](https://raw.githubusercontent.com/xileshuo/BrainCore-LifeOS/main/media/moments.jpg)

**捕捉** — 快速收集想法与待办

![捕捉](https://raw.githubusercontent.com/xileshuo/BrainCore-LifeOS/main/media/capture.jpg)

## 定价与购买

| 项目 | 说明 |
| --- | --- |
| **试用** | 插件内开启后 48 小时全功能 |
| **付费** | ¥49.9 一次付费，按设备指纹永久激活 |
| **购买** | 小红书联系作者下单 → 复制设备指纹 → 粘贴激活码 |

作者：[github.com/xileshuo](https://github.com/xileshuo) · 小红书：[下单入口](https://xhslink.com/m/3uOoUHv2rI1)

## LifeOS 三插件互跳

同一作者的 LifeOS 系列，可在社区插件里互相打开，或前往 GitHub：

| 插件 | 社区插件（已上架后） | GitHub |
| --- | --- | --- |
| **BrainCore LifeOS** | [打开插件页](obsidian://show-plugin?id=braincore-lifeos) · 搜索 `BrainCore LifeOS` | [BrainCore LifeOS](https://github.com/xileshuo/BrainCore-LifeOS) |
| **PlainLedger** | [打开插件页](obsidian://show-plugin?id=plain-ledger) · 搜索 `PlainLedger` | [PlainLedger](https://github.com/xileshuo/plain-ledger-obsidian) |
| **jinianri** | [打开插件页](obsidian://show-plugin?id=jinianri) · 搜索 `jinianri` | [jinianri](https://github.com/xileshuo/jinianri) |

## 安装与上手

1. 设置 → 第三方插件 → 浏览 → 搜索 **BrainCore LifeOS** → 安装并启用
2. 点侧栏云图标，开启 48 小时试用
3. 试用满意后：复制指纹 → 小红书下单 → 粘贴激活码

### 其他安装方式

**BRAT**：添加仓库

```text
https://github.com/xileshuo/BrainCore-LifeOS
```

**手动**：下载 [Latest Release](https://github.com/xileshuo/BrainCore-LifeOS/releases/latest) 的 `main.js`、`manifest.json`、`styles.css` 到 `.obsidian/plugins/braincore-lifeos/`

## 使用说明（精简）

完整说明可在启用后打开插件内「使用说明」；下面是社区页够用的上手版。

### 打开控制台

启用后点左侧边栏 **☁️ 云朵图标**，进入 BrainCore 控制台。

### 七大模块

1. **问候语与天气** — 日期、问候、天气
2. **时间进度** — 今日 / 本周 / 本月 / 本年进度
3. **快捷工具** — 捕捉 · 文件 · Moments · 归档
4. **待办总览** — 聚合日常待办与本周工作事项
5. **习惯打卡** — 长期坚持项（与一次性待办分开）
6. **每日金句** — 从读书笔记与随笔抽取
7. **数据统计** — 笔记 / 标签 / 待办 / Moments 等概览

顶部 Hero（问候 + 时间进度 + 金句）一眼看清今天；下方推进待办与习惯。模块可在设置里开关与排序。

### 捕捉

点「捕捉」打开面板，分类一次展开：

| 分类 | 写入 |
| --- | --- |
| 工作 | 本周 Work →「本周待办」 |
| 生活 | 生活待办文件 |
| Moments | `读&写/Moments` 年文件 |
| 随笔 / 剪藏 / 素材 / 草稿 | 对应路径（可在设置修改） |

`⌘/Ctrl + Enter` 发送；空内容不会静默提交。

### Moments

- 记录写入 `读&写/Moments/年份.md`（按年汇总）
- 支持搜索、筛选、置顶、收藏、那年今日、分享图与年度报告
- 图片统一进 `Boxes/图片`，年文件只存引用

### 待办与周工作

- 待办用标准勾选语法：`- [ ] 任务`
- 打开控制台时会生成本周 Work；跨周尽量迁未完成项
- 待办总览会聚合周工作与日常待办，方便当天推进

### 习惯打卡

适合「每天都要做」的事项。项目可在设置 → 打卡里增删、改图标，并支持导入 / 导出。

### 推荐日常流程

1. **早上**：☁️ 打开控制台 → 看 Hero → 扫待办
2. **白天**：有事就捕捉；该推进的从待办总览点进去
3. **晚上**：习惯打卡；需要时归档已完成项
4. **每周**：在 Work 文件里复盘本周、安排下周

### 建议与注意

- **Dataview** 可选：没有也能用捕捉 / 待办 / 习惯 / Moments；装了统计更完整（建议开 DataviewJS）
- 不要随意删核心目录（Work、读&写、Boxes 等）或改插件文件夹名
- 手机与电脑共用同一库时：两端各用本机指纹各激活一次

## 更新日志

### 4.1.36（当前）

- 快速面板：手机输入框里八个按钮的间距按现在的 1.2 倍略拉开

<details>
<summary>4.1.35</summary>

- 快速面板：手机输入框高度改为 140。八个按钮在框内底部靠右，间距比上一版略宽一点

</details>

<details>
<summary>4.1.34</summary>

- 快速面板：手机输入框默认高度 100，放大、上传等八个按钮回到输入框里面
- 快速面板：标题和关闭按钮同一行，关闭在这行最右边。上下留白收紧

</details>

<details>
<summary>4.1.33</summary>

- 快速面板：只把手机上的输入框高度减半，电脑上的高度保持原样
- 快速面板：手机打卡格子和间距略缩小。点放大后输入框会真正展开，再点一次还原

</details>

<details>
<summary>4.1.32</summary>

- 快速面板：输入框高度减半。面板、输入框和最近文件都可以继续滚动，滚动条不再显示

</details>

<details>
<summary>4.1.31</summary>

- 捕捉：手机上关闭按钮改放到卡片右上角，最近文件不再和关闭键挤在一起
- 快速面板：标题和关闭按钮让出状态栏。习惯打卡的格子加大，并拉开间距

</details>

<details>
<summary>4.1.30</summary>

- 周工作：打开周记时按文件名显示上周和次周。点过去会打开对应那一周；那一周还没有文件时会先新建再打开
- 周工作：翻看历史周记时，中间显示周次，不再一律写本周
- 周工作：旧文件名里没有空格的日期也能对上，跨年的 WK01 会按文件名里的起始日计算

</details>

<details>
<summary>4.1.29</summary>

- 快速面板：关闭按钮改由面板自己放在右上角，不再跟系统关闭键的位置走

</details>

<details>
<summary>4.1.28</summary>

- 快速面板：关闭按钮回到卡片右上角
- 手机导航：捕捉、文件、Moments、归档改用和左侧功能区相同的图标

</details>

<details>
<summary>4.1.27</summary>

- 手机导航：BrainCore 命令补上图标，捕捉不再显示成问号
- Moments：添加按钮抬到原生加号上方，改成描边样式，不再和底栏加号叠在一起
- 周工作：新建周记的 cssclasses 改成列表，属性类型不再报错

</details>

下方为英文说明（社区审核）。

---

# BrainCore LifeOS

> **Paid · 48-hour trial · ¥49.9 permanent unlock**

LifeOS sidebar console for capture, tasks, weekly work, habits, Moments, stats, and knowledge review.

Latest: [Release](https://github.com/xileshuo/BrainCore-LifeOS/releases/latest) · tag **Paid** (includes free trial)

## LifeOS family

Companion plugins by the same author — open each other in Community Plugins, or on GitHub:

| Plugin | Community (after listed) | GitHub |
| --- | --- | --- |
| **BrainCore LifeOS** | [Open plugin page](obsidian://show-plugin?id=braincore-lifeos) · search `BrainCore LifeOS` | [BrainCore LifeOS](https://github.com/xileshuo/BrainCore-LifeOS) |
| **PlainLedger** | [Open plugin page](obsidian://show-plugin?id=plain-ledger) · search `PlainLedger` | [PlainLedger](https://github.com/xileshuo/plain-ledger-obsidian) |
| **jinianri** | [Open plugin page](obsidian://show-plugin?id=jinianri) · search `jinianri` | [jinianri](https://github.com/xileshuo/jinianri) |

## Installation

1. Prefer Community Plugins: Settings → Community plugins → Browse → search **BrainCore LifeOS** → Install → Enable
2. Or install with **BRAT** using this repository:

```text
https://github.com/xileshuo/BrainCore-LifeOS
```

3. Or download [Latest Release](https://github.com/xileshuo/BrainCore-LifeOS/releases/latest) and place `main.js`, `manifest.json`, and `styles.css` in `.obsidian/plugins/braincore-lifeos/`
4. Click the cloud ribbon icon, then start the 48-hour trial
5. After the trial, unlock with an activation code from Xiaohongshu

## Usage

1. **Morning:** open the cloud icon → check greeting / progress / quote → scan tasks
2. **Daytime:** capture ideas as they appear; push work from the task overview
3. **Evening:** complete habit check-ins; archive finished items when needed
4. **Weekly:** review the current Work note and plan the next week

BrainCore LifeOS is a **paid** LifeOS sidebar console for Obsidian vaults.
It brings capture, tasks, weekly work, habits, Moments notes, daily quotes, weather, time progress, and vault stats into one sidebar.

| Item | Details |
| --- | --- |
| Trial | Start a **48-hour full trial** inside the plugin |
| Unlock | **¥49.9** one-time payment, permanent activation per device fingerprint |
| Purchase | Contact the author on **Xiaohongshu**, send your device fingerprint, then paste the activation code |

Moments notes live under `读&写/Moments/YYYY.md`. Images go to `Boxes/图片`.
Dataview is optional. Do not delete core folders (Work, Boxes, 读&写).
Full help is also inside the plugin Usage Guide. Author: https://github.com/xileshuo