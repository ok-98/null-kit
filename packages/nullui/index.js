// src/index.ts
import plugin from "tailwindcss/plugin";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
var ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
function libPath(...parts) {
  return path.join(ROOT, "lib", ...parts);
}
function readCss(relPath) {
  return readFileSync(libPath(relPath), "utf8");
}
function readGroup(dir) {
  const files = readdirSync(libPath(dir)).filter((f) => f.endsWith(".css")).sort();
  return files.map((f) => ({
    name: path.basename(f, ".css"),
    css: readCss(path.join(dir, f))
  }));
}
function parseExclude(opt) {
  if (!opt) return [];
  if (Array.isArray(opt)) return opt;
  return opt.split(",").map((s) => s.trim());
}
var css = (s) => s;
var src_default = plugin.withOptions(
  function nulluiPlugin(options = {}) {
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
        if (!exclude.includes(name)) addComponents(css(src));
      }
      for (const { name, css: src } of readGroup("utilities")) {
        if (!exclude.includes(name)) addUtilities(css(src));
      }
    };
  },
  function nulluiConfig(_options = {}) {
    return {};
  }
);
export {
  src_default as default
};
