// src/theme.ts
import plugin from "tailwindcss/plugin";
var theme_default = plugin.withOptions(
  function nullKitThemePlugin(options) {
    return function({ addBase }) {
      const {
        name,
        default: isDefault = false,
        "color-scheme": colorScheme,
        ...tokens
      } = options ?? {};
      if (!name) {
        console.warn("[null-kit/theme] `name` option is required \u2014 theme skipped");
        return;
      }
      const declarations = {};
      if (colorScheme) {
        declarations["color-scheme"] = colorScheme.replace(/['"]/g, "");
      }
      for (const [key, value] of Object.entries(tokens)) {
        if (typeof value === "string") {
          declarations[key] = value;
        }
      }
      addBase({ [`:root[data-theme="${name}"]`]: declarations });
      if (isDefault) {
        addBase({ ":root": declarations });
      }
    };
  }
);
export {
  theme_default as default
};
