const crypto = require("crypto");
const fs = require("fs");
const markdownIt = require("markdown-it");
const footnote = require("markdown-it-footnote");

module.exports = function (eleventyConfig) {
  // CSS 改了就换地址，回访的人不会拿新页面配旧样式
  eleventyConfig.addGlobalData("cssVersion", () => {
    const hash = crypto.createHash("md5");
    for (const f of ["src/css/fonts.css", "src/css/site.css"]) hash.update(fs.readFileSync(f));
    return hash.digest("hex").slice(0, 8);
  });

  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/robots.txt");

  const md = markdownIt({ html: true, linkify: false, typographer: false }).use(footnote);
  eleventyConfig.setLibrary("md", md);

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html"],
  };
};
