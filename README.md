# freejournal.app

JotBee 的英文官网。Eleventy 3 + Nunjucks 静态站，零 JavaScript（JSON-LD 除外）、零第三方请求，字体自托管。

## 日常怎么改

- **首页文案**：`src/index.njk`。
- **功能列表**：`src/_data/features.json`。
- **常见问题**：`src/_data/faq.json`（页面 `<dl>` 和 JSON-LD FAQPage 同源生成）。
- **版本号、App Store 链接、系统要求**：`src/_data/site.json`（页面、JSON-LD、llms.txt 都读这里）。
- **隐私政策**：`src/privacy.md`（中英双语）。
- **样式**：`src/css/site.css`，颜色和字号变量在文件开头。

## 上线

```bash
npm install          # 第一次
./tools/deploy.sh    # 构建并同步到仓库根目录
git add -A && git commit -m "..." && git push
```

GitHub Pages 从 `main` 根目录发布。本地预览：`npm run build` 后在 `_site/` 里起一个静态服务器。

## 不要动的旧文件

`tools/deploy.js` 的 KEEP 名单里的东西不会被删除：`kmh2027/`（与 JotBee 无关的另一个工具）、`CNAME`，以及 `assets/` 里的 `og-image.png`、`apple-touch-icon.png`、`favicon.png`、`jotbee-icon-512.png`、`jotbee-icon.png`。

## 字体

标题字体 "ClearSky Serif" 是 Noto Serif CJK SC 600/900 的子集。英文站只生成 core（`EXT_SLICES=0`，只含页面里实际出现的字符，隐私政策里的中文块用系统字体，不进子集）。`tools/subset-fonts.py` 在 `npm run build` 时自动运行；没有源字体时会跳过，沿用 `src/fonts/` 里已有的文件。

图标：`src/assets/jotbee-icon-192.png` 由根目录的 `assets/jotbee-icon.png`（2048px 原图）缩出，页面用 192 的。
