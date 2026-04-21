// index.ts
import plugin from "tailwindcss/plugin";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
var __dirname2 = path.dirname(fileURLToPath(import.meta.url));
function srcPath(...parts) {
  return path.join(__dirname2, "src", ...parts);
}
function readCss(relPath) {
  return readFileSync(srcPath(relPath), "utf8");
}
function readGroup(dir) {
  const files = readdirSync(srcPath(dir)).filter((f) => f.endsWith(".css")).sort();
  return files.map((f) => ({
    name: path.basename(f, ".css"),
    css: readCss(path.join(dir, f))
  }));
}
var css = (s) => s;
function parseExclude(opt) {
  if (!opt)
    return [];
  if (Array.isArray(opt))
    return opt;
  return opt.split(",").map((s) => s.trim());
}
var nullui_default = plugin.withOptions(function nulluiPlugin(options = {}) {
  const exclude = parseExclude(options.exclude);
  return function({ addBase, addComponents, addUtilities }) {
    addBase(css(readCss("base/fonts.css")));
    addBase(css(readCss("base/animations.css")));
    addBase(css(readCss("base/properties.css")));
    addBase(css(readCss("base/reset.css")));
    addBase(css(readCss("base/rootcolor.css")));
    addBase(css(readCss("themes/light.css")));
    addBase(css(readCss("themes/dark.css")));
    for (const { name, css: src } of readGroup("components")) {
      if (!exclude.includes(name))
        addComponents(css(src));
    }
    for (const { name, css: src } of readGroup("utilities")) {
      if (!exclude.includes(name))
        addUtilities(css(src));
    }
  };
}, function nulluiConfig(_options = {}) {
  return {};
});
export {
  nullui_default as default
};
