# StartupYeti: Astro site handover

This is the new startupyeti.com in the "Summit" design, built as a static Astro site. It builds without errors and passes the type check. The design and the calculator are finished, but the articles are still placeholders (see the to-do list).

## To do before launch

### 1. Replace the team profile pictures (required)

Boban, Angela and Igor currently show **placeholder avatars**: a letter on a coloured shape (B on a blue peak, A on an orange sun, I on a navy square). They need to be replaced with real photos.

They appear in three places:
- the team list on the home page
- the About page
- the byline and "Written by" box on every guide

To replace them:
1. Get a square photo of each person, at least **224 × 224 px** (about 400 × 400 is ideal), as JPG or WebP. A plain, light background works best with the design. The photo is cropped to a circle automatically.
2. Put the files in `public/team/`, for example `public/team/boban.jpg`.
3. In `src/data/site.ts`, set `photo` for each person in the `team` list:
   ```ts
   photo: '/team/boban.jpg',
   ```
4. Run `npm run build` and check the home page, the About page and one guide.

While `photo` is empty, the placeholder is shown, so nothing breaks if one photo comes later than the others. The code is in `src/components/Avatar.astro`.

### 2. Move the real articles in

`src/content/guides/` has 12 guides:
- `rule-of-40.mdx` holds the opening sections from the design, as a model for the others.
- The other 11 are short placeholders.

Copy each article from the current site into a file named after its URL slug, so the old links keep working. For example, `startupyeti.com/startup/saas-metrics` becomes `src/content/guides/saas-metrics.md` with `topic: startup`. The frontmatter fields are described in `src/content.config.ts`:

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Page title and H1 |
| `description` | yes | Line under the title, also the meta description |
| `topic` | yes | One of: `startup`, `business`, `marketing`, `remote-work`, `productivity`, `team-management`, `founder-wellbeing`, `innovation` |
| `subtopic` | yes | Small label in lists, e.g. `SaaS Metrics`. Topic pages offer these as filters. |
| `date` | yes | `2026-11-26` |
| `updated` | no | Shown in the byline |
| `readTime` | yes | Minutes |
| `author` | yes | `boban`, `angela` or `igor` |
| `reviewer` | no | Same ids |
| `goodFor` | no | "Good for:" line under the title |
| `popularity` | no | 1 = most read. Used by the "Most read" sort. |
| `draft` | no | `true` hides it from the build |

In `.mdx` files you can use three boxes without importing them:
- `<KeyTakeaways>` with a bullet list inside
- `<YetiTip>` with a paragraph inside
- `<Formula>` with a one-line formula inside

`rule-of-40.mdx` shows all three.

Each `## heading` becomes an entry in the "On this page" list.

### 3. Other content

- **Privacy policy:** `src/pages/privacy-policy.astro` is a placeholder. Paste the current policy there.
- **Newsletter form:** it sends nothing yet. Set `newsletterAction` in `src/data/site.ts` to your email provider's form URL (Mailchimp, ConvertKit, Buttondown...). Until then, the form just says thanks.
- **Topic yetis:** only Startup has its own yeti (`yeti-startup.png`). The other seven topic pages show their topic icon large instead. To add one, put the PNG in `public/art/` and set `art` and `artAlt` on that topic in `src/data/site.ts`.
- **Starter guides:** "Start with these three" only shows on Startup. Add `starters: ['slug-1', 'slug-2', 'slug-3']` to other topics in `src/data/site.ts`.
- **Old pages:** `/blog` and `/resources` exist on the current site but not here. Either build them or redirect them, for example `/blog` → `/search`.

## Run it

You need Node 22.23.4 or newer.

```bash
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
npm run check     # type check
```

`dist/` is plain HTML, CSS and JS. Any static host works: Netlify, Vercel, Cloudflare Pages or plain S3. Pages are built as `startup.html` and `startup/rule-of-40.html` (`build.format: 'file'`), which keeps the current URLs with no trailing slash. Most hosts serve these without extra setup. If yours shows `.html` in the address bar, turn on its "pretty URLs" or "clean URLs" option.

## What's where

```
astro.config.mjs           site URL, MDX, sitemap, URL format
src/data/site.ts           topics, team (photos!), first-timer's path, newsletter URL
src/content.config.ts      guide frontmatter schema
src/content/guides/        one .md/.mdx per guide
src/lib/guides.ts          getGuides(), URLs and date formats
src/layouts/BaseLayout     <head>, SEO meta, header, footer
src/components/            Header (mobile menu), Footer, Avatar, GuideRows, TeamList,
                           Signup, CalcPromo, TopicIcon, Icons (SVG sprite), mdx/ boxes
src/pages/                 index, [topic]/index, [topic]/[slug], calculator, about,
                           search, privacy-policy, 404
src/scripts/calculator.ts  calculator logic and chart (formulas and thresholds at the top)
src/styles/                global.css (tokens + shared), home, category, post, calculator
public/art/                logo and yeti illustrations
public/team/               put team photos here
```

## Design notes

- **Tokens** are at the top of `src/styles/global.css`:

  | Token | Value | Use |
  |---|---|---|
  | `--navy` | `#144562` | Dark bands |
  | `--sky` | `#0284C7` | Links and accents |
  | `--orange` | `#F97316` | Accent and buttons |
  | `--orange-ink` | `#C2410C` | Orange text on light backgrounds |
  | `--snow` | `#F0F9FF` | Pale blue panels |

  There are four background patterns: dots, contour rings, an orange grid and stripes.
- **Fonts:** Merriweather (serif) for page, section and card titles; Inter for everything else, including guide lists, step links and small labels. They load from Google Fonts.
- **Mobile menu:** below 880px the nav becomes a full-screen white panel under the header. The page behind it doesn't scroll, and Esc closes it.
- **Calculator:** it runs entirely in the browser. "Copy link to these numbers" puts the inputs in the address, e.g. `/calculator?mrr=50000&customers=500&cac=900&margin=80&churn=2&new=5000`. The formulas and thresholds are listed at the top of `src/scripts/calculator.ts`.
- **Search:** `/search` filters guide titles, descriptions and subjects in the browser, with no service needed. For full-text search later, add Pagefind.
- **SEO:** the site has canonical URLs, Open Graph tags, a sitemap at `/sitemap-index.xml`, and Article structured data on guides. The 404 and search pages are set to noindex.

## Checked

- `npm run build`: 26 pages, no errors. `npm run check`: 0 errors, 0 warnings.
- Tested in a browser:
  - home, topic, guide, calculator and search pages;
  - the phone menu at 375px wide;
  - topic filters, "Most read" sort and "Show more";
  - a calculator share link opened in a new page (the numbers loaded);
  - search.
- **Not checked:** a real phone, Safari, or a deployed host.
