// 自動掃描 alanchan-io（個人）+ axima-io（團體）嘅公開 repo，
// 更新 data.js 嘅 projects 清單：新項目自動加入（描述用 GitHub description），
// 已有項目保留原本六語描述同次序，已刪除/改名嘅舊項目自動移除。
// 由 GitHub Actions 定時運行，亦可手動：node scripts/update-projects.mjs
import { readFileSync, writeFileSync } from "node:fs";

const OWNERS = ["alanchan-io", "axima-io"];
const EXCLUDE = new Set(["alanchan-io", "alanchan-io.github.io", ".github", "alan.github.io"]);
const LANGS = ["zh-CN", "zh-TW", "ja", "en", "ko", "es"];
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

async function api(url) {
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "alanchan-io" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function fetchRepos(owner) {
  const kind = owner === "axima-io" ? "orgs" : "users";
  const repos = [];
  for (let page = 1; ; page++) {
    const batch = await api(
      `https://api.github.com/${kind}/${owner}/repos?per_page=100&page=${page}&type=owner&sort=updated`
    );
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos;
}

const scanned = [];
for (const owner of OWNERS) {
  for (const r of await fetchRepos(owner)) {
    if (r.private || r.fork || EXCLUDE.has(r.name)) continue;
    scanned.push(r);
  }
}
const byName = new Map(scanned.map((r) => [r.name.toLowerCase(), r]));

// 讀現有 data.js（保留 socials/articles/已有項目嘅六語描述）
const src = readFileSync("data.js", "utf8");
const { DATA, LANGS: SITE_LANGS } = new Function(src.replace(/^const DATA/m, "const DATA") + "; return { DATA, LANGS };")();

const kept = [];
const seen = new Set();
for (const p of DATA.projects) {
  const key = p.repo.toLowerCase();
  if (!byName.has(key) || seen.has(key)) continue; // 已刪除/重複 -> 移除
  seen.add(key);
  kept.push(p);
}
const added = scanned
  .filter((r) => !seen.has(r.name.toLowerCase()))
  .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
  .map((r) => {
    const desc = (r.description || r.name).trim();
    const i18n = {};
    for (const l of LANGS) i18n[l] = { title: r.name, desc, tags: [r.language || "Tool"] };
    return { repo: r.name, tag: "", file: "", i18n };
  });

DATA.projects = [...kept, ...added];
DATA.projectCount = scanned.length;

// 重寫 data.js：保留 const DATA 之前嘅全部內容（LANGS/UI/SITE 等介面文字，
// 唔可以唔見，唔係首頁會空白）+ DATA JSON + 連結生成邏輯
const dataStart = src.indexOf("const DATA");
if (dataStart < 0) throw new Error("data.js: const DATA not found");
const head = src.slice(0, dataStart) + "const DATA = ";
const tail = `;
DATA.projects.forEach(p => {
  /* Axima 系列已搬入 axima-io 團體，其餘項目仍在個人帳號 */
  const owner = /^axima/i.test(p.repo) ? "https://github.com/axima-io" : G;
  p.github = owner + "/" + p.repo;
  p.detail = "detail.html?id=" + encodeURIComponent(p.repo);
  p.download = p.tag
    ? owner + "/" + p.repo + "/releases/download/" + p.tag + "/" + p.file
    : owner + "/" + p.repo + "/archive/refs/heads/main.zip";
});
DATA.articles.forEach((a, i) => { if (!a.detail) a.detail = "article.html?i=" + i; });
`;
const rest = DATA;
writeFileSync("data.js", head + JSON.stringify(rest, null, 2) + tail);

// 同步 index.html 靜態計數器（無 JS／搜尋引擎直接見到正確數字，唔好顯示 0）
const counters = {
  countProjects: DATA.projectCount,
  countLangs: SITE_LANGS.length,
  countArticles: DATA.articles.length,
};
let html = readFileSync("index.html", "utf8");
for (const [id, value] of Object.entries(counters)) {
  const re = new RegExp(`(<b data-count=")\\d+(" id="${id}">)\\d+(</b>)`);
  if (!re.test(html)) throw new Error(`index.html: counter ${id} not found`);
  html = html.replace(re, `$1${value}$2${value}$3`);
}
writeFileSync("index.html", html);
console.log(`scanned=${scanned.length} kept=${kept.length} added=${added.length} total=${DATA.projects.length}`);
if (added.length) console.log("added:", added.map((p) => p.repo).join(", "));
