#!/usr/bin/env node
// 把 _site/ 同步到仓库根目录（GitHub Pages 从 main 根目录发布）。
// 先删根目录里上次生成的文件，再整份拷贝。KEEP 里的文件/目录绝不删除。
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");

// 顶层保留项：工具链 + 与本站无关的旧文件
const KEEP = new Set([".git", "src", "tools", "node_modules", "_site", "shots", "package.json", "package-lock.json",
  ".eleventy.js", ".gitignore", "README.md", "docs", ".DS_Store",
  "kmh2027",   // 与 JotBee 无关的另一个工具，绝对不能动
  "CNAME"]);
// assets/ 里要保留的旧文件（其余按生成物处理）
const KEEP_ASSETS = new Set(["og-image.png", "apple-touch-icon.png", "favicon.png", "jotbee-icon-512.png", "jotbee-icon.png"]);

for (const name of fs.readdirSync(root)) {
  if (KEEP.has(name)) continue;
  const p = path.join(root, name);
  if (name === "assets") {
    for (const f of fs.readdirSync(p)) if (!KEEP_ASSETS.has(f)) fs.rmSync(path.join(p, f), { recursive: true, force: true });
    continue;
  }
  fs.rmSync(p, { recursive: true, force: true });
}
fs.cpSync(path.join(root, "_site"), root, { recursive: true });
for (const k of ["kmh2027", "CNAME"]) if (!fs.existsSync(path.join(root, k))) { console.error("缺少保留项 " + k); process.exit(1); }
console.log("已同步 _site/ 到仓库根目录。现在 git add -A && git commit && git push 即可上线。");
