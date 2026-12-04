# Design System: spec

Design system em **React** com todos os valores visuais definidos como **design tokens em CSS custom properties** (CSS variables).

## Princípios

1. **Use apenas tokens.** Nenhum componente usa valores literais de cor, espaçamento, fonte ou raio (`#fff`, `16px`, `bold` etc.). Tudo vem de `var(--token)`.
2. **Uma única fonte de verdade.** Todos os tokens ficam em `tokens.css`, declarados em `:root`.
3. **Tokens semânticos primeiro.** Os componentes consomem tokens semânticos (`--color-primary`), nunca a escala crua, a não ser que não exista um equivalente semântico.
4. **Temas por sobrescrita.** Para trocar de tema, basta redefinir as variáveis em um seletor (ex.: `[data-theme="dark"]`), sem mexer nos componentes.

---

## 1. Cores

### 1.1 Escalas

| Token                 | Valor     | Uso                            |
| --------------------- | --------- | ------------------------------ |
| `--color-primary-50`  | `#eff6ff` | Fundo sutil                    |
| `--color-primary-100` | `#dbeafe` | Fundo de hover sutil           |
| `--color-primary-500` | `#3b82f6` | Base                           |
| `--color-primary-600` | `#2563eb` | Hover                          |
| `--color-primary-700` | `#1d4ed8` | Active / pressed               |
| `--color-neutral-0`   | `#ffffff` | Superfície                     |
| `--color-neutral-50`  | `#f9fafb` | Fundo da página                |
| `--color-neutral-100` | `#f3f4f6` | Fundo secundário               |
| `--color-neutral-200` | `#e5e7eb` | Bordas                         |
| `--color-neutral-300` | `#d1d5db` | Bordas fortes                  |
| `--color-neutral-500` | `#6b7280` | Texto secundário / placeholder |
| `--color-neutral-700` | `#374151` | Texto padrão                   |
| `--color-neutral-900` | `#111827` | Títulos                        |
| `--color-danger-50`   | `#fef2f2` | Fundo de erro                  |
| `--color-danger-500`  | `#ef4444` | Base de erro                   |
| `--color-danger-700`  | `#b91c1c` | Texto de erro                  |
| `--color-success-50`  | `#f0fdf4` | Fundo de sucesso               |
| `--color-success-500` | `#22c55e` | Base de sucesso                |
| `--color-success-700` | `#15803d` | Texto de sucesso               |

### 1.2 Tokens semânticos

| Token                     | Aponta para           |
| ------------------------- | --------------------- |
| `--color-primary`         | `--color-primary-600` |
| `--color-primary-hover`   | `--color-primary-700` |
| `--color-primary-subtle`  | `--color-primary-50`  |
| `--color-on-primary`      | `--color-neutral-0`   |
| `--color-bg`              | `--color-neutral-50`  |
| `--color-surface`         | `--color-neutral-0`   |
| `--color-border`          | `--color-neutral-200` |
| `--color-border-strong`   | `--color-neutral-300` |
| `--color-text`            | `--color-neutral-700` |
| `--color-text-strong`     | `--color-neutral-900` |
| `--color-text-muted`      | `--color-neutral-500` |
| `--color-danger`          | `--color-danger-500`  |
| `--color-danger-text`     | `--color-danger-700`  |
| `--color-danger-subtle`   | `--color-danger-50`   |
| `--color-success`         | `--color-success-500` |
| `--color-success-text`    | `--color-success-700` |
| `--color-success-subtle`  | `--color-success-50`  |
| `--color-focus-ring`      | `--color-primary-500` |

> **Contraste:** texto sobre fundo deve atingir pelo menos WCAG AA (4.5:1 para texto normal). Por isso `--color-primary` usa o tom 600 e os textos de status usam o tom 700.

---

## 2. Espaçamento

Escala com base de 4px.

| Token       | Valor            | Uso típico                       |
| ----------- | ---------------- | -------------------------------- |
| `--space-1` | `0.25rem` (4px)  | Gap entre ícone e texto          |
| `--space-2` | `0.5rem` (8px)   | Padding vertical de inputs/botões |
| `--space-3` | `0.75rem` (12px) | Padding horizontal de botões     |
| `--space-4` | `1rem` (16px)    | Padding de cards                 |
| `--space-5` | `1.5rem` (24px)  | Espaço entre seções de um card   |
| `--space-6` | `2rem` (32px)    | Espaço entre blocos da página    |

---

## 3. Tipografia

### 3.1 Família

