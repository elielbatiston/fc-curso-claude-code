import { defineConfig } from "@terrazzo/cli";
import css from "@terrazzo/plugin-css";
import tailwind from "@terrazzo/plugin-tailwind";

/**
 * Mantém os nomes de variável que os componentes já usam:
 * `palette.primary.600` → `--color-primary-600`, `color.bg` → `--color-bg`.
 */
const toVar = (id: string) =>
  `--${id.replace(/^palette\./, "color.").replace(/\./g, "-")}`;

/**
 * No tema escuro, só emite os semânticos (`color.*`). Os primitivos
 * (`palette.*`) não mudam por tema e já estão no `:root`.
 */
const semanticOnly = ["color.*"];

/** Cores semânticas expostas ao Tailwind: `bg-surface`, `text-text-muted`... */
const SEMANTIC_COLORS = [
  "bg", "surface", "border", "border-strong",
  "text", "text-strong", "text-muted",
  "primary", "primary-hover", "primary-subtle", "on-primary",
  "danger", "danger-text", "danger-subtle",
  "success", "success-text", "success-subtle",
  "focus-ring",
];

export default defineConfig({
  tokens: "./tokens/resolver.json",
  outDir: "./src/styles/",
  plugins: [
    css({
      filename: "tokens.css",
      legacyHex: true,
      variableName: (token) => toVar(token.id),
      permutations: [
        {
          input: { theme: "light" },
          prepare: (css) => `:root {\n  color-scheme: light;\n  ${css}\n}`,
        },
        {
          // Segue o sistema, a não ser que o usuário force o tema claro.
          input: { theme: "dark" },
          include: semanticOnly,
          prepare: (css) =>
            `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n    color-scheme: dark;\n    ${css}\n  }\n}`,
        },
        {
          // Tema escolhido explicitamente: <html data-theme="dark">.
          input: { theme: "dark" },
          include: semanticOnly,
          prepare: (css) => `[data-theme="dark"] {\n  color-scheme: dark;\n  ${css}\n}`,
        },
      ],
    }),
    tailwind({
      // Caminho relativo ao `outDir` (src/styles/).
      template: "../../tokens/tailwind.template.css",
      filename: "tailwind-theme.css",
      // Só semânticos e raio. Fonte e tamanho de texto ficam com a Geist e
      // a escala padrão do Tailwind, que a página já usa.
      theme: {
        color: Object.fromEntries(SEMANTIC_COLORS.map((name) => [name, `color.${name}`])),
        radius: { sm: "radius.sm", md: "radius.md", lg: "radius.lg", full: "radius.full" },
      },
    }),
  ],
});
