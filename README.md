# Practice Information Card — concept redesign

An interactive prototype of a call-center practice and provider lookup tool, built from the recommendations in my UX audit.
All practices, providers and contact details are fictional.

**Stack:** React 18, TypeScript, Vite, React Router. No UI library; styles live in `src/styles.css`.

## Try it
- Type at least 3 characters in search (try `bro`) for grouped autosuggest. Use arrow keys and Enter, or the filter chips.
- Open a practice for the header card, important notice, tabs and provider filters.
- Open a provider for the dedicated provider page with breadcrumbs back to the practice.
- Recently viewed practices are saved in your browser.

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. In Vercel, choose **Add New → Project** and import the repo. Vercel detects Vite automatically
   (build command `npm run build`, output directory `dist`).
3. Deploy. `vercel.json` rewrites all routes to `index.html`, so links like `/practice/30112` work on refresh.

Or from the terminal: `npx vercel` and follow the prompts.

## Project structure
```
src/
  data/data.ts          fictional practices and providers
  components/           Layout (header, breadcrumbs), SearchBox (autosuggest), icons
  pages/                Home, Practice, Provider, NotFound
  recent.ts             recently viewed (localStorage)
  styles.css            design tokens and all styles
```