| Token                | Valor                                                              |
| -------------------- | ------------------------------------------------------------------ |
| `--font-family-sans` | `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`         |
| `--font-family-mono` | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`         |

### 3.2 Tamanho

| Token            | Valor              | Uso                     |
| ---------------- | ------------------ | ----------------------- |
| `--font-size-xs` | `0.75rem` (12px)   | Badge, texto auxiliar   |
| `--font-size-sm` | `0.875rem` (14px)  | Label, mensagem de erro |
| `--font-size-md` | `1rem` (16px)      | Corpo, input, botão     |
| `--font-size-lg` | `1.25rem` (20px)   | Título de card          |
| `--font-size-xl` | `1.5rem` (24px)    | Título de seção         |

### 3.3 Peso

| Token                    | Valor |
| ------------------------ | ----- |
| `--font-weight-regular`  | `400` |
| `--font-weight-medium`   | `500` |
| `--font-weight-semibold` | `600` |
| `--font-weight-bold`     | `700` |

### 3.4 Altura de linha

| Token                 | Valor  | Uso                  |
| --------------------- | ------ | -------------------- |
| `--line-height-tight` | `1.25` | Títulos, badges      |
| `--line-height-base`  | `1.5`  | Corpo de texto       |

---

## 4. Raio de borda

| Token           | Valor     | Uso                     |
| --------------- | --------- | ----------------------- |
| `--radius-none` | `0`       | Sem arredondamento      |
| `--radius-sm`   | `0.25rem` | Inputs, botões pequenos |
| `--radius-md`   | `0.5rem`  | Botões, cards           |
| `--radius-lg`   | `0.75rem` | Cards de destaque       |
| `--radius-full` | `9999px`  | Badges, pílulas         |

---

## 5. Referência: `tokens.css`

```css
:root {
  /* Cores: escalas */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;

  --color-neutral-0: #ffffff;
  --color-neutral-50: #f9fafb;
  --color-neutral-100: #f3f4f6;
  --color-neutral-200: #e5e7eb;
  --color-neutral-300: #d1d5db;
  --color-neutral-500: #6b7280;
  --color-neutral-700: #374151;
  --color-neutral-900: #111827;

  --color-danger-50: #fef2f2;
  --color-danger-500: #ef4444;
  --color-danger-700: #b91c1c;

  --color-success-50: #f0fdf4;
  --color-success-500: #22c55e;
  --color-success-700: #15803d;

  /* Cores: semânticas */
  --color-primary: var(--color-primary-600);
  --color-primary-hover: var(--color-primary-700);
  --color-primary-subtle: var(--color-primary-50);
  --color-on-primary: var(--color-neutral-0);
  --color-bg: var(--color-neutral-50);
  --color-surface: var(--color-neutral-0);
  --color-border: var(--color-neutral-200);
  --color-border-strong: var(--color-neutral-300);
  --color-text: var(--color-neutral-700);
  --color-text-strong: var(--color-neutral-900);
  --color-text-muted: var(--color-neutral-500);
  --color-danger: var(--color-danger-500);
  --color-danger-text: var(--color-danger-700);
  --color-danger-subtle: var(--color-danger-50);
  --color-success: var(--color-success-500);
  --color-success-text: var(--color-success-700);
  --color-success-subtle: var(--color-success-50);
  --color-focus-ring: var(--color-primary-500);

  /* Espaçamento */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;

  /* Tipografia */
  --font-family-sans: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-family-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-md: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.5rem;
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --line-height-tight: 1.25;
  --line-height-base: 1.5;

  /* Raio de borda */
  --radius-none: 0;
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-full: 9999px;
}
```

---

## 6. Spec dos componentes

### Button

- **Props:** `variant: "primary" | "secondary"` (padrão `"primary"`), `disabled`, `type`, `onClick`, `children`. Repassa as demais props nativas de `<button>`.
- **primary:** fundo `--color-primary`, texto `--color-on-primary`; hover `--color-primary-hover`.
- **secondary:** fundo `--color-surface`, texto `--color-primary`, borda 1px `--color-border-strong`; hover com fundo `--color-primary-subtle`.
- **Medidas:** padding `--space-2` `--space-3`, raio `--radius-md`, fonte `--font-size-md` / `--font-weight-medium`.
- **Foco:** outline visível em `--color-focus-ring`.
- **Disabled:** opacidade reduzida e `cursor: not-allowed`.

### Input

- **Props:** `label` (obrigatório), `id`, `error?: string`, mais as props nativas de `<input>`.
- **Label:** `<label htmlFor>` ligado ao input, `--font-size-sm`, `--font-weight-medium`, `--color-text-strong`, espaço `--space-1` abaixo.
- **Campo:** borda 1px `--color-border-strong`, raio `--radius-sm`, padding `--space-2` `--space-3`, fonte `--font-size-md`, fundo `--color-surface`.
- **Erro:** quando houver `error`, a borda passa a `--color-danger` e uma mensagem aparece abaixo em `--color-danger-text` / `--font-size-sm`. O input recebe `aria-invalid="true"` e `aria-describedby` apontando para a mensagem.
- **Foco:** borda e outline em `--color-focus-ring`.

### Card

- **Props:** `header?: ReactNode`, `children` (slot de conteúdo).
- **Container:** fundo `--color-surface`, borda 1px `--color-border`, raio `--radius-md`.
- **Header:** padding `--space-4`, borda inferior 1px `--color-border`, título em `--font-size-lg` / `--font-weight-semibold` / `--color-text-strong`. Só é renderizado se `header` for passado.
- **Conteúdo:** padding `--space-4`, texto `--color-text`.

### Badge

- **Props:** `variant: "primary" | "neutral" | "danger" | "success"` (padrão `"neutral"`), `children`.
- **Forma:** padding `--space-1` `--space-2`, raio `--radius-full`, fonte `--font-size-xs` / `--font-weight-medium`, `--line-height-tight`.
- **Cores por variante:**

| Variante  | Fundo                    | Texto                  |
| --------- | ------------------------ | ---------------------- |
| `primary` | `--color-primary-subtle` | `--color-primary`      |
| `neutral` | `--color-neutral-100`    | `--color-neutral-700`  |
| `danger`  | `--color-danger-subtle`  | `--color-danger-text`  |
| `success` | `--color-success-subtle` | `--color-success-text` |

---

## 7. Checklist de construção

- [x] Button - variantes primary/secondary, usa apenas tokens
- [x] Input - com label e estado de erro, usa apenas tokens
- [x] Card - com header e slot de conteudo, usa apenas tokens
- [x] Badge - variantes por cor semantica, usa apenas tokens
