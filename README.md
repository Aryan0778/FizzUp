# FizzUp — Soft Drink Brand Landing Page

A modern, fully responsive, UI-only landing page for a fictional soft drinks
brand called **FizzUp**. Built with React (JavaScript, no TypeScript) and
Tailwind CSS. No backend, database, API, or authentication — this is a static
presentation-ready front end, ideal for an MBA project demo.

## Folder Structure

```
fizzup-landing/
├── public/
│   └── index.html              # HTML shell, loads Google Fonts (Baloo 2 + Nunito Sans)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Logo, nav links, Order Now CTA, mobile menu
│   │   ├── BubbleField.jsx     # Reusable animated bubble decoration (signature motif)
│   │   ├── Hero.jsx            # Headline, description, CTAs, product image
│   │   ├── DrinkCard.jsx       # Single product card (used by FeaturedDrinks)
│   │   ├── FeaturedDrinks.jsx  # Grid of 6 drink cards
│   │   ├── FeatureCard.jsx     # Single "why choose us" card
│   │   ├── WhyChooseUs.jsx     # Grid of 4 feature cards with icons
│   │   ├── SummerOffer.jsx     # "Buy 2 Get 1 Free" promo banner
│   │   ├── ReviewCard.jsx      # Single testimonial card
│   │   ├── Reviews.jsx         # Grid of 3 customer testimonials
│   │   ├── Gallery.jsx         # 6-image responsive gallery grid
│   │   ├── Newsletter.jsx      # Email input + Subscribe button (non-functional)
│   │   └── Footer.jsx          # Logo, quick links, social icons, contact, copyright
│   ├── App.jsx                 # Assembles all sections in order
│   ├── index.js                # React entry point
│   └── index.css               # Tailwind directives + base styles
├── tailwind.config.js           # Brand color tokens, fonts, custom animations
├── postcss.config.js
├── package.json
└── README.md
```

## Design Notes

- **Colors:** Red `#EF4444`, Orange `#F97316`, Yellow `#FACC15`, White, Dark
  Gray `#1F2937` — combined into a signature `fizz-gradient` used on buttons,
  the logo mark, and the promo banner.
- **Type:** `Baloo 2` (rounded, playful display face) paired with
  `Nunito Sans` (clean body copy) — loaded via Google Fonts in
  `public/index.html`.
- **Signature motif:** rising carbonation bubbles (`BubbleField.jsx`), reused
  in the Hero and the Summer Offer banner to tie the "fizzy" brand feeling
  together without overusing animation.
- **Images:** placeholder images are served from `picsum.photos` (a free,
  key-free image placeholder service). Swap any `src` in the components with
  real product photography before a live launch.

## Installation Steps

1. **Extract/clone the project** and move into the folder:
   ```bash
   cd fizzup-landing
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`.

4. **Build for production** (optional, generates the `build/` folder):
   ```bash
   npm run build
   ```

> This project was scaffolded for Create React App (`react-scripts`), so no
> extra CLI installation is required beyond `npm install`.

## Deploying to Vercel

**Option A — Vercel CLI**
```bash
npm install -g vercel
cd fizzup-landing
vercel
```
Follow the prompts (set up and deploy → link to a new project). Vercel
auto-detects Create React App and uses:
- Build Command: `npm run build`
- Output Directory: `build`

**Option B — Vercel Dashboard (recommended for beginners)**
1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **Add New → Project** and import your GitHub repo.
4. Vercel will auto-detect the framework as "Create React App" with:
   - Build Command: `npm run build`
   - Output Directory: `build`
5. Click **Deploy**. Your live URL will be ready in under a minute.

## Notes

- All buttons (Order Now, Buy Now, Shop Now, Subscribe) are **UI only** —
  there is no backend wired up, as per the project requirements.
- Fully responsive: tested down to mobile widths using Tailwind's `sm:` /
  `md:` / `lg:` breakpoints.
