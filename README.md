# Font Line Height Calculator

A visual calculator that snaps font line-height values to the nearest multiple of **4** or **8** — built for designers and developers who want pixel-perfect UI spacing.

![preview](https://raw.githubusercontent.com/YOUR_USERNAME/font-line-height-calculator/main/preview.png)

## What it does

1. Enter your **font size** (px) and a **multiplier** (e.g. 1.5)
2. See the **raw result** of the multiplication
3. Get the value snapped to the nearest multiple of **4** (left column) and **8** (right column)
4. Compare neighboring snap points with their offset from the raw value

Perfect for building spacing scales, design tokens, and typographic systems that align to a 4px or 8px grid.

## Quick start

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/font-line-height-calculator.git
cd font-line-height-calculator

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to see the calculator.

## Deploy to GitHub Pages

```bash
# One-command deploy
npm run deploy
```

This builds the project and pushes it to the `gh-pages` branch. Your site will be live at:

```
https://YOUR_USERNAME.github.io/font-line-height-calculator/
```

> **Note:** Make sure GitHub Pages is enabled in your repo settings (Settings → Pages → Source: `gh-pages` branch).

### Deploy to Vercel

Alternatively, connect the repo to [Vercel](https://vercel.com) and it will auto-deploy on every push. No config needed — Vite is detected automatically.

## Tech stack

- **React 18** — UI components
- **Vite 6** — build tool
- **JetBrains Mono** — monospace font for values
- **Inter** — UI font
- Zero dependencies beyond React

## License

[MIT](./LICENSE)
