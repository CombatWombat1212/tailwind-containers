# tailwind-containers

A tiny **Tailwind CSS v4** plugin for named, responsive container widths. Written in TypeScript.

It adds a centered `.container` plus any extra sizes you name (`.container-wide`,
`.container-narrow`, …), each growing through your breakpoints up to its own max width, and exposes
the matching content width as a CSS variable (`--container`, `--container-wide`, …).

No grid, no bleed utilities — just container widths.

## Install

```bash
npm install "github:CombatWombat1212/tailwind-containers"
# or: pnpm add -D "github:CombatWombat1212/tailwind-containers"
```

`dist/` is committed, so installs need no build step (and no pnpm `onlyBuiltDependencies` entry).

## Use (defaults)

In your Tailwind entry CSS, after importing Tailwind:

```css
@import "tailwindcss";
@plugin "tailwind-containers";
```

```html
<div class="container">default width</div>
<div class="container-wide">wider</div>
<div class="container-narrow">narrower</div>
```

```css
/* the content width is also a variable */
.hero { max-width: var(--container); }
```

## Customize

Use the factory in a JS/TS config and load it with `@config`:

```ts
// tailwind.config.ts
import { containers } from 'tailwind-containers'

export default {
  plugins: [
    containers({
      // No `screens` needed — breakpoints come from your @theme automatically.
      containers: {
        default: {
          center: true,
          padding: { DEFAULT: '1.5rem' },
          maxWidth: { sm: '40rem', md: '48rem', lg: '64rem', xl: '72rem', '2xl': '80rem' },
        },
      },
    }),
  ],
}
```

```css
@import "tailwindcss";
@config "./tailwind.config.ts";
```

- The `default` entry controls `.container` / `--container`; change its `maxWidth` to retune the
  base width.
- Every other key `foo` becomes `.container-foo` / `--container-foo`.
- `screens` is read automatically from your project's `@theme` breakpoints (`--breakpoint-*`), so
  you don't redeclare them; pass a `screens` option only to override.

## Build

```bash
npm install
npm run build   # emits dist/index.js + dist/index.d.ts
```

Commit the rebuilt `dist/` along with source changes: consumers install the committed build.
