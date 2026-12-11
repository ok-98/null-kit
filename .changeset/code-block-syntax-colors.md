---
"null-kit": minor
"null-kit-mcp": patch
---

Terminal Code Block now stays dark in every theme, and null-kit colors highlighted code with its accents. Any Shiki block rendered with the `css-variables` theme, and any highlight.js block, gets the colors and the dark surface, with or without the `.code-block` wrapper, so framework Markdown code blocks work too. Customize the colors with the new `--code-block-*` variables on `:root` or any ancestor. The docs recommend a highlighter and show both setups.
