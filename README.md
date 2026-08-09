# Nexcent Landing Page

Pixel-focused recreation of the supplied Nexcent Figma screenshots using **Next.js App Router + TypeScript + React + Tailwind CSS**.

## Included
- Responsive desktop/tablet/mobile layout
- Server-rendered page sections and modular components
- Hero carousel with 3 supplied design illustrations
- Content separated into `data/content.ts`
- Supplied screenshots cropped into reusable local image assets
- Responsive navigation, cards, statistics, testimonial, blog, CTA and footer
- Lucide icons for functional UI controls

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Structure

- `app/` — App Router entry point and global styles
- `components/` — single-responsibility UI components
- `data/content.ts` — page content/configuration
- `public/assets/` — image assets extracted from the supplied screenshots
