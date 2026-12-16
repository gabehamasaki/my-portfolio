# Gabriel Hamasaki - Portfolio

Pixel-art portfolio built with **React**, **TypeScript** and **Tailwind CSS**, on top of my own UI kit, [hamasakis-ui](https://github.com/gabehamasaki/hamasakis-ui).

![Portfolio preview, dark theme](docs/preview-dark.png)

<p>
  <img src="docs/preview-light.png" alt="Portfolio preview, light theme" width="49%" />
  <img src="docs/preview-projects.png" alt="Projects section with the carousel" width="49%" />
</p>

## 🚀 Tech Stack

-   **Core:** [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **UI kit:** [hamasakis-ui](https://github.com/gabehamasaki/hamasakis-ui) (pixel-art components on Radix, installed as a git dependency pinned to a tag)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/) (v4)
-   **Animations:** [Motion](https://motion.dev/)
-   **Icons:** [pixelarticons](https://github.com/halfmage/pixelarticons) (via the kit) and [Lucide React](https://lucide.dev/)
-   **Internationalization:** [i18next](https://www.i18next.com/) (EN, PT-BR, ES)

## ✨ Features

-   **👾 Pixel-art look**: stepped 3px outlines, key-like buttons and window frames from hamasakis-ui, plus the raccoon logo drawn as crisp pixel SVGs.
-   **🌓 Day/Night themes**: persisted choice that starts from the system preference.
-   **♿ Accessibility menu**: text size (A / A+ / A++), more readable font, high contrast, reduce motion and underline links, saved in the browser. Skip-to-content link and translated labels; checked with axe-core on mobile and desktop in both themes.
-   **📐 Responsive and fluid**: the root font scales with the viewport (15px up to 19px), so the whole layout grows on large screens and nothing overflows down to 320px.
-   **🎠 Projects carousel**: two slides per view on desktop, autoplay that pauses on hover/focus and with reduced motion, plus a paginated grid view.
-   **🌐 i18n**: English, Portuguese and Spanish with instant switching.

## 📂 Project Structure

```bash
src/
├── components/   # Shared pieces: Logo, LanguageSwitcher, Accessibility menu, collection toolbar/grid
├── data/         # Static content (experiences, projects, skills)
├── features/     # Page sections (home, about, skills, experience, projects, contact, layout)
├── hooks/        # useScrollToSection, useViewMode, usePagination, useInViewport
├── i18n/         # i18next setup and translations
├── styles/       # Tailwind entry, fonts and hamasakis-ui tokens/theme imports
└── types/        # Data types
public/brand/     # Logo pieces as SVG (kanji, raccoon, wordmark, full logo)
```

## 🛠️ Getting Started

### Prerequisites

-   Node.js (v18+)
-   pnpm

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/gabehamasaki/my-portfolio.git
    cd my-portfolio
    ```

2.  **Install dependencies** (this also fetches hamasakis-ui from GitHub)
    ```bash
    pnpm install
    ```

3.  **Run development server**
    ```bash
    pnpm dev
    ```

4.  **Build for production**
    ```bash
    pnpm build
    ```

### Updating the UI kit

hamasakis-ui is pinned to a tag in `package.json` (`github:gabehamasaki/hamasakis-ui#vX.Y.Z`). To get a new version, change the tag and run `pnpm install`.

## 📬 Contact

-   **LinkedIn:** [Gabriel Hamasaki](https://www.linkedin.com/in/gabriel-hamasaki/)
-   **GitHub:** [gabehamasaki](https://github.com/gabehamasaki)
-   **Email:** gabrielhamasaki82@outlook.com

---

© 2026 Hamasakis. All rights reserved.
